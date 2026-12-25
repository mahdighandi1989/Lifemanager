# date36 — round-36 fixer: date and plan readers, recurring plans

## ▶ RESUME
- Branch `fix36-date36` (worktree `S/wt_date36`), base aaf3d561 (work branch head; code = 682d62c7 merge35). Pushed after every green step.
- Scratch: `S/date36/` (diag.js / run.sh = one replay to step N + an eval; base.html = build of the base).
- Fixtures: `apps/learning-architecture/tests/fixtures/r35_tour/` (B_nB1, B_oB1, C_aC3, C_s22, A_s01, D_oD1, D_tD4) via `tests/r35_pack.js` (same file as take36's).
- Done so far (src, not yet tested end-to-end): B35·D2 (a47 prior `last`, flag DT36_PRL), B33·D21 (a41 «ثبت نکن» binds only to a just-asked date question, DT36_NOR), C35-9 (a41 past report ⇏ plan dated after it, DT36_PAST; gone31 exception = row asked right before her message, DT36_SEEN), C35-5 (a41 ✏️ re-reads the gone31 row of the edited plan, DT36_EDG — in progress).
- Next step: finish C35-5, red-first test `tests/test_tour1_r36_date36.js`, then R35-REC (`plan.every`).
