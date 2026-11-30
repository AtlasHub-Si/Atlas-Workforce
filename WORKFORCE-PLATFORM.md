# Atlas Workforce Platform

**Status:** Foundation proposal v0.1  
**Repository:** `AtlasHub-Si/Atlas-Workforce`  
**Product role:** Canonical library and discovery surface for reusable agents, skills, teams and execution playbooks.

## 1. Purpose

Atlas Workforce evolves the existing agent catalogue into a governed, portable workforce library. It must preserve the current Agency Agents-derived corpus and its installers while adding a declarative team layer and a web directory.

The repository is a **definition and distribution layer**. A profile, team package or skill does not itself create a running agent, grant access, connect an account, or authorize an action.

## 2. Canonical source boundaries

| Resource | Canonical source | Meaning |
|---|---|---|
| Agent | Existing division Markdown files | Identity, role, specialist instructions and working standards |
| Skill | A reviewed `SKILL.md` file inside an approved package | Reusable capability or procedure |
| Team | `teams/<team-id>/team.yaml` | Composition, ownership, coordination and governance of a team |
| Runbook | Existing `strategy/runbooks/` material and future approved runbooks | Scenario-specific activation and sequencing |
| Web directory | `web/` | Read-only discovery and presentation over canonical files |
| Runtime adapter | `adapters/<runtime>/` (future) | Translation to a runtime-specific format; never a second source of truth |

Do not move or rename the existing agent corpus as part of this foundation. Team manifests must reference agents by repository-relative path rather than copying their Soul or instructions.

## 3. Team package contract

A team package is a declarative description of an organizational unit. It references existing agent profiles and reviewed skills, and records:

- mission, owner and lifecycle status;
- members, role ownership and explicit exclusions;
- one accountable Chief of Staff / coordinator;
- collaboration rooms and dispatch expectations;
- connector requirements without credentials or grants;
- autonomy level and actions requiring human approval;
- acceptance criteria and routines.

Routines must be disabled in the package. A runtime may only activate them through its own authorization flow after an explicit human decision.

The initial schema is `teams/schema/team.schema.json`. The first sample package is deliberately marked `draft` and is not an approved or deployed team.

## 4. Web directory

The Next.js application in `web/` reads the current repository content at build time. The first implementation exposes:

- Agent Directory: existing profiles grouped by the canonical divisions;
- Team Directory: validated team packages;
- Skills Directory: reviewed skills found in current packages;
- Frameworks entry point: a separate placeholder until the Frameworks domain is specified.

The web application is a catalogue and discovery experience in this phase. It is not yet an administration console, deployment control plane, runtime monitor or approvals engine.

## 5. Atlas Frameworks boundary

The supplied AtlasHub visual reference shows an **Atlas Frameworks** navigation item and the labels **Traditional**, **AI-First** and **AI-Native**. It establishes visual context and terminology only.

This repository does not define what those modes mean, how a framework is selected, how a business is mapped to a framework, or how framework rules affect permissions and execution. Those are separate product and governance decisions to be developed with AtlasHub.

The Workforce web directory may provide a navigation point to Frameworks, but it must not implement inferred mode logic or duplicate the future Frameworks catalogue.

## 6. Runtime integration

AtlasBot, Hermes, Paperclip / AtlasHQ and other runtimes remain execution environments. Future adapters will consume approved definitions and produce runtime-specific packages.

Adapters must:
1. preserve the canonical agent/team identifiers;
2. report unsupported fields rather than silently dropping them;
3. never convert a connector requirement into credentials or authorization;
4. preserve approval boundaries and disabled routine defaults;
5. distinguish generated artifacts from canonical definitions;
6. include compatibility and round-trip tests where possible.

## 7. Delivery sequence

| Stage | Deliverable | Completion evidence |
|---|---|---|
| 0 | Team schema, first draft team package, repo boundaries | Schema validation and reference checks |
| 1 | Workforce web directory | Build, typecheck and responsive review |
| 2 | Team and skill authoring workflow | Validated package creation and review gates |
| 3 | Atlas runtime adapters | Adapter tests against real runtime formats |
| 4 | Frameworks domain integration | Separate approved specification and explicit contracts |

## 8. Governance

- Preserve Agency Agents attribution and the existing MIT license.
- Record provenance for imported agents, skills and team playbooks.
- Treat community and external templates as untrusted until reviewed.
- Do not publish credentials, personal data, conversation history, private memory or runtime configuration.
- Do not claim an agent, team or adapter is production-ready without tests and runtime evidence.
- Keep research dossiers and initiative status in Atlas-Intelligence; this repository stores approved reusable definitions.

## 9. Visual direction

The AtlasHub reference image supplied for this work is the brand-direction reference: dark navy surfaces, restrained glass panels, cyan and warm-gold accents, fine network/connection motifs, and clear institutional navigation. The Workforce directory should use this visual language without reproducing the full AtlasHub operations dashboard or implying that unavailable runtime data is live.
