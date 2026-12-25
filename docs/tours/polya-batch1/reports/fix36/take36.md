# Round 36 fixer «take36» — take-back journal, the accept reader, guess revival (§10.2)

## ▶ RESUME
- **Branch / base:** `fix36-take36` (pushed), worktree `S/wt_take36`, from aaf3d561 (work-branch head, code = 682d62c7 merge35).
- **State: CODE DONE, GATES RUNNING.** Fix commit 43b15dd1 + docs c68b86f1 (pushed). `test_tour1_r36_take36.js`: base build (aaf3d561) red on every id; head green (all blocks; last full pass on the head before the guess/C35-10/R34-D-8 edits, the subset C_s23/D_s36/C_pwC1/D_arD1/A_s08 green on 43b15dd1). Docs gate 14 passed; `build.py --check` in sync.
- **Running / next:** replay dumps of the 10 r35 runs (`S/take36/dumpB` base, `S/take36/dumpN` head) ⇒ `tour1_r31_fullreplay.js diff`; then r35_take, r35_stale35, r35_bind35, bind_oracle, r33_*, r34_disp, r32_corr/ask, r17_coach, f8_pilot, correction/arith/prior banks; a final full run of the r36 test on the head; hand-back.
- **If scratch is lost:** base build = `git archive aaf3d561 apps/learning-architecture | tar -x` into a scratch dir + `build.py` there (pass `LLA_FILE=<that dist>`); head = this branch's `build.py`.
- Probe helpers (scratch, not needed to resume): `S/take36/probe.js NAME UPTO [expr.js]`, `S/take36/pstep.py G sid p…` (p number ⇒ fixture step).
