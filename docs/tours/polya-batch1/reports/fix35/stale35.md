# Round 35 fixer «stale35» — staleness propagation and proposals (FIX35)

## ▶ RESUME
- Worktree `S/wt_stale35`, branch `fix35-stale35`, base 804c44bf (code = a94f8a8b). Local commits only; never pushed.
- Evidence dir: `S/stale35/` (logs, dumps).
- [ ] 1 r34_pack.js wrapper + fixtures for A_s09 A_s08 A_s01 A_s03 A_s04 A_s07 A_pA2 B_nB3 D_tD1 C_s23 C_pwC1
- [ ] 2 reproduce each id on base; find the S33_* rule that caused it
- [ ] 3 fix at root, red-first test `tests/test_tour1_r35_stale35.js`
- [ ] 4 gates (bind_oracle, r33_*, r34_disp, r32_corr, build --check, docs gate), replay classification
- [ ] 5 docs (WL202 / PR199 / §12 row 137, AUDIT_LOG, experiences) + hand-back
- Next step: 1.
