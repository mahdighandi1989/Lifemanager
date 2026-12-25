# bind36 — round-36 fixer: which problem a turn or record belongs to (`coach_state.prob`)

## ▶ RESUME
- Branch `fix36-bind36` (worktree `S/wt_bind36`, base aaf3d561). Pushed after each green step.
- Scratch evidence: `S/bind36/` (base.html = base build, t36_*.log, probes probe2.js/dumpp.js, replay dumps).
- Done so far: prob reader (a45 `ST.prob36`, a27 contract line + csExtra record), consumers: a45 onState / ownCalc28 / ST.owns / importChat, a40 own30, a41 start_practice; R35-D-1 ask closed by prob + prompt text; fixtures `tests/fixtures/r35_tour/` (D_s30 D_s37 D_tD1 D_xM A_oA1 A_s01 A_s06 B_nB3 C_s25), `tests/r35_pack.js`, red-first test `tests/test_tour1_r36_bind36.js`.
- R35-D-2: root is the D harness (`kit/round35/D/tools/run35.js` line 70 maps a fresh reply's pid) — patch `reports/fix36/bind36_run35_pid.patch`.
- Next step: see the last line of this card.
- 01:58Z: head 5081ceb5 pushed. Red-first test green on head (14 cases + nB3 3 + s25 3), base red (9 named). Story/stage banks r23/r25/r26/r26_bank/r27_classify/r31_stage green (r31_stage: B_s13 left the reopen list). Running: regression set (r35_bind35, r35_take, r35_stale35, bind_oracle, r33_*, r34_disp, r32_corr, r17_coach, live_problem) on `S/bind36/head1.html`; NEW replay dump `S/bind36/NEW` (BASE done in `S/bind36/BASE`). Next: diff BASE/NEW, classify, qcount, hand-back.
