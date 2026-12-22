# Round 33 fixer «fcast33» — the 🎯 booking/settling family (§10.2 root)

## ▶ RESUME
- Base 7d3d9e05 (work branch head); own worktree branch `fix33-fcast33`, not pushed, main untouched.
- Step 1 DONE: `tests/r33_pack.js` (mechanical copy of r32_pack.js for T/round33X) + fixtures `tests/fixtures/r33_tour/{A_s05,B_nB1,B_dB1,B_dB3,C_pwC2,D_tD2}`.
- Step 2 DONE (2ee7f66d): src — `PR.fcast33` (a41) verifies coach_state.fcast incl. `{id,p}`; a27 calls it; flags `Q31.FC33_READ` (predExplicit, same28 in bookPred, a45 vagueGoal27, a27 predTurn23) and `Q31.FC33_VERDICT` (predVerdict after the page's own ask) default off; fcast_verdict with a bad quote asks once; A33-18 silent close; contract text in a27 STATE_X + a41 open-🎯 hook.
- Base dump of the six runs: scratch `fcast33/BASE6` (base.html = build of 7d3d9e05).
- Step 3 DONE (efe51a6e): tb31 contest asks kept (model-verdict guard `C.fv33`), judged-🎯 hook broadened, herDates no day ask for numberless «مطمئنم», fixtures re-packed with `ridq` (fc id ⇒ text) and fullreplay maps fc ids by text. `test_tour1_r33_fcast.js` PASS on the new build (questions flags-off 36+3).
- Replay dumps: BASE6b (base.html + new harness) vs NEW2 (build of 2ee7f66d+regex fix) in scratch; all six classified intended/replay-artefact (see «Replay» below when written).
- NOW: legacy forecast tests run with flags OFF (scratch `fcast33/leg/`, off-side record) + r33 test on base.html (red proof, `t33_base.log`).
- NEXT: `tests/q31_legacy.json` (lla_boot presets FC33 flags for legacy tests of the quarantined reader) ⇒ re-run them flags-on (must be green) ⇒ regression set (bind_oracle 373, bigint, r17_coach, f8_pilot, r31_answer, r32_*) ⇒ final 6-run dump+diff on the final build ⇒ docs (WORKLOG 198, PROGRESS 195, HANDBOOK §12 133, AUDIT_LOG, experience update) ⇒ docs gate ⇒ hand-back.
