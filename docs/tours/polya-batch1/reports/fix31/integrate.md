# Round 31 — integration of the six fixer branches (Step 2)

Branch `integrate31` from merge31 23658823. Plan: `decisions/RULINGS_S10_2.md` + `reports/fix31/audit_s10_2.md` «What to merge».

## ▶ RESUME
- Done: merge 1 propagate (ceef77f6).
- Next: merge loop `worktree-agent-a9655d00531067610`, then dates, forecast, stage, surface; then quarantines; then tests; then diff.
- Doc conflict helper: `/tmp/claude-0/s/967059300564/scratchpad/int31/resolve_docs.py` (keeps both sides, renumbers theirs' new WL/PR/§12 entries; take ours for the chart block). Bundle: checkout --ours llaBundle.js, delete conflicting hashed copies, run build.py.

## Merges
| # | Branch | Commit | Conflicts → resolution |
|---|---|---|---|
| 1 | propagate | ceef77f6 | WORKLOG/PROGRESS/HANDBOOK/AUDIT_LOG (both kept, propagate → WL186/PR183/§12 122; AUDIT date raised to 12-20); `tour1_r31_fullreplay.js` return line (equivalent, ours); bundle (ours + rebuild) |
