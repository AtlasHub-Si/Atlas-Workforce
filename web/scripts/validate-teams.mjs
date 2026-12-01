import Ajv2020 from "ajv/dist/2020.js";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parse as parseYaml } from "yaml";

const webRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const repoRoot = path.resolve(webRoot, "..");
const teamsRoot = path.join(repoRoot, "teams");
const schemaPath = path.join(teamsRoot, "schema", "team.schema.json");
const schema = JSON.parse(readFileSync(schemaPath, "utf8"));
const ajv = new Ajv2020({ allErrors: true, strict: true });
const validate = ajv.compile(schema);
const errors = [];
const seenTeamIds = new Set();

for (const entry of readdirSync(teamsRoot, { withFileTypes: true })) {
  if (!entry.isDirectory() || entry.name === "schema" || entry.name.startsWith("_")) continue;

  const teamFile = path.join(teamsRoot, entry.name, "team.yaml");
  if (!existsSync(teamFile)) continue;

  let team;
  try {
    team = parseYaml(readFileSync(teamFile, "utf8"));
  } catch (error) {
    errors.push(`${entry.name}: YAML parse failed: ${error.message}`);
    continue;
  }

  if (!validate(team)) {
    for (const error of validate.errors ?? []) {
      errors.push(`${entry.name}: ${error.instancePath || "/"} ${error.message}`);
    }
    continue;
  }

  if (seenTeamIds.has(team.teamId)) errors.push(`${entry.name}: duplicate teamId ${team.teamId}`);
  seenTeamIds.add(team.teamId);

  const memberKeys = new Set(team.members.map((member) => member.key));
  if (!memberKeys.has(team.chiefOfStaff)) {
    errors.push(`${entry.name}: chiefOfStaff does not reference a team member`);
  }

  for (const member of team.members) {
    const agentPath = path.resolve(repoRoot, member.agentRef);
    if (!agentPath.startsWith(repoRoot + path.sep) || !existsSync(agentPath)) {
      errors.push(`${entry.name}: missing or unsafe agentRef ${member.agentRef}`);
    }

    for (const skillRef of member.skillRefs) {
      const skillPath = path.resolve(repoRoot, skillRef);
      if (!skillPath.startsWith(repoRoot + path.sep) || !existsSync(skillPath)) {
        errors.push(`${entry.name}: missing or unsafe skillRef ${skillRef}`);
      }
    }
  }

  for (const room of team.coordination.rooms) {
    if (!memberKeys.has(room.defaultResponder)) {
      errors.push(`${entry.name}: room ${room.key} defaultResponder is not a team member`);
    }
  }
}

if (errors.length > 0) {
  console.error("Atlas Workforce team validation failed:");
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`Atlas Workforce team validation passed: ${seenTeamIds.size} team package(s).`);
