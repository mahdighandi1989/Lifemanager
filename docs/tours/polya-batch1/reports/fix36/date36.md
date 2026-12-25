# date36 — round-36 fixer: date and plan readers, recurring plans

## ▶ RESUME
- Branch `fix36-date36` (worktree `S/wt_date36`), base aaf3d561 (work branch head; code = 682d62c7 merge35). Pushed after every green step.
- Scratch: `S/date36/` (diag.js / run.sh = one replay to step N + an eval on a dist snapshot; base.html = build of the base; BASE/ NEW/ = full-replay dumps of the 7 r35 runs; regs.sh = sequential page tests).
- Fixtures: `apps/learning-architecture/tests/fixtures/r35_tour/` (B_nB1, B_oB1, C_aC3, C_s22, A_s01, D_oD1, D_tD4) via `tests/r35_pack.js` (identical to take36's).
- DONE (src + red-first test `tests/test_tour1_r36_date36.js` green on head, red on base): B35·D2 (DT36_PRL), B33·D21 (DT36_NOR), C35-9 (DT36_SEEN + DT36_PAST), C35-5 (DT36_EDG), A35-8 (DT36_LATER), R35-REC `plan.every` + C33-17 residual (DT36_REC). Docs: WORKLOG 206 / PROGRESS 203 / §12 141 (next free on this branch; FIX36 gave 208/205/143), REMOVAL_CANDIDATES, AUDIT_LOG, experiences update.
- Base comparison DONE: the 3 red date banks are pre-existing on base (cause bind35 BD35_SHOWN/BD35_R3, probed). Green so far: r33_fcast, r26_today. Next step: wait for r34_disp, r33_take, r32_ask, r33_stale (S/date36/regs2.sh, summary regs2_summary.txt), then hand back.
- OPEN: D31-27 assigned to fcast (rulings36); D31-36 NOT-MINE (fcast).
