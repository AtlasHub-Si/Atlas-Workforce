# Atlas Workforce Teams

This directory contains declarative, portable team packages. It complements the existing agent divisions; it does not replace or duplicate them.

## Package layout

```text
teams/
├── README.md
├── schema/
│   └── team.schema.json
└── <team-id>/
    ├── team.yaml
    ├── README.md
    └── skills/                 # optional, reviewed SKILL.md files
```

## Authoring rules

1. Use a stable, lowercase `teamId`; do not use display names as identifiers.
2. Reference existing agents by repository-relative Markdown path in `agentRef`.
3. Do not copy an agent's Soul, system prompt or full instructions into a team manifest.
4. Reference skills by path in `skillRefs`; do not claim a capability exists unless the referenced file exists.
5. Set one `chiefOfStaff` member who is accountable for coordination and reporting.
6. Give every member an explicit ownership area and explicit exclusions.
7. List required connectors as requirements only. Never include API keys, OAuth grants, cookies or account credentials.
8. Every routine must use `enabled: false`. Activation belongs to a separately authorized runtime operation.
9. Use `draft` until the package has passed content, security, compatibility and operational review.
10. Define acceptance criteria in observable terms. A self-reported completion message is not evidence.

## Team schema

The canonical v0.1 contract is [schema/team.schema.json](schema/team.schema.json).

## Current package status

- [Engineering Delivery](engineering-delivery/README.md): initial draft used to exercise the team contract; not deployed.

## Relationship to other libraries

- Agent definitions remain in the existing top-level divisions.
- Skill definitions remain in reviewed `SKILL.md` files; current packages may retain their local skills until a shared skill-library migration is designed.
- Scenario runbooks remain under `strategy/runbooks/`.
- Research, provenance dossiers and initiative decisions belong in Atlas-Intelligence.
