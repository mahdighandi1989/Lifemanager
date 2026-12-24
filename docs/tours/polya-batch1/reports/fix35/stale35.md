# Round 35 fixer «stale35» — staleness propagation and proposals (FIX35)

## ▶ RESUME
- Worktree `S/wt_stale35`, branch `fix35-stale35`, base 804c44bf (code = a94f8a8b). Local commits only; never pushed.
- Evidence dir: `S/stale35/` (logs, dumps).
- [x] 1 r34_pack.js wrapper + fixtures (13 runs) in tests/fixtures/r34_tour
- [x] 2 reproduced on base (probes in S/stale35/base*/, flag runs flag1/): A34-5, A34-13, B34·D9, R34-D-13 NOT caused by any S33_* flag (all 7 on ⇒ same output); A34-16 by the a27 result-stale path (cross-problem, written before the datum)
- [~] 3 fixes in src (a38, a27), flags S35_ANS / S35_ORDRES / S35_HELD / S35_PREV / S35_ORPH / S35_LAB; probes green for A34-13, A34-16, B34·D9, R34-D-13; A34-5 + A34-33 pending; test `tests/test_tour1_r35_stale35.js` written (not yet run)
- [ ] 4 gates (bind_oracle, r33_*, r34_disp, r32_corr, build --check, docs gate), replay classification
- [ ] 5 docs (WL202 / PR199 / §12 row 137, AUDIT_LOG, experiences) + hand-back
- Code final at a68f420e (bundle `lla.aa71209ca5.js`; page copy S/stale35/new13.html). r33_stale on be756c4a had shown raw-unit proposals on the r31 A_s01 fixture («۲۲۵۷۰۰۰۰ میلیون») ⇒ the amount gate was replaced by `amt35` (rewrite in the old value's magnitude); on new13: r33_stale 16/16 NO ERRORS, r35 12/12 NO ERRORS.
- Disk-full window 01:37Z: all runs touching it were discarded and re-run; worktree clean, fsck clean.
- Running: queue S/stale35/QUEUE — NEW dump on new13 (dumpnew5.log), 23 remaining gate tests (T_G_*.log).
- Next step: when done: diff + `cls.js` per run, re-check classes vs the earlier pass; fill hand-back; docs gate; commit.
