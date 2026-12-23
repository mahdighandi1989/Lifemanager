# ml2-s4 — RESUME card (ML2 step S4: the ask queue `a51_ask.js`, ARB providers ⇒ question producers, rulings R1 / R2)

Branch `ml2-s4` (from `ml2-s0` ccc350d0), worktree `S/wt_ml2s4`. Local commits only; never pushed by ml2-s4.
Mandate: design `docs/decisions/2026-12-23-ml2-design.md` §3.4, §4.1, §7.4 (3), §9 row S4; STATE 2026-12-23 «ml2-s0 DONE» rulings R1
(rounding = the correct rounding at her last written digit, no ask) and R2 (a plan / deadline close does not also book `past`).
Page behaviour must not change: nothing calls `APP.Q51`; the ARB adapter is behind `APP.Q31.ML2` (default off). No shadow / diff-log code (ml2-s3).

## Plan
1. Red-first `tests/test_ml2_ask.js` ⇒ `src/app/a51_ask.js` (`APP.Q51`), registered in `build.py` after a50.
2. ARB adapter (`Q51.ARB_MAP`, `Q51.fromArb`) + inventory of the 11 a47 providers (survive / disappear, file:line).
3. R1 in V50 (`withinStep` = half a unit of her last digit; `calcCheck` reports exact / rounded) and EV49 (a wrong line asks only when it
   feeds a result or a verdict); relabels; ask count before ⇒ after (`S/ml2s4/measure.js`).
4. R2: relabel every case that books a close and `past`; the day of the close moves onto the close (`plan_done.when`, `deadline_done.when`).
5. Contract ml2.x2 ⇒ ml2.x3 (descriptions of approx / approx_span / past; `when` on the two closes).
6. Gates: bind_oracle, r33 fcast / take, ml2 tests, build --check, bundle diff; docs.

## Where we are (done)
1. Red-first: `tests/test_ml2_ask.js` written first; without the module it exits 1 (MODULE_NOT_FOUND), log `S/ml2s4/redfirst.txt`.
   `src/app/a51_ask.js` (`APP.Q51`) in `build.py` after a50 (c77b0e5e). 125 checks NO ERRORS; seeds 1, 2, 3, 77, 9001 and N=3000 green;
   six deliberate mutations (no turn guard, two answers bound, no parking, quiet hold off, no irreversible priority, options unchecked) each red.
2. ARB: `Q51.ARB_MAP` (11 providers, file:line + birth site) — survive 5 (round, fit, date, diag, corr), disappear 6 (prior, settle,
   recheck, rejudge, goal, done); `fromArb` behind `APP.Q31.ML2` (off ⇒ nothing, ARB never read). Old ARB path untouched.
3. R1 (8135eeda): V50 half a unit; calcCheck exact/rounded; EV49 `feeds`. Relabels f2_041, f2_061 (c1), f2_071 (c1–c3 + uncertain removed),
   ask06. Candidate questions on the eval set 38 ⇒ 27, cases 36 ⇒ 27, round 11 ⇒ 1 (`S/ml2s4/before.txt`, `after_r1.txt`).
4. R2 + contract ml2.x3 (d0837de7): `when` on plan_done / deadline_done, past text; EV49 doneDay + duplicate-past guard; 26 cases relabelled
   (day moved in 10); past positives 69 ⇒ 43; events 1,098 ⇒ 1,072; 0 drops.
5. Docs: WORKLOG (204), PROGRESS 201, HANDBOOK §12 row 139, design §4.1 + S4 row, AUDIT_LOG, experiences update. Docs gate 14 passed;
   `build.py --check` in sync. Bundle `lla.9445392489.js`: prefix byte-identical; changed only ML2_SCHEMA chunk, a48 (one comment line),
   a49, a50; a51 added.
6. Gates on `lla.9445392489.js` (snapshot `S/ml2s4/dist_snap`, = the committed bundle): bind_oracle 373/373 NO ERRORS
   (`S/ml2s4/bind.log`); `test_tour1_r33_fcast.js` PASS, EXIT=0, closed questions (flags off) 40 — same as S0/S2 (`fcast.log`);
   `test_tour1_r33_take.js` NO ERRORS, EXIT=0 (`take.log`). ml2 tests: ask 125, verify 579 ⇒ 584, store 5,199 ⇒ 5,214, eval 986 cases,
   extract 41 ⇒ 41 — all NO ERRORS. Docs gate 14 passed; `build.py --check` in sync.

## State: DONE — handed back
Nothing for ml2-s4 after the hand-back. S3 / S5 are the first callers of `APP.Q51`. Docs renumber at merge if S3 lands first.
