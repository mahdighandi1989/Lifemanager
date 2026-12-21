# Round 32 fixer «ask32» — answer routing across the page's own open asks

## ▶ RESUME
- **Base:** 9afe1d36 (work branch claude/life-program-flow-diagram-q37jvr). Own worktree branch; not pushed, not on main.
- **State:** fixes committed for B32·D11, A32-10, R32-D-11/12, B32·D23, B32·D25, R32-D-13 (each checked by a page replay of its fixture; scratch driver `scratchpad/ask32/rp.js`). Next: C32-3 (a44 sysFit hypo veto vs model fit:false), C32-2, C31-22, B32·D4; then permanent replay tests `tests/test_tour1_r32_ask.js`, oracle/r17/f8 checks, whole-tour replay diff (BASE page = `scratchpad/ask32/base/…/dist`), question count, docs.
- **If resumed:** `python apps/learning-architecture/build.py`; compare `git log` with the «Commits» list below; the first id without a FIXED test is the next step.

## Commits
| Commit | What |
|---|---|
| 568ec23f | fixtures packed (r32_pack.js) |
| 031cc621 | B32·D11 copy-ask: «عوض کن» + her own value ≠ yes to the page proposal; model retract verified then applied; pinned not reverted |
| dfca9388 | A32-10 corr ask parks; numbers inside a sum don't name it; R32-D-11 model «ans» retract stores refutation w/o asking; R32-D-12 📜 answer line |
| c1363e80 | B32·D23/D25 one date reply ⇒ at most one ask (a41 dateAnswer) |
| dd6edbba | R32-D-13 rejudge confirm ask in her word via A.ARB |
