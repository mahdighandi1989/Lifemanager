# ml2-s0 — RESUME card (ML2 step S0: contract revision, flattened Gemini schema, `a48_extract` skeleton)

Branch `ml2-s0` (from `ml2-s2` ecf19778), worktree `S/wt_ml2s0`. Local commits only; never pushed by ml2-s0.
Mandate: design `docs/decisions/2026-12-23-ml2-design.md` §3.1, §9 row S0, «Code-blind bank» (`past` ruling); STATE 2026-12-23 rulings
(ml2 HANDED BACK, label check, ml2-s1 DONE, ml2-s2 DONE). Page behaviour must not change (`APP.Q31.ML2` default off).

## Done
1. Contract ml2.x2 in `tests/ml2_eval/schema.json` (58a56b42) + V50 checks (approxOk, pIn, replaces ids, fix_expr/when targets, next/last
   month and Gregorian months in the calendar, still 10 table literals). Four calc labels relabelled by the rounding ruling (counts same).
2. EV49 follows ml2.x2 (ebef5ab1): Part kind, uncertain tiers + held items, rounding signal ⇒ ask queue, calc.replaces, retract.fix_expr /
   when, deadlines.replaces, deadline_done.how; `test_ml2_store.js` section s0 (27 checks) ⇒ 5,199 NO ERRORS.
3. `src/app/a48_extract.js` (`APP.X48`) behind `APP.Q31.ML2` + `build.py` emits `APP.ML2_SCHEMA = {v, id, json, gemini}` before a48
   (1d3cc629). `tests/test_ml2_extract.js` 41 checks (red-first: crashes without the chunk), NO ERRORS. Bundle `lla.461dab1c29.js` =
   previous bundle with a49+a50 ⇒ chunk + a48 + a49 + a50, prefix byte-identical (`S/ml2s0/bundle_diff.txt`).
4. 51 ambiguous.json gaps ruled (92e8a820): 48 moved back (30 in `cases/blind_s0_ruled.json`, 18 to family files), 2 duplicates removed,
   1 kept («یه روز در میون»). Eval 938 ⇒ 986 cases, NO ERRORS, 0 verifier drops in the store replay.
5. Docs (0f1256e9): design §4.1 changelog, WORKLOG (203), PROGRESS 200, HANDBOOK row 138, AUDIT_LOG, REMOVAL_CANDIDATES (`Q31.ML2`),
   experiences update. Docs gate 14 passed; `build.py --check` in sync.
6. Gates on bundle lla.461dab1c29.js (unchanged since): bind_oracle 373/373 NO ERRORS (`S/ml2s0/bind.log`); `test_tour1_r33_fcast.js`
   PASS, EXIT=0, closed questions (flags off) 40 (`fcast.log`); `test_tour1_r33_take.js` NO ERRORS, EXIT=0 (`take.log`); ml2 tests
   (verify 571, store 5,199, eval 986 cases, extract 41) NO ERRORS; docs gate 14 passed; `build.py --check` in sync.

## State: DONE — handed back
Nothing for ml2-s0 after the hand-back. S3 (shadow mode) is the first caller of `APP.X48`, `APP.EV49` and `APP.V50`.
