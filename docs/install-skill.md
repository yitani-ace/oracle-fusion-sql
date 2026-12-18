# Installing the skill

The skill is the folder `skills/oracle-fusion-sql/`. It follows the open [Agent Skills](https://agentskills.io) format, so the same folder works in every agent that supports it. Only the install location differs from one agent to the next.

## Any supported agent, with one command

The open-source `skills` CLI knows each agent's skills folder:

```bash
npx skills add <your-org>/<this-repo>            # from GitHub
npx skills add ./path/to/this/repo               # from a local clone
npx skills add <your-org>/<this-repo> -a codex   # target one agent
```

## By hand

Copy (or symlink) `skills/oracle-fusion-sql/` into your agent's skills folder:

| Agent | This project only | All projects |
| --- | --- | --- |
| Claude Code | `.claude/skills/` | `~/.claude/skills/` |
| OpenAI Codex | `.agents/skills/` | `~/.codex/skills/` |
| Cursor | `.cursor/skills/` | `~/.cursor/skills/` |
| Gemini CLI | `.gemini/skills/` | `~/.gemini/skills/` |
| GitHub Copilot | `.github/skills/` | — |

These locations change from time to time, so check your agent's docs if the skill isn't picked up. A symlink keeps it current with `git pull`:

```bash
ln -s "$PWD/skills/oracle-fusion-sql" ~/.claude/skills/oracle-fusion-sql
```

## Claude (claude.ai and the desktop app)

Zip the `oracle-fusion-sql` folder, so that `SKILL.md` sits at the top of the zip, and upload it in Claude's skills settings. Claude's code sandbox usually can't reach your Fusion pod. So in Claude, pair the skill with the **MCP server or desktop extension** (see `mcp-clients.md`): the skill supplies the know-how, and the extension runs the queries from your computer.

## LLMs without skill support

Paste `SKILL.md` and `references/sql-conventions.md` into the system prompt or custom instructions, plus `references/join-paths.md` if there's room. The model can then write correct Fusion SQL. You run the SQL with `fusion-sql run`, or open the link from `fusion-sql url`, and paste the result back.

## Check that it works

Ask your agent something like *"Using the oracle-fusion-sql skill, list the 10 most recent purchase orders with supplier name."* It should look up `PO_HEADERS_ALL` and `POZ_SUPPLIERS`, write the SQL, and run it with `fusion-sql run` or `run_sql`.
