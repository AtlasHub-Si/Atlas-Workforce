# Atlas Workforce Directory

The Next.js application in this directory is the discovery and presentation layer for the canonical repository content.

## Run locally

Requires Node.js 22 or newer.

```bash
cd web
npm install
npm run dev
```

Open [http://localhost:3011](http://localhost:3011).

## Available sections

- `/`: overview and entry points.
- `/agents`: existing specialist profiles discovered from `divisions.json`.
- `/agents/<division>/<slug>`: individual profile details.
- `/teams`: team packages discovered from `teams/*/team.yaml`.
- `/teams/<slug>`: team detail and governance.
- `/skills`: reviewed skill files discovered in approved packages.
- `/frameworks`: reserved entry point; framework semantics and operating logic are intentionally not implemented yet.

## Source of truth

The app reads Markdown agent profiles, YAML team packages, JSON division metadata and Markdown skill files from the repository. Do not maintain duplicate agent or team records inside the UI.

The initial app is read-only. It does not provision runtime agents, change permissions, activate routines or deploy work.

## Validation and build

```bash
npm run validate:teams
npm run typecheck
npm run build
```

The build workflow runs the team reference validator and Next.js build when relevant content changes.
