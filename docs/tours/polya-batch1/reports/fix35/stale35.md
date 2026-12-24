# Round 35 fixer «stale35» — staleness propagation and proposals (FIX35)

## ▶ RESUME
- Worktree `S/wt_stale35`, branch `fix35-stale35`, base 804c44bf (code = a94f8a8b). Local commits only; never pushed.
- Evidence dir: `S/stale35/` (logs, dumps).
- [x] 1 r34_pack.js wrapper + fixtures (13 runs) in tests/fixtures/r34_tour
- [x] 2 reproduced on base (probes in S/stale35/base*/, flag runs flag1/): A34-5, A34-13, B34·D9, R34-D-13 NOT caused by any S33_* flag (all 7 on ⇒ same output); A34-16 by the a27 result-stale path (cross-problem, written before the datum)
- [~] 3 fixes in src (a38, a27), flags S35_ANS / S35_ORDRES / S35_HELD / S35_PREV / S35_ORPH / S35_LAB; probes green for A34-13, A34-16, B34·D9, R34-D-13; A34-5 + A34-33 pending; test `tests/test_tour1_r35_stale35.js` written (not yet run)
- [ ] 4 gates (bind_oracle, r33_*, r34_disp, r32_corr, build --check, docs gate), replay classification
- [ ] 5 docs (WL202 / PR199 / §12 row 137, AUDIT_LOG, experiences) + hand-back
- Code final at 3efc3245 (bundle `lla.2be16c48bc.js`; page copy S/stale35/new10.html). Docs committed 77e1242d (WL202 / PR199 / §12 row 137; docs gate 14 passed; `build.py --check` in sync).
- Probes on new10: A34-13, A34-16, B34·D9, R34-D-13, A34-5, A34-33 ✓ (test green on new8 = same code minus C29-14/C32-7 bits: 12 replays NO ERRORS); C29-14 ✓ (s23 p12 «۱٫۷۵ ⇒ ≈ ۱٫۳۶» = 30/22); C32-5 p16 ✓ «۳ ⇒ ۳»; C32-5/7 p21, p22: no wrong number any more («۳» stale, no number — correct 4.8 / 5.33 not reached).
- Running (queue S/stale35/QUEUE, worker q2.sh): r35 test on new10 (T_r35final.log), red run on base.html (T_r35base.log), then 24 gate tests (T_G_*.log); NEW dump S/stale35/NEW (dumpnew.sh). BASE dump done (S/stale35/BASE, 13 runs).
- Next step: when the dump finishes: `LLA_FX_DIR=tests/fixtures/r34_tour node tests/tour1_r31_fullreplay.js diff S/stale35/BASE S/stale35/NEW --report S/stale35/diff.md`, classify every changed turn; count closed questions; fill the hand-back.
