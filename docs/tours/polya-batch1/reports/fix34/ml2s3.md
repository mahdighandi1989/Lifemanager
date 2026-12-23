# ml2-s3 — RESUME card (ML2 step S3: shadow mode + per-family diff log)

Branch `ml2-s3` (from `ml2-s0` ccc350d0), worktree `S/wt_ml2s3`. Local commits only; never pushed by ml2-s3.
Mandate: design `docs/decisions/2026-12-23-ml2-design.md` §3, §4.1, §7.2 (shadow), §7.4 (gate), §9 row S3; STATE 2026-12-23 rulings
(ml2 HANDED BACK, label check, ml2-s1/s2/s0 DONE incl. R1 rounding, R2 past). Page behaviour must not change (`APP.Q31.ML2_SHADOW` default off;
flag on ⇒ her visible page unchanged). ml2-s4 (a51 ask queue, a47 providers) runs in parallel: not touched here.

## Plan
1. `src/app/a52_shadow.js` (`APP.SH52`, `APP.ML2_DIFF`) behind `Q31.ML2_SHADOW` (+ `Q31.ML2_LIVE` for a live extractor); build.py lists it after a50.
2. Replay hook in `tests/tour1_r31_fullreplay.js`: `opt.ml2` / `LLA_ML2_REC=<file|dir>` / `LLA_ML2_DIFF=<dir>`; shadow kept across reloads.
3. `tests/test_ml2_shadow.js` (off, fold, diff, failed, rec, same ×4 runs, purity); red-first on the build without a52.
4. Unchanged-proof: bind_oracle 373/373, r33 fcast/take, ml2 verify/store/eval/extract, build --check, bundle diff = a52 appended only.
5. Docs: WORKLOG (204), PROGRESS 201, HANDBOOK §12 row 139, AUDIT_LOG, REMOVAL_CANDIDATES, experiences update; docs gate 14.

## Done
- (in progress) a52 + replay hook + test written; REMOVAL_CANDIDATES rows. Bundle = previous bundle + a52 appended (prefix byte-identical).

## Next step
- Get `node tests/test_ml2_shadow.js` green (log `S/ml2s3/t1.log`), then red-first with `LLA_FILE=S/ml2s3/base_dist.html`, commit, run gates.
