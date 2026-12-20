# Round 31 — integration of the six fixer branches (Step 2)

Branch `integrate31` from merge31 23658823. Plan: `decisions/RULINGS_S10_2.md` + `reports/fix31/audit_s10_2.md` «What to merge».

## ▶ RESUME
- Done: merges 1 propagate (ceef77f6), 2 loop (773f3a28), 3 dates (0c67ed9f).
- Next: merge forecast, then stage, surface, forecast, stage, surface; then quarantines; then tests; then diff.
- Doc conflict helper: `/tmp/claude-0/s/967059300564/scratchpad/int31/resolve_docs.py` (keeps both sides, renumbers theirs' new WL/PR/§12 entries; take ours for the chart block). Bundle: checkout --ours llaBundle.js, delete conflicting hashed copies, run build.py.

## Merges
| # | Branch | Commit | Conflicts → resolution |
|---|---|---|---|
| 1 | propagate | ceef77f6 | WORKLOG/PROGRESS/HANDBOOK/AUDIT_LOG (both kept, propagate → WL186/PR183/§12 122; AUDIT date raised to 12-20); `tour1_r31_fullreplay.js` return line (equivalent, ours); bundle (ours + rebuild) |
| 2 | loop (+ supervisor 79d95131) | 773f3a28 | docs (loop → WL188/PR185/§12 123; supervisor entry kept once as WL187/PR184, its WL180 refs in HANDBOOK §10 + AUDIT_LOG → 187; `docs/supervisor/RUNLOG.md` still says WORKLOG 180 — supervisor area, left); `experiences/model-reports-state-page-validates.md` both updates kept; replay harness line (ours); bundle |
| 3 | dates | 0c67ed9f | docs only (dates → WL189/PR186/§12 124); bundle |
