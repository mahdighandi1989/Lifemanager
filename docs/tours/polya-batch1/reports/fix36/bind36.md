# bind36 — round-36 fixer: which problem a turn or record belongs to (`coach_state.prob`)

## ▶ RESUME
- Branch `fix36-bind36` (worktree `S/wt_bind36`, base aaf3d561). Pushed after each green step.
- Scratch evidence: `S/bind36/` (base.html = base build, t36_*.log, probes probe2.js/dumpp.js, replay dumps).
- Done so far: prob reader (a45 `ST.prob36`, a27 contract line + csExtra record), consumers: a45 onState / ownCalc28 / ST.owns / importChat, a40 own30, a41 start_practice; R35-D-1 ask closed by prob + prompt text; fixtures `tests/fixtures/r35_tour/` (D_s30 D_s37 D_tD1 D_xM A_oA1 A_s01 A_s06 B_nB3 C_s25), `tests/r35_pack.js`, red-first test `tests/test_tour1_r36_bind36.js`.
- R35-D-2: root is the D harness (`kit/round35/D/tools/run35.js` line 70 maps a fresh reply's pid) — patch `reports/fix36/bind36_run35_pid.patch`.
- Next step: see the last line of this card.
