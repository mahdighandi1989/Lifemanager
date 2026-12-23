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
2. DONE 0753f977 — (b) a46 block «# حساب‌های ثبت‌شده» (`STORY.ml2Store`, `ml2CalcLines`, `ml2CoachBlock`, `ML2_CTX_MAX` 12) behind
   `Q31.ML2`; `tests/test_ml2_coachctx.js`. Red-first on the build without (b): 22 failed (`S/stprep/coachctx_red_keep.log`). Green run:
   flag-on 21/21 (`S/stprep/coachctx_green.log`); A2 first compared raw bytes and failed ONLY inside record ids (`achat_<ms36><rand>`):
   ⇒ Math.random seeded in both builds, and the replay's own normaliser masks the id/clock tokens (raw-identical count reported).
   Base page for A2 built from the WHOLE tree at 0a8d828e (`S/stprep/base/…/dist/learning-architecture.html`; an app-only archive lacked
   docs/supervisor/ownership.json and differed for that reason).
3. DONE f6abe429 — docs WL206 / PR203 / §12 141, design §3.3 + §7.4 + §9 «ST prep», AUDIT_LOG, experiences update; --check in sync; docs 14.
4. Gates: ml2 verify 586, store 6,037, ask 125, eval 986, extract 41, score 108, real_arm 40 — NO ERRORS; bind_oracle 373/373 NO ERRORS
   (`S/stprep/bind.log`); bundle diff = 54 added a46 lines + EV49 (`S/stprep/bundle_diff.txt`). RUNNING: coachctx A2 (`S/stprep/coachctx_A2.log`),
   r33 fcast (`S/stprep/fcast.log`), r33 take (`S/stprep/take.log`).

## Next step
Read the three logs; if all green ⇒ final card + hand-back. If A2 shows a difference outside id/clock tokens ⇒ find it before anything else.
