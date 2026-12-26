# date37 — round-37 rebuilder: date / plan / recurring / deadline reader (brief: runners/REBUILD37.md)

## ▶ RESUME
- Branch `rb37-date37` (worktree `S/wt_date37`), base 6c809fa7 (work branch head; code = ceb2d851). Pushed after every green step.
- Scratch: `S/date37/` (diag.js = replay one fixture run to step N + an eval; base.html = build of the base).
- Fixtures: `apps/learning-architecture/tests/fixtures/r37_date37/` packed with `tests/r36_pack.js` (LLA_PACK_OUT): A_s03, B_nB1, B_aB3, B_s14, B_s19, C_aC3, C_oC1, D_aD2, D_s34, D_tD2, D_tD4, D_xR.
- DONE step 1: inventory `reports/rebuild37/date37_inventory.md` (88 ids, 174 instances; r36 = 40).
- DONE step 2: spec `reports/rebuild37/date37_spec.md` (6 decisions, one owner each, inputs, states, look-alikes).
- Step 4 (module) in progress, committed: `src/app/a50_date37.js` + call sites (a47 prior `last`, a41 C72 / doneFromHer28 / «امروز» roll, a27 plansDue keepOpen / same-path sameWhen35 / cond veto). Spot-checked on replay: B35·D2, R36-D-22, R36-D-3/R36-D-4 (xR) behave.
- Step 3 (replay suite `tests/test_tour1_r37_date37.js`) — next; base dumps of the 20 r36 runs: `S/date37/BASE/` (fullreplay dump, base.html), viewer `S/date37/show.py`.
