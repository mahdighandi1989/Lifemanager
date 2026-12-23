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
- started; base built (`S/ml2s5/base_dist.html`, bundle lla.cc7158f1b4.js).

## Next step
- step 1 (a52).
