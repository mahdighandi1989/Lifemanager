# Round 35 fixer «take35» — take-back and correction-of-a-correction (§10.2, family root)

## ▶ RESUME
- **Branch / base:** local branch `fix35-take35` in worktree `S/wt_take35`, from 804c44bf (work branch head; code = a94f8a8b). Not pushed; main untouched.
- **State: IN PROGRESS.** Fixtures packed (`tests/r34_pack.js`, `tests/fixtures/r34_tour/` A_s01 A_s02 B_s14 B_nB3 C_s23 D_dp2 D_tD1 D_tD3 D_arD1). Family fix in a27 (`undoFind33` chain + magnitude, `undoRun35`, `tbPre35`, `arithVeto35`, `stampT1_35`, rebase of a correction-of-a-correction). Red-first test `tests/test_tour1_r35_take.js` written; first head/base runs in progress (logs `S/t35/r35_head1.log`, `S/t35/r35_base.log`; base build = detached worktree `S/t35/basewt` at 804c44bf).
- **Next:** read the two logs; fix what is red on head; add tD1 p27 / tD3 p54 rebase checks and C25-8 form 2 / A34-34; run gates (bind_oracle, r33_fcast/take/stale/bigint, r34_disp, r32_corr, banks); whole-tour replay dump/diff; docs (WORKLOG 203, PROGRESS 200, HANDBOOK §12 138, AUDIT_LOG, experience, REMOVAL_CANDIDATES `TK35_*`).

## Flags (APP.Q31, default off = new behaviour)
`TK35_MAG` (value match without magnitude), `TK35_CHAIN` (chain take-back), `TK35_T1` (window end after the whole action), `TK35_TBFIRST` (take-back before the meaning guards), `TK35_ARITH` (arithmetic verification of a changed result + truthful take-back of a refused correction), `TK35_REBASE` (correction of a correction = new correction of the same datum at its source).
