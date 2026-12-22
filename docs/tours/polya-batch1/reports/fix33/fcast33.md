# Round 33 fixer «fcast33» — the 🎯 booking/settling family (§10.2 root)

## ▶ RESUME
- Base 7d3d9e05 (work branch head); own worktree branch `fix33-fcast33`, not pushed, main untouched.
- Step 1 DONE: `tests/r33_pack.js` (mechanical copy of r32_pack.js for T/round33X) + fixtures `tests/fixtures/r33_tour/{A_s05,B_nB1,B_dB1,B_dB3,C_pwC2,D_tD2}`.
- NEXT: base dump of the six runs (scratch `fcast33/BASE6`), then find the page's deciding paths (a41 `PR.predExplicit`, `PR.predVerdict`), flag them, move booking/settling to `coach_state.fcast` (+`id` for % updates) and `fcast_verdict`.
