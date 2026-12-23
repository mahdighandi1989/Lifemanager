# ml2-stprep — RESUME card (ML2 ST-switch prep: result derive edge + coach prompt block from the store)

Branch `ml2-stprep` (from `ml2-s6` 0a8d828e), worktree `S/wt_ml2stprep`. Local commits only; never pushed by ml2-stprep.
Mandate: STATE 2026-12-23 «ml2-s6 DONE» rulings (Q3) result derive edge, (Q2) the coach sees the stored ✗ (gate item of the ST switch);
design §3.3, §4.1, §6.1, §7. No shadow / diff-log code (ml2-s3). a46 `arithChk` stays on (it goes at the ST switch itself).

## Plan
1. (a) Q3: a Result with `calc_id` gets `derive {inputs:[calc_id], result}` (fromExtract and fromOpen); store properties; eval runner
   reachability; relabel the eval stale sets this changes (list each).
2. (b) Q2: a46 prompt block «# حساب‌های ثبت‌شده» from the store behind `APP.Q31.ML2`; `tests/test_ml2_coachctx.js` (browser, r33
   fixtures): flag off ⇒ byte-identical prompts over three runs; flag on + injected store ⇒ ✗ that feeds nothing, «≈», stale. Red-first.
3. Gates + docs (WL206 / PR203 / §12 141, AUDIT_LOG, experiences update).

## Where we are
1. DONE d9573d0e — (a). `a49` fromExtract: Result with calc_id ⇒ derive; fromOpen: an open result's own `inputs`, else its `calc_id`.
   `test_ml2_store.js` section `stprep` (red-first on the base code: 137 failed of 814; green 6,037 NO ERRORS). Runner reachability adds
   this message's results with calc_id (local id `r<k>`). **Relabels: none** — the store's stale set is unchanged in all 986 eval cases
   (old vs new a49 compared case by case, `S/stprep/cmp_stale.js`): no eval case has a result with calc_id together with a correction.
2. IN PROGRESS — (b) code written (not committed); red run of `test_ml2_coachctx.js` on the build without (b) running
   (`S/stprep/coachctx_red.log`; base page for A2 = `S/stprep/base/apps/learning-architecture/dist/learning-architecture.html`, built
   from 0a8d828e with `build.build_dist()`).

## Next step
Wait for the red log ⇒ restore `S/stprep/a46_new.js` into src ⇒ build ⇒ green run ⇒ commit ⇒ gates ⇒ docs.
