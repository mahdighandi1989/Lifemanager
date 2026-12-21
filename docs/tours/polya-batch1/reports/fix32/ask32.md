# Round 32 fixer «ask32» — answer routing across the page's own open asks

## ▶ RESUME
- **Base:** 9afe1d36 (work branch claude/life-program-flow-diagram-q37jvr). Own worktree branch; not pushed, not on main.
- **State:** all fixes + `tests/test_tour1_r32_ask.js` committed (head b55ee8e2). Running (scratch, not needed to resume — re-run if lost): whole-tour NEW dump `scratchpad/ask32/NEW` (page frozen at `scratchpad/ask32/newpage/`), BASE = `scratchpad/f8/DUMP_MERGED` (pilot dump; src identical to 9afe1d36); regression tests `scratchpad/ask32/reg.sh` ⇒ `reg_summary.txt`. Next: diff + classify, question count, docs (WORKLOG/PROGRESS/HANDBOOK/AUDIT_LOG/experience), commit the rebuilt bundle (`frontend/public/assets/lla/`, `frontend/src/lib/llaBundle.js`), hand-back.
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
