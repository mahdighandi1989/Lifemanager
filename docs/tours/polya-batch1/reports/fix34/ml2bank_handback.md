# ml2bank — RESUME card (code-blind eval bank for 17 short ml2 fields)

Branch `ml2-bank` (from `ml2-design` 73091d38), worktree `S/wt_ml2bank`. Local commits only; never pushed by ml2bank.

Reads allowed: `tests/ml2_eval/schema.json`, design §1–4/§10 semantics, roadmap §9–10, the runner, STATE rulings of 2026-12-23.
Never read: `src/`, the bundle, `tests/variants/`, `tests/*bank*`, `tests/fixtures/`, existing `ml2_eval/cases/*` (format copied from one case only).

## Plan
Files `apps/learning-architecture/tests/ml2_eval/cases/blind_<family>.json`; unscoreable cases in `tests/ml2_eval/ambiguous.json` (outside `cases/`, not run).
1. blind_stage (role, steps, check, lesson)
2. blind_plan_date (plan_done, deadlines, deadline_done)
3. blind_fc_guess (fcast_update, guess_res)
4. blind_goal_taste (goal_update, best_q)
5. blind_prereq (prereq, cause, learned)
6. blind_loop (sys, rhythm)
7. blind_uncertain (uncertain)
8. independent label pass (fresh subagent) ⇒ fix / move disputes
9. docs: design §10 subsection, AUDIT_LOG, docs gate, build --check

## Labelling rules decided from the contract text (recorded as gaps in ambiguous.json)
- `past[]` is filled whenever she reports a concrete act she already did, even when a more specific field (steps, check, plan_done, deadline_done, guess_res, sys) also types it — literal reading of «Something she says she ALREADY did … Never closes a future plan by itself». Mental states (understood / learned) are not acts.

## Where we are (done)
- 7 files, 423 cases: blind_stage 100 · blind_plan_date 75 · blind_fc_guess 50 · blind_goal_taste 50 · blind_prereq 73 · blind_loop 50 · blind_uncertain 25. Runner green; all 17 fields ≥ 15 pos / ≥ 8 look-alikes (this bank alone).
- `tests/ml2_eval/ambiguous.json`: 33 contract gaps (not scored).
- Docs: design §10 «Code-blind bank (ml2bank)», AUDIT_LOG line; docs gate 14 passed; build --check in sync.
- Independent label pass: NOT run. There is no fresh-reviewer tool in this subagent, and a cloud session can neither see the unpushed branch nor report back. The dispute rate is unmeasured.

## Next step (coordinator)
Launch a fresh reviewer that gets ONLY schema.json, design §3–4/§10 and the blind_*.json files (no ml2bank reasoning). Have it dispute labels per case, then move each disputed case to ambiguous.json or fix it, and report the dispute rate.
