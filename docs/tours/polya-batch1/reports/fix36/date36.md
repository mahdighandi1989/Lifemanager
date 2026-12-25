# date36 — round-36 fixer: date and plan readers, recurring plans

## ▶ RESUME
- Branch `fix36-date36` (worktree `S/wt_date36`), base aaf3d561 (work branch head; code = 682d62c7 merge35). Pushed after every green step.
- Scratch: `S/date36/` (diag.js / run.sh = one replay to step N + an eval on a dist snapshot; base.html = build of the base; BASE/ NEW/ = full-replay dumps of the 7 r35 runs; regs.sh = sequential page tests).
- Fixtures: `apps/learning-architecture/tests/fixtures/r35_tour/` (B_nB1, B_oB1, C_aC3, C_s22, A_s01, D_oD1, D_tD4) via `tests/r35_pack.js` (identical to take36's).
- DONE (src + red-first test `tests/test_tour1_r36_date36.js` green on head, red on base): B35·D2 (DT36_PRL), B33·D21 (DT36_NOR), C35-9 (DT36_SEEN + DT36_PAST), C35-5 (DT36_EDG), A35-8 (DT36_LATER), R35-REC `plan.every` + C33-17 residual (DT36_REC). Docs: WORKLOG 206 / PROGRESS 203 / §12 141 (next free on this branch; FIX36 gave 208/205/143), REMOVAL_CANDIDATES, AUDIT_LOG, experiences update.
- Next step: run r31_dates, r28_dates_bank, r29_dates_bank on S/date36/base.html (basecmp.sh); if base green, bisect with DT36_SEEN/PAST/REC flags; then r32_ask, r33_stale, r33_take, r34_disp, r26_today, r33_fcast.
- OPEN (no fix): D31-27 (needs a model field linking a 🎯 to her day words — ruling request), D31-36 (tD4's id is the 🎯 confidence ask — fcast family, NOT-MINE).
