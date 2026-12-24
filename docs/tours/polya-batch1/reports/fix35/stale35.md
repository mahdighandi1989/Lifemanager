# Round 35 fixer «stale35» — staleness propagation and proposals (FIX35)

## ▶ RESUME
- Worktree `S/wt_stale35`, branch `fix35-stale35`, base 804c44bf (code = a94f8a8b). Local commits only; never pushed.
- Evidence dir: `S/stale35/` (logs, dumps).
- [x] 1 r34_pack.js wrapper + fixtures (13 runs) in tests/fixtures/r34_tour
- [x] 2 reproduced on base (probes in S/stale35/base*/, flag runs flag1/): A34-5, A34-13, B34·D9, R34-D-13 NOT caused by any S33_* flag (all 7 on ⇒ same output); A34-16 by the a27 result-stale path (cross-problem, written before the datum)
- [~] 3 fixes in src (a38, a27), flags S35_ANS / S35_ORDRES / S35_HELD / S35_PREV / S35_ORPH / S35_LAB; probes green for A34-13, A34-16, B34·D9, R34-D-13; A34-5 + A34-33 pending; test `tests/test_tour1_r35_stale35.js` written (not yet run)
- [ ] 4 gates (bind_oracle, r33_*, r34_disp, r32_corr, build --check, docs gate), replay classification
- [ ] 5 docs (WL202 / PR199 / §12 row 137, AUDIT_LOG, experiences) + hand-back
- Probe status (S/stale35/new8.html = current src, debug hooks removed): A34-13 ✓, A34-16 ✓, B34·D9 ✓, R34-D-13 ✓ (24.64 / 20,944), A34-5 ✓ (16640 stale, no number, label «۳۲ تا»), A34-33 ✓ (root: a38 `isNumD` counted digit groups — «۱۸ میلیون» ⇒ «۱۸ میلیون و ۵۰۰» was not numeric ⇒ engine never ran; flag S35_AMT; residual: «۲۱۶» not reached), C32-5 ✓ at s23 p16 («۳ ⇒ ۳»; same-digit other datum «تخم‌مرغ ۸ ⇒ ۹» dropped from others; C1 fallback blocked).
- Running: BASE whole-run dump (S/stale35/BASE, 13 runs, dumpbase.sh) and test_tour1_r35_stale35 on new8 (T_r35new.log).
- Next step: test red on base.html; NEW dump on new8; diff+classify; gate tests; docs.
