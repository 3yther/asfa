# ASFA scripts

## `asfa_mcp.py` — ASFA MCP server (stdio)

Exposes ASFA as MCP tools so Claude Desktop / Claude Code can drive it in
natural language. Talks to the `database` layer directly (no Flask/auth needed).

**SDK:** the official `mcp` package (stable 1.28.x — `mcp>=1.2,<2`, already in
`requirements.txt`). Uses the high-level `FastMCP` API over stdio.

### Tools
Read: `get_day`, `list_exercises`, `get_mission_status` (what needs doing next), `get_gym_summary(days=7)`, `get_scout_pipeline`,
`get_scent_recommendation`, `get_body_comp_latest`,
`search_audit_log(query)`, `list_agents`.
Write: `log_meal`, `log_water`, `log_sleep`, `log_steps`, `log_body_weight`, `log_gym_set`, `log_workout`, `log_cardio`,
`log_spending`, `delete_entry`, `add_scout_job`, `move_scout_job`.

### Who may write
On your own Mac, set `ASFA_MCP_TRUST_LOCAL=1` in the client's config and nothing else is needed. Otherwise each writing
tool needs a `token` that matches `ASFA_MCP_TOKEN`. With neither set, every tool that writes refuses.

### Run manually
```bash
python scripts/asfa_mcp.py        # serves over stdio
ASFA_DB_PATH=/path/to.db python scripts/asfa_mcp.py   # target a specific DB
```

### Claude Desktop
```json
"asfa": {
  "command": ".../.venv/bin/python",
  "args": [".../scripts/asfa_mcp.py"],
  "env": { "ASFA_MCP_TRUST_LOCAL": "1", "DATABASE_URL": "..." }
}
```

## `import_renpho.py` — Renpho CSV import → `body_composition`

One-off bulk loader for the Renpho app's "Export data" CSV (Renpho has no public
API), so scans don't have to be retyped through the manual-entry form. Dedups on
`date_scanned` (one row per day, existing dates skipped, never overwritten) and
reuses `db.upsert_body_composition` for the insert.

```bash
python scripts/import_renpho.py <export.csv>          # DRY RUN on a throwaway copy
python scripts/import_renpho.py <export.csv> --live   # write to the real local asfa.db
```

Default is a dry run against a temp copy of `asfa.db` — a first run can't mutate
real data. It prints rows read / inserted / skipped / failed-to-parse.

**Column mapping is UNVERIFIED** against a real export (built from Renpho's
commonly-documented headers). On first use, check your file's header row against
`COLUMN_MAP` at the top of the script and adjust the candidate lists there.
