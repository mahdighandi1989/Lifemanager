# Round 32 fixer «corr32» — F8 corrections after the pilot (apply / recompute / take-back / closed-question quality)

## ▶ RESUME
- **Base:** 9afe1d36 (work branch claude/life-program-flow-diagram-q37jvr). Worktree branch of this fixer; not pushed, not on main.
- **State:** steps 1–2 done — fixtures packed; take-back family fixed (A32-5, B32·D14, B26·D31 oB1, B32·D22) with `tests/test_tour1_r32_corr.js`
  (base 8 red ⇒ new 0). B32·D18 ⇒ ruling request (below). Next: recompute/stale ids (R32-D-14, A32-18, A32-8, C32-12 …), then the gate + replay diff.
- **Base build for red-first:** `git archive 9afe1d36 apps/learning-architecture frontend/public/assets/lla | tar -x -C <S>/basetree` + `build.py` there; run tests with `LLA_FILE=<that dist>`.
- **If resumed:** `python apps/learning-architecture/build.py`; compare `git log` with the «Commits» table below; continue at the first id not marked.

## Commits
| Commit | What |
|---|---|
| 8349c358 | `tests/r32_pack.js`, fixtures `r32_tour/` (A s01 s03 s05 s07 s08 s09 tA1 pA2 · B s14 oB1 nB3 · C s23 pwC1 aC3 · D tD1 oD1 dp2 tD3), replay `LLA_FX_DIR` |
| f3f120a4 | take-back: A32-5 (arith keeps her line), B32·D14 + B26·D31 (verdict / «حل شد» from the result record + model rests), B32·D22 (record chain) |
