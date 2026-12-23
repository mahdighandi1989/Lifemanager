# ml2-s5 — RESUME card (ML2 step S5: recorded extractor outputs + replay with the new path; S3 leftovers; number fallback off)

Branch `ml2-s5` (from `ml2-int` 26f9eca3), worktree `S/wt_ml2s5`. Local commits only; never pushed by ml2-s5.
Mandate: design `docs/decisions/2026-12-23-ml2-design.md` §6.1 (ml2rec), §7.2, §7.3, §9 row S5; STATE 2026-12-23 «ml2-s3 DONE» rulings
Q2 (one id space: seed the shadow with `EV.fromOpen` of the page's old records), Q3 (follow-up turns, diff id normalizer, old-side
check/step/sys, answers by question_id), «ml2-s6 DONE» Q4 (FEEDS_NUMBER_FALLBACK off after the x4 recording). Parallel: ml2-stprep
(EV49 result derive edge + coach prompt block) — not touched here.

## Plan
1. a52: seed from fromOpen at session start (page ids); Q51 queue in the shadow (questions with ids in the context, answers bound by
   question_id); follow-up «[سامانه…]» turns; old-side check / step / sys projection; per-turn ml2rec record (§6.1) + harness sink.
2. Replay: `LLA_ML2_REC` takes a run directory of ml2rec files (or the v1 file); `LLA_ML2_RECORD=<dir>` writes ml2rec; `diff`
   normalizes corr29 `c1_…` / `past32_<ms>_0`; classification file per run fills `class`.
3. Recorded set: ≥ 12 round-33 runs from the §6.1 live-arm list, half deep; outputs written code-blind from the X48 prompt,
   `"by":"runner-opus"`, under `tests/fixtures/ml2rec/<run>/`.
4. Shadow diff logs on the set, classified (§7.2); per-family agree / only_old / only_ml2 / changed.
5. `EV49.FEEDS_NUMBER_FALLBACK = false` (code and REMOVAL_CANDIDATES row kept).
6. Tests: test_ml2_shadow update, new test_ml2_replay.js (red-first); gates; docs.

## Where we are
1. DONE c2a9eab8 — a52 (seed from fromOpen = one id space; Q51 in the shadow; follow-up turns via `AS.afterSysTurnHooks` (a26 else-branch);
   old-side step/check/sys + a47 ARB; ml2rec record ⇒ `window.__llaML2Record`; per-family agree count), V50 open calcs as calc inputs
   (finding, red-first in test_ml2_verify), schema problem_ref admits `#` (x4 errata), `FEEDS_NUMBER_FALLBACK` false; bundle lla.c875b2ea5e.js.
   ml2 node tests verify 587 / store / ask / eval_schema / extract / score / real_arm: NO ERRORS.
2. DONE 2e9817ee — replay: `LLA_ML2_RECORD` sink, `LLA_ML2_REC` run dirs + id rebase, diff normalizer (c1_…, past30/32_<ms>_0;
   `LLA_DIFF_NO_TIMEIDS` for the proof), classifier `tests/ml2_classify.js`, `tests/ml2_rec.js` (capture/fix/check),
   `tests/test_ml2_replay.js`, test_ml2_shadow «s5» (9 checks NO ERRORS) and the AGREE check updated for the ARB projection.
3. DONE 936defd6 — recorded set `tests/fixtures/ml2rec/` (14 runs: deep A_s04 A_s06 A_s10 B_s17 B_s20 C_s24 D_s31 D_s38; not A_s08 A_s09
   B_s19 C_s28 D_s32 D_s34), 198 turns, by runner-opus; `ml2_rec.js check` 198 / 0 bad; 11 r33 fixtures packed. DIFF.json for B_s20 B_s17
   D_s31 D_s32 (blessed after reading every entry).
4. DONE — measurement: official replay (`tour1_r31_fullreplay.js dump` with LLA_ML2_REC/LLA_ML2_DIFF, S/ml2s5/rp1) = capture (S/ml2s5/cap5):
   129 agree; 449 entries — intended 249, side-effect 198 (3 harm: TK refusals ×2, uncertain-hold ×1), environment 2 (model-miss), unexplained 0.
   Per family (agree|only_old|only_ml2|changed): ST 0|20|22|0, STORY 73|35|52|0, TK 13|19|26|0, DATE 7|28|28|0, LOOP 0|84|0|1,
   STAGE 34|76|54|1, FC 2|0|3|0. False ✗ from the store: 6 lines (3 same-message ordering, 3 implicit scale).
5. DONE fb9c9c11 — docs: WORKLOG (207), PROGRESS 204, HANDBOOK row 142, design §4.1/§6.1/§9, AUDIT_LOG, REMOVAL_CANDIDATES, experiences;
   docs gate 14 passed; build --check in sync.
6. Gates (bundle lla.c875b2ea5e.js): ml2 node tests verify 587, store 5,224, ask 126, eval_schema 986 cases, extract 42, score 108,
   real_arm 40 — all NO ERRORS; `ml2_rec.js check` 198 / 0 bad; `test_ml2_replay.js` 64 checks NO ERRORS (S/ml2s5/replay_final.log;
   red-first on S/ml2s5/base_dist.html: 10 errors on B_s20 + D_s32); `test_ml2_shadow.js` full run 68 passed + 2 «same» failures (the
   new follow-up turn records have no `ok`) ⇒ fixed (7bc26b01) ⇒ ONLY=same 58 NO ERRORS, s5 9 checks (red-first: exception on base),
   final full re-run 70 checks NO ERRORS (S/ml2s5/shadow_final2.log); bind_oracle 373/373 NO ERRORS (S/ml2s5/bind.log); `test_tour1_r33_fcast.js` PASS, closed
   questions (flags off) 40 (unchanged); `test_tour1_r33_take.js` NO ERRORS; `build.py --check` in sync; docs gate 14 passed.
   Bundle diff vs base (S/ml2s5/bundle_diff.txt): a26 else-branch (afterSysTurnHooks), schema chunk (problem_ref `#`), a49 default false,
   a50 calc inputs, a52 — with the flag off nothing runs but a52's immediate returns.

## State: DONE — handed back
Open: the 8 measured gaps (WORKLOG (207) / HANDBOOK row 142 (a)–(g)); real-model arm still has no key.
