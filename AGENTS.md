# AGENTS.md

This repository packages an Agent Skill for querying Oracle Fusion Cloud.

- **To query Fusion or write Fusion SQL:** follow `skills/oracle-fusion-sql/SKILL.md`. Run queries with `node skills/oracle-fusion-sql/scripts/fusion-sql.mjs`. Never ask the user for, print or store a Fusion password: they add connections themselves with `fusion-sql profile add`.
- **To change the code:**
  - The core is `skills/oracle-fusion-sql/scripts/lib/fusion.mjs`. The CLI (`fusion-sql.mjs`) and the MCP server (`mcp-server.mjs`) are thin layers over it.
  - Everything is plain Node 18+ ESM with no dependencies. Keep it that way, so the skill runs anywhere without `npm install`.
  - The table reference lives in `skills/oracle-fusion-sql/references/tables/*.md`. After changing a table file or `join-paths.md`, run `npm run build:catalog` to regenerate `catalog.json` and `tables/INDEX.md`.
  - Run `npm test` before committing. The tests use a fake BI Publisher endpoint and never contact Fusion.
  - Bump the version in `package.json`, `lib/fusion.mjs` (`VERSION`) and the SKILL.md metadata together.
