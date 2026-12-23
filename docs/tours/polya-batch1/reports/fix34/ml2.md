# ml2 — design of the one-time meaning-layer rebuild + per-field eval set (round 34 cycle)

## ▶ RESUME (zero-backtrack card — read first)
- Worktree `wt_ml2`, branch `ml2-design`, base merge33 f4318b29. Local commits only; never pushed.
- Mandate: decision 3 of `docs/decisions/2026-12-23-meaning-layer-review.md` (recommendations 4–5). No page behaviour change (no `src/` edit; the bundle changed only in its docs hashes).
- **State: DONE.** All milestones complete:
  - [x] M1 inventory `apps/learning-architecture/tests/ml2_eval/inventory.{js,json}`
  - [x] M2 schema `tests/ml2_eval/schema.json` (37 fields)
  - [x] M3 eval set `tests/ml2_eval/cases/*.json` (523 cases, 8 files) + runner `tests/test_ml2_eval_schema.js` (NO ERRORS; also green through the pytest browser-suite sandbox)
  - [x] M4 design `docs/decisions/2026-12-23-ml2-design.md`
  - [x] M5 docs: WORKLOG (200), PROGRESS 197, HANDBOOK §12 row 135, AUDIT_LOG, experiences `## Update 2026-12-23`; docs gate 14 passed; `build.py --check` in sync
- **Numbering note:** the brief asked for WORKLOG (202) / PROGRESS 199 / HANDBOOK row 137. The docs gate rejects gaps (WORKLOG and PROGRESS must run 1..N), so this branch uses the next free numbers, 200 / 197 / 135. The coordinator renumbers at merge, after stale33 and disp34.
- Next step (for the coordinator): merge after round 34. Builders start from the design's §9 step plan (S0, S1 and S6 can run in parallel).

## Hand-back summary
See the final hand-back message of this agent. Its numbers come from `node tests/test_ml2_eval_schema.js` and `node tests/ml2_eval/inventory.js`.
