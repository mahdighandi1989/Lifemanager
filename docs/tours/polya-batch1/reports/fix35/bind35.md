# bind35 — round-35 fixer: binding answers/records to the right plan, problem, tool, record

## ▶ RESUME
- Worktree `S/wt_bind35`, branch `fix35-bind35`, base 804c44bf (work-branch head; code = a94f8a8b). Commit locally only, never push.
- Scratch: `S/bind35/` — `base.html` (build of base), `BASE/` (base dumps of the 16 packed r34 runs, done), `tools/diag.js` + `done.js`/`c29.js` (replay to step N and read state), `trace.html` (base + close29 stack trace).
- DONE: `tests/r34_pack.js` + fixtures `tests/fixtures/r34_tour/{A_oA1,A_tA1,A_aA4,A_s01,B_dB1,B_dB2,B_dB3,B_s13,C_aC3,C_s29,C_oC1,D_s30,D_tD1,D_tD3,D_tD4,D_pwD2}`.
- DONE (src, committed): goalOk33 verification (B34·D3/C34-8, flag BD35_GOAL); fcast built item (R34-D-10, flag BD35_FCB).
- IN WORK (src, uncommitted until verified): a45 ordinal-vs-name conflict ⇒ ask (R34-D-1, BD35_ORD); a41 R3 needs a question shown before her message + no re-ask of the same open done-question (C33-17, BD35_R3); multi-day «آره» spares older questions (C31-25, BD35_YES); goalOk33 also takes retract records as taken-back numbers.
- Test `tests/test_tour1_r35_bind35.js`: goal + fcast parts green on new1 except the «15 taken back» look-alike (fixed since, re-run owed).
- Next: diag B_dB1/A_aA4/A_oA1/B_dB2/B_dB3 (running: `tools/run_done_diag.sh` ⇒ `diag_base/`), then B34·D12, A34-24, B34·D14; then A34-26, A34-31, A34-28, R34-D-15/17; then test, replay diff, docs.

## Ids
C31-25, C33-17, B34·D12, B34·D14, R34-D-1, R34-D-15, R34-D-17, A34-28, A34-31, A34-26, A34-24, R34-D-10, B34·D3 / C34-8.
