# ml2 — design of the one-time meaning-layer rebuild + per-field eval set (round 34 cycle)

## ▶ RESUME (zero-backtrack card — read first)
- Worktree `wt_ml2`, branch `ml2-design`, base merge33 f4318b29. Local commits only; never push.
- Mandate: decision 3 of `docs/decisions/2026-12-23-meaning-layer-review.md` (recommendations 4–5). No page behaviour change.
- Milestones: [ ] M1 function-level inventory (`tests/ml2_eval/inventory.{js,json}`) · [ ] M2 extractor schema
  (`tests/ml2_eval/schema.json`) · [ ] M3 eval cases (`tests/ml2_eval/cases/*.json`) + runner `tests/test_ml2_eval_schema.js`
  · [ ] M4 design doc `docs/decisions/2026-12-23-ml2-design.md` · [ ] M5 docs (WORKLOG 202, PROGRESS 199, HANDBOOK §12 row 137,
  AUDIT_LOG, experiences Update) + docs gate 14 passed + `build.py --check`.
- Next step: M1.
