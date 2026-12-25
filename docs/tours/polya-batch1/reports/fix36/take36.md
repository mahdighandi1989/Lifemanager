# Round 36 fixer «take36» — take-back journal, the accept reader, guess revival (§10.2)

## ▶ RESUME
- **Branch / base:** `fix36-take36` (pushed), worktree `S/wt_take36`, from aaf3d561 (work-branch head, code = 682d62c7 merge35).
- **State: CODE DONE (head 668da1bf, pushed), FINAL GATE RUNNING.** `test_tour1_r36_take36.js` red on the base build (aaf3d561 + ownership.json) for every id, green on the head (subsets re-run after each later edit). Docs gate 14 passed; `build.py --check` in sync.
- **Running / next:** head dumps of the 10 r35 runs on 668da1bf (`S/take36/dumpN3`) ⇒ diff vs `S/take36/dumpB` (base, with `docs/supervisor/ownership.json` — the first base build lacked it, which changed only gap-sheet area labels: environment); then the gate list (r35_take, r35_stale35, r35_bind35, bind_oracle, r33_take/stale/fcast/bigint, r34_disp, r32_corr/ask, r17_coach, f8_pilot, r36_take36 full) via `S/take36/gate.sh`; hand-back.
- **If scratch is lost:** base build = `git archive aaf3d561 apps/learning-architecture | tar -x` into a scratch dir + `build.py` there (pass `LLA_FILE=<that dist>`); head = this branch's `build.py`.
- Probe helpers (scratch, not needed to resume): `S/take36/probe.js NAME UPTO [expr.js]`, `S/take36/pstep.py G sid p…` (p number ⇒ fixture step).
