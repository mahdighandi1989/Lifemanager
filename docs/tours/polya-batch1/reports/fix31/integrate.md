# Round 31 — integration of the six fixer branches (Step 2)

Branch `integrate31` from merge31 23658823. Plan: `decisions/RULINGS_S10_2.md` + `reports/fix31/audit_s10_2.md` «What to merge».

## ▶ RESUME
- Done: all six merges (propagate ceef77f6, loop 773f3a28, dates 0c67ed9f, forecast 55099fdc, stage 70aac19f, surface 41a06e65) and all quarantines (loop f16af578, stage e10fba78, forecast 58039953, dates 82208778; flags in `APP.Q31`, recorded in REMOVAL_CANDIDATES).
- Step 4 in progress: green so far — file, answer, loop 1–5, surface, stage (3 expected-reopened), forecast (10 expected-reopened), dates (6 blocks expected-reopened). Running: forecast_replay, then bind 1/2/3, bind_oracle, prior, arith, propagate, surface_replay (queue logs in `int31/t/`). Then: page suite, docs gate, step 5 dumps, step 6 docs.
- Doc conflict helper: `/tmp/claude-0/s/967059300564/scratchpad/int31/resolve_docs.py`; bundle helper `int31/bundle_fix.sh`.

## Merges
| # | Branch | Commit | Conflicts → resolution |
|---|---|---|---|
| 1 | propagate | ceef77f6 | WORKLOG/PROGRESS/HANDBOOK/AUDIT_LOG (both kept, propagate → WL186/PR183/§12 122; AUDIT date raised to 12-20); `tour1_r31_fullreplay.js` return line (equivalent, ours); bundle (ours + rebuild) |
| 2 | loop (+ supervisor 79d95131) | 773f3a28 | docs (loop → WL188/PR185/§12 123; supervisor entry kept once as WL187/PR184, its WL180 refs in HANDBOOK §10 + AUDIT_LOG → 187; `docs/supervisor/RUNLOG.md` still says WORKLOG 180 — supervisor area, left); `experiences/model-reports-state-page-validates.md` both updates kept; replay harness line (ours); bundle |
| 3 | dates | 0c67ed9f | docs only (dates → WL189/PR186/§12 124); bundle |
| 4 | forecast | 55099fdc | docs (forecast → WL190/PR187/§12 125); bundle. Source auto-merged; `PR.dateAnswer` checked by hand: forecast's settled-🎯 filter on `left` (F7) runs after dates' gone31L/lapsed handling and touches pred items only |
| 5 | stage | 70aac19f | docs (stage → WL191/PR188/§12 126); experiences file keeps all updates; hashed copies rename/delete + bundle |
