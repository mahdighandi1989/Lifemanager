# ml2-s0 — RESUME card (ML2 step S0: contract revision, flattened Gemini schema, `a48_extract` skeleton)

Branch `ml2-s0` (from `ml2-s2` ecf19778), worktree `S/wt_ml2s0`. Local commits only; never pushed by ml2-s0.
Mandate: design `docs/decisions/2026-12-23-ml2-design.md` §3.1, §9 row S0, «Code-blind bank» (`past` ruling); STATE 2026-12-23 rulings
(ml2 HANDED BACK, label check, ml2-s1 DONE, ml2-s2 DONE). Page behaviour must not change (`APP.Q31.ML2` default off).

## Done
1. Contract ml2.x2 in `tests/ml2_eval/schema.json` (commit 58a56b42) + V50 checks (approxOk, pIn, replaces ids, fix_expr/when targets,
   next/last month and Gregorian months in the calendar, still 10 table literals). Four calc labels relabelled by the rounding ruling.
2. EV49 follows ml2.x2 (commit ebef5ab1): Part kind, uncertain tiers + held items, rounding signal ⇒ ask queue, calc.replaces,
   retract.fix_expr / when, deadlines.replaces, deadline_done.how; store tests section s0 (27 checks).

## Next step
3. `src/app/a48_extract.js` skeleton behind `APP.Q31.ML2` + `build.py` flattened schema chunk + `tests/test_ml2_extract.js`.
4. Rule the 51 `ambiguous.json` entries (new scored file `cases/blind_s0_ruled.json`; kept ones stay with a reason).
5. Rebuild, bundle diff, gates (bind_oracle detached, r33 fcast/take, ml2 tests, build --check), docs.
