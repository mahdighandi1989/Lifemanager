# Round 34 fixer «disp34» — the DISPLAY family (review 2026-12-23 §4.A.2–3)

## ▶ RESUME
- Worktree `scratchpad/wt_disp34`, branch `fix34-disp34`, base merge33 f4318b29. Not pushed; main untouched.
- DONE: fixtures (c12357f1), s21 kit (42ef6301), src + test (be331658; `test_tour1_r34_disp.js` 20 blocks PASS on new build = scratch `disp34/new4.html`, 19 named failures on base `disp34/base.html`), docs (938e0c92; reserved numbers ⇒ gate green only after stale33's 200/197 land, proved in scratch copy: 14 passed).
- RUNNING: NEW dump `disp34/NEW` (`disp34/dump1.sh`, new4.html) vs BASE `disp34/BASE` (24 runs); regressions `disp34/reg1`, `disp34/reg2` (`leg.sh`, `chain.sh`). bind_oracle 373/373 done.
- NEXT: diff + classify; questions count; legacy register tests ⇒ q31_legacy.json if they test quarantined behaviour; final report.
