# Round 32 fixer «ask32» — answer routing across the page's own open asks

## ▶ RESUME
- **Base:** 9afe1d36 (work branch claude/life-program-flow-diagram-q37jvr). Own worktree branch; not pushed, not on main.
- **State (OWNER STOP 2026-12-21):** code, tests, flags (`APP.Q31.ASK32_HYPO`, `ASK32_REJ`, recorded in REMOVAL_CANDIDATES), experience update and rebuilt bundle are committed. Green on this code: `test_tour1_r32_ask.js` (on the page before 032d7237/59cd10c4; re-run), bind_oracle 373/373, r17_coach, f8_pilot (updated two-sided), r31_answer C31-11 (two-sided), r31_forecast 14/14, r31_dates 33/33, r31_stage, r31_prior, r31_loop_1…5, r31_forecast_replay. Fixed (replay-verified): B32·D11, A32-10, R32-D-11, R32-D-12, B32·D23, B32·D25, R32-D-13 (confirm ask in her word — still 1 question; full removal needs a model report: fcast_verdict was not offered for another conversation's 🎯), C32-3, C31-22, B32·D4. **NOT fixed — RULING NEEDED: C32-2** («ثابت کردم» counts as a check by round-31 CHECK209; question-selection path is audit T12 KEEP).
- **LOST (scratch, must be re-run):** the whole-tour NEW dump (was ~64/112 on an older page) and its diff vs the pilot dump; question count before→after not measured yet. Partial diff (46 runs, older page) showed only A_s01 (a lone «پنجشنبه.» no longer answered the 🎯 due «کدام یکی؟» — fixed in 59cd10c4, unverified), A_s05 / C_pC2 order-only (environment).
- **Next step (exact):**
  1. `python apps/learning-architecture/build.py`
  2. `cd apps/learning-architecture && LLA_BROWSER_TIMEOUT=3600 node tests/test_tour1_r32_ask.js` (expect 14/14; C32-2 check removed)
  3. `S=/tmp/claude-0/s/967059300564/scratchpad/ask32; LLA_BROWSER_TIMEOUT=3600 node tests/tour1_r31_fullreplay.js dump --out $S/NEW --jobs 2` (BASE = `scratchpad/f8/DUMP_MERGED`, src identical to 9afe1d36; if the scratchpad is gone, dump BASE from 9afe1d36 with `LLA_FILE=` its built page)
  4. `node tests/tour1_r31_fullreplay.js diff <BASE> $S/NEW --exclude tests/fixtures/r31_tour/NONREPRO.json --report $S/diff.md`; classify every changed run (intended / side effect / unexplained); count page questions with `python3 $S/count_q.py <BASE> $S/NEW` (copy of the script: distinct sys lines with «؟» per run).
  5. Docs: WORKLOG entry (194), PROGRESS row, HANDBOOK §12 row (129), AUDIT_LOG line; docs gate; hand-back.
- **If resumed:** `python apps/learning-architecture/build.py`; compare `git log` with the «Commits» list below; the first id without a FIXED test is the next step.

## Commits
| Commit | What |
|---|---|
| 568ec23f | fixtures packed (r32_pack.js) |
| 031cc621 | B32·D11 copy-ask: «عوض کن» + her own value ≠ yes to the page proposal; model retract verified then applied; pinned not reverted |
| dfca9388 | A32-10 corr ask parks; numbers inside a sum don't name it; R32-D-11 model «ans» retract stores refutation w/o asking; R32-D-12 📜 answer line |
| c1363e80 | B32·D23/D25 one date reply ⇒ at most one ask (a41 dateAnswer) |
| dd6edbba | R32-D-13 rejudge confirm ask in her word via A.ARB |
| 1444d9a3 | `test_tour1_r32_ask.js` (15 checks: 11 ids + look-alikes) |
| b55ee8e2 | revert of the C32-2 change (audited T12 KEEP path) ⇒ ruling request |
| 032d7237 | flags ASK32_HYPO / ASK32_REJ + two-sided tests; fixN only for phrase fixes |
| 59cd10c4 | lone weekday sentence still answers «کدام یکی؟» |
| (stop) | REMOVAL_CANDIDATES, experience update, bundle, this card |
