# Round 32 fixer «ask32» — answer routing across the page's own open asks

## ▶ RESUME
- **Base:** 9afe1d36 (work branch claude/life-program-flow-diagram-q37jvr). Own worktree branch; not pushed, not on main.
- **State: DONE (2026-12-22, resumed after the owner's stop).** Head = the commit with this card. All tests green on the final code; whole-tour replay done and classified; docs written (WORKLOG 194, PROGRESS 191, HANDBOOK §12 row 129, AUDIT_LOG — numbers placeholder for the coordinator's renumbering); docs gate 14 passed. Next = coordinator: merge with corr32/dates32 (possible conflict in a41 `dateAnswer`), then checkpoint (a) live tour.
- **Numbers.** bind_oracle 373/373 ⇒ 373/373. `test_tour1_r32_ask.js` 14/14 (base: every id replay red). Regression set green: r17_coach, f8_pilot (two-sided ASK32_REJ), r31_answer 8/8 (two-sided ASK32_HYPO), forecast 14/14, dates 33/33, stage, prior, loop_1–5, forecast_replay. Whole-tour replay vs `scratchpad/f8/DUMP_MERGED`: 226 changed turns in 12 runs — intended 8 (A_s01 📜 answer line, C_aC3 C31-22 wording, C_oC1 copy-ask echo, C_tC1/C_tC1t C32-3, D_s31 R32-D-11/12, D_tD2 R32-D-13, D_s35 API list), environment 5 (A_s05, A_tA1, B_s19, C_pC2, D_tD2 eval order/random ids/page URL), unexplained 0. A_s01 «پنجشنبه.» same as BASE. Questions to her 301 ⇒ 300.
- **Found on resume:** the stricter corr naming lost A_s01 p62 «ببخشید، درآمد همون ۶۰ بود» (a correct «no»); fixed in 4024411d (number + word of the same thing, outside a sum) and verified by re-dump.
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
| 4024411d | corr ask named by its number with a word of the same thing outside a sum (A_s01 p62) |
| (final) | docs numbers, resume card |
