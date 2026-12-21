# Round 32 fixer «dates32» — dates, plans, deadlines, 🎯 forecasts (§10.2)

## ▶ RESUME
- Base 9afe1d36 (work branch claude/life-program-flow-diagram-q37jvr); this fixer's worktree branch, not pushed, main untouched.
- Done and committed: 67479ad5 (r32 fixtures for A_s01, A_s05, A_aA4, B_s20, C_s22, C_aC3, C_pwC2, D_s38, D_tD2, D_tD4 + `tests/r32_pack.js` + `tour1_r31_fullreplay.js` loads `r32_tour/<name>`),
  3f90d054 (src fixes + `test_tour1_r32_dates.js`, `test_tour1_r32_fcast.js`).
- Also committed: 6856743a (coach_state.past), 2e4628e4 (C29-6 kept: a day clause naming the act still answers its row), c0bc7980 (REMOVAL_CANDIDATES note), 1d5368ff (WORKLOG 194 / PROGRESS 191 / HANDBOOK §12 129 / AUDIT_LOG; docs gate 14 passed).
- **STOPPED by the owner (2026-12-21).** Code, tests and docs are all committed; nothing is lost but the whole-tour replay check.
- Verified on the final build (src = 2e4628e4): `test_tour1_r32_dates.js` PASS (base build: 12 named checks red, look-alikes green); `test_tour1_r32_fcast.js` PASS (base: red); 25 tests of the dates/forecast family green (r27–r31 dates + forecast incl. banks and replays, `r31_bind_oracle` 373/373, `r17_coach`, `r31_f8_pilot`); docs gate 14 passed. Closed questions to her in the 4 r32 replays: base 54 ⇒ new 53 (C_s22 +1 needed ask; A_s01 −1 and D_s38 −1 noise asks gone).
- **Lost (scratch only, must be re-run):** the whole-tour dump NEW and its diff against the F8 pilot dump. It had reached 88/112 runs; the 56 runs of half 1 showed 4 changed runs: A_s01 (A32-17, intended), C_s22 (C32-13, intended), B_s19 (only `r.e` 🎯 list order in a runner probe — environment suspect, confirm by re-dumping B_s19 on the base build), C_tC1t (`r.e` prints the LLA_FILE name — artifact of the dump file name, not code). Nothing unexplained so far.
- **Exact next step (commands, from `apps/learning-architecture/`):**
  1. `python build.py` ; `cp dist/learning-architecture.html $S/learning-architecture.html` (S = a scratch dir; keep the file NAME `learning-architecture.html` so the normalizer hides it — avoids the C_tC1t artifact).
  2. `LLA_FILE=$S/learning-architecture.html LLA_BROWSER_TIMEOUT=3600 node tests/tour1_r31_fullreplay.js dump --out $S/DUMP_NEW --jobs 2`
  3. BASE: the pilot dump `scratchpad/f8/DUMP_MERGED` if it still exists (mixed builds new1/new2/new3 of the pilot) — else build 9afe1d36 in a scratch worktree and dump it the same way to `$S/DUMP_BASE`.
  4. `node tests/tour1_r31_fullreplay.js diff <BASE> $S/DUMP_NEW --exclude tests/fixtures/r31_tour/NONREPRO.json --json $S/diff.json --report $S/diff.md`
  5. For every changed run not explained by C32-13/C32-18/C32-19/A32-17/D31-16 (or the model-report paths, which recorded replies never trigger): re-dump that run on the base build (`--only <run>`) and diff base-vs-base to separate environment from code. Expected side effect seen in the r32 C_aC3 probe: «ماهِ پیش رفتم بانک» now closes the unbooked «شنبه می‌رم بانک» row (pre-existing page close path `doneFromHer28`, HANDBOOK §12 row 129 (د)).
  6. Put the numbers in WORKLOG 194 «[FINDING]» (replace «(اعداد در ادامه)»), in this report, run `python build.py` and the docs gate, commit, hand back.
