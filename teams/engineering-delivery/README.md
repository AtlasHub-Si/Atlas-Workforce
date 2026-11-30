# Engineering Delivery

**Status:** Draft package / not deployed.

A supervised engineering team for taking an approved software objective through scope, architecture, implementation, independent QA and a release recommendation.

## Members

| Member | Atlas Workforce profile | Ownership |
|---|---|---|
| Agents Orchestrator | `specialized/agents-orchestrator.md` | Work orders, coordination and evidence tracking |
| Software Architect | `engineering/engineering-software-architect.md` | Technical approach and architecture decisions |
| Backend Architect | `engineering/engineering-backend-architect.md` | APIs, data, backend and security boundaries |
| Frontend Developer | `engineering/engineering-frontend-developer.md` | Interface, interaction and accessibility |
| Reality Checker | `testing/testing-reality-checker.md` | Independent QA and integration review |

## Operating boundary

The package defines roles and governance. It does not provision agents, create runtime rooms, connect GitHub, grant repository permissions or activate automation. Those steps require a compatible runtime adapter and explicit authorization.

## Acceptance principle

The implementation owner is not the only approver. A completion claim must be supported by the artifact, actual checks and criterion-by-criterion evidence.

See [team.yaml](team.yaml) for the machine-readable definition.
