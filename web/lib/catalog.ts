import "server-only";

import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { parse as parseYaml } from "yaml";

const REPO_ROOT = path.resolve(process.cwd(), "..");
const DIVISIONS_FILE = path.join(REPO_ROOT, "divisions.json");
const TEAMS_ROOT = path.join(REPO_ROOT, "teams");
const PACKAGES_ROOT = path.join(REPO_ROOT, "packages");

let divisionsCache: Division[] | null = null;
let agentsCache: AgentProfile[] | null = null;
let teamsCache: TeamPackage[] | null = null;
let skillsCache: SkillEntry[] | null = null;

type FrontmatterResult = {
  metadata: Record<string, unknown>;
  body: string;
};

export type Division = {
  id: string;
  label: string;
  icon: string;
  color: string;
};

export type AgentProfile = {
  id: string;
  slug: string;
  division: Division;
  name: string;
  description: string;
  color: string;
  emoji: string;
  vibe: string;
  body: string;
  sourcePath: string;
};

export type TeamPackage = {
  id: string;
  sourcePath: string;
  definition: Record<string, any>;
};

export type SkillEntry = {
  id: string;
  name: string;
  description: string;
  sourcePath: string;
  packageName: string;
};

function splitFrontmatter(markdown: string): FrontmatterResult {
  const match = markdown.match(/^---\r?\n([\s\S]*?)\r?\n---\s*(?:\r?\n|$)/);
  if (!match) return { metadata: {}, body: markdown.trim() };

  const metadata = parseYaml(match[1]) as Record<string, unknown>;
  return { metadata: metadata ?? {}, body: markdown.slice(match[0].length).trim() };
}

function safeRead(filePath: string): string | null {
  try {
    return readFileSync(filePath, "utf8");
  } catch {
    return null;
  }
}

export function getDivisions(): Division[] {
  if (divisionsCache) return divisionsCache;
  if (!existsSync(DIVISIONS_FILE)) return [];
  const data = JSON.parse(readFileSync(DIVISIONS_FILE, "utf8")) as {
    divisions?: Record<string, { label?: string; icon?: string; color?: string }>;
  };

  divisionsCache = Object.entries(data.divisions ?? {})
    .map(([id, item]) => ({
      id,
      label: item.label ?? id,
      icon: item.icon ?? "Network",
      color: item.color ?? "#32d9e9",
    }))
    .sort((a, b) => a.label.localeCompare(b.label));
  return divisionsCache;
}

export function getAgents(): AgentProfile[] {
  if (agentsCache) return agentsCache;
  const agents: AgentProfile[] = [];

  for (const division of getDivisions()) {
    const directory = path.join(REPO_ROOT, division.id);
    if (!existsSync(directory)) continue;

    const files = readdirSync(directory, { withFileTypes: true })
      .filter((entry) => entry.isFile() && entry.name.endsWith(".md"))
      .map((entry) => entry.name)
      .sort();

    for (const fileName of files) {
      const sourcePath = path.join(directory, fileName);
      const markdown = safeRead(sourcePath);
      if (!markdown) continue;

      const { metadata, body } = splitFrontmatter(markdown);
      if (!metadata.name || !metadata.description) continue;

      const slug = fileName.replace(/\.md$/, "");
      agents.push({
        id: `${division.id}/${slug}`,
        slug,
        division,
        name: String(metadata.name),
        description: String(metadata.description),
        color: String(metadata.color ?? division.color),
        emoji: String(metadata.emoji ?? "✦"),
        vibe: String(metadata.vibe ?? ""),
        body,
        sourcePath: path.relative(REPO_ROOT, sourcePath).split(path.sep).join("/"),
      });
    }
  }

  agentsCache = agents.sort((a, b) =>
    a.name.localeCompare(b.name, undefined, { sensitivity: "base" }),
  );
  return agentsCache;
}

export function getAgent(divisionId: string, slug: string): AgentProfile | undefined {
  return getAgents().find((agent) => agent.division.id === divisionId && agent.slug === slug);
}

export function getTeams(): TeamPackage[] {
  if (teamsCache) return teamsCache;
  if (!existsSync(TEAMS_ROOT)) return [];

  teamsCache = readdirSync(TEAMS_ROOT, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith("_") && entry.name !== "schema")
    .map((entry) => {
      const teamDirectory = path.join(TEAMS_ROOT, entry.name);
      const teamFile = path.join(teamDirectory, "team.yaml");
      const source = safeRead(teamFile);
      if (!source) return null;

      try {
        const definition = parseYaml(source) as Record<string, any>;
        return {
          id: entry.name,
          sourcePath: path.relative(REPO_ROOT, teamFile).split(path.sep).join("/"),
          definition,
        };
      } catch {
        return null;
      }
    })
    .filter((team): team is TeamPackage => team !== null)
    .sort((a, b) => String(a.definition.name).localeCompare(String(b.definition.name)));
  return teamsCache;
}

export function getTeam(slug: string): TeamPackage | undefined {
  if (!/^[a-z0-9][a-z0-9-]*$/.test(slug)) return undefined;
  return getTeams().find((team) => team.id === slug);
}

export function getSkills(): SkillEntry[] {
  if (skillsCache) return skillsCache;
  const skillFiles: string[] = [];

  function walk(currentDirectory: string): void {
    if (!existsSync(currentDirectory)) return;
    for (const entry of readdirSync(currentDirectory, { withFileTypes: true })) {
      const fullPath = path.join(currentDirectory, entry.name);
      if (entry.isDirectory()) walk(fullPath);
      else if (entry.isFile() && entry.name === "SKILL.md") skillFiles.push(fullPath);
    }
  }

  walk(PACKAGES_ROOT);
  walk(TEAMS_ROOT);

  skillsCache = skillFiles.map((filePath) => {
    const markdown = safeRead(filePath) ?? "";
    const { metadata } = splitFrontmatter(markdown);
    const relativePath = path.relative(REPO_ROOT, filePath).split(path.sep).join("/");
    const parts = relativePath.split("/");
    const packageName = parts[1] ?? "General";
    const fallback = path.basename(path.dirname(filePath));

    return {
      id: relativePath,
      name: String(metadata.name ?? fallback),
      description: String(metadata.description ?? "Reviewed skill package."),
      sourcePath: relativePath,
      packageName,
    };
  }).sort((a, b) => a.name.localeCompare(b.name));
  return skillsCache;
}

export function getDirectoryStats() {
  const agents = getAgents();
  const teams = getTeams();
  const skills = getSkills();

  return {
    agents: agents.length,
    divisions: getDivisions().length,
    teams: teams.length,
    skills: skills.length,
    approvedTeams: teams.filter((team) => team.definition.status === "approved").length,
  };
}
