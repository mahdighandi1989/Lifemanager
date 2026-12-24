# Round 35 fixer «stale35» — staleness propagation and proposals (FIX35)

## ▶ RESUME
- Worktree `S/wt_stale35`, branch `fix35-stale35`, base 804c44bf (code = a94f8a8b). Local commits only; never pushed.
- Evidence dir: `S/stale35/` (logs, dumps).
- [x] 1 r34_pack.js wrapper + fixtures (13 runs) in tests/fixtures/r34_tour
- [x] 2 reproduced on base (probes in S/stale35/base*/, flag runs flag1/): A34-5, A34-13, B34·D9, R34-D-13 NOT caused by any S33_* flag (all 7 on ⇒ same output); A34-16 by the a27 result-stale path (cross-problem, written before the datum)
- [~] 3 fixes in src (a38, a27), flags S35_ANS / S35_ORDRES / S35_HELD / S35_PREV / S35_ORPH / S35_LAB; probes green for A34-13, A34-16, B34·D9, R34-D-13; A34-5 + A34-33 pending; test `tests/test_tour1_r35_stale35.js` written (not yet run)
- [ ] 4 gates (bind_oracle, r33_*, r34_disp, r32_corr, build --check, docs gate), replay classification
- [ ] 5 docs (WL202 / PR199 / §12 row 137, AUDIT_LOG, experiences) + hand-back
- Code final at be756c4a (bundle `lla.f91812917b.js`; page copy S/stale35/new12.html). Disk-full window 01:37Z: all runs touching it were discarded and re-run (NEW dump, r35 test, gates); worktree clean, fsck clean.
- Later fixes after the first full run: label never a whole clause (72023fdc, A_s04 «خاله‌م … ۶ نفریم» ⇒ «۶ نفر»); C1 number withheld only when its record holds another corrected input (be756c4a, bank R26 U7 «نیم کیلو» red on 72023fdc).
- Done: red on base.html — 8 named checks red (T_r35base.log); BASE dump (13 runs); question counts (qcount.js).
- Running: queue S/stale35/QUEUE — NEW dump on new12 (dumpnew4.log), r35 test (T_r35final.log), 24 gate tests (T_G_*.log).
- Next step: when done: diff + `cls.js` per run, re-check classes; fill hand-back; docs gate; commit.
