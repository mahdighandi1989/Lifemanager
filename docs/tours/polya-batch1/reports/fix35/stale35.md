# Round 35 fixer «stale35» — staleness propagation and proposals (FIX35)

## ▶ RESUME
- Worktree `S/wt_stale35`, branch `fix35-stale35`, base 804c44bf (code = a94f8a8b). Local commits only; never pushed.
- Evidence dir: `S/stale35/` (logs, dumps).
- [x] 1 r34_pack.js wrapper + fixtures (13 runs) in tests/fixtures/r34_tour
- [x] 2 reproduced on base (probes in S/stale35/base*/, flag runs flag1/): A34-5, A34-13, B34·D9, R34-D-13 NOT caused by any S33_* flag (all 7 on ⇒ same output); A34-16 by the a27 result-stale path (cross-problem, written before the datum)
- [~] 3 fixes in src (a38, a27), flags S35_ANS / S35_ORDRES / S35_HELD / S35_PREV / S35_ORPH / S35_LAB; probes green for A34-13, A34-16, B34·D9, R34-D-13; A34-5 + A34-33 pending; test `tests/test_tour1_r35_stale35.js` written (not yet run)
- [ ] 4 gates (bind_oracle, r33_*, r34_disp, r32_corr, build --check, docs gate), replay classification
- [ ] 5 docs (WL202 / PR199 / §12 row 137, AUDIT_LOG, experiences) + hand-back
- Probe status (S/stale35/dbg5.html = current src + temporary /*DBG35*/ hooks): A34-13 ✓, A34-16 ✓, B34·D9 ✓, R34-D-13 ✓ (24.64 / 20,944), A34-5 ✓ (16640 stale, no number, label «۳۲ تا»). A34-33: root = a27 D21 pair was the whole clause (model old «۱۸ میلیون» inside «… ۱۸ میلیونه» not verified) ⇒ no numeric pair ⇒ engine never ran; fix `old35` (S35_OLDQ) pending probe dbg6. C32-5 (C s23 p16 «۳ ⇒ ۲٫۴»): same-digit other datum (eggs 8⇒9) removed from others + C1 fallback blocked (many35/same35); pending probe.
- Next step: read dbg6 A_s01 and dbg5 C_s23 p16; then remove /*DBG35*/ hooks; run test red/green; gates; replay.
