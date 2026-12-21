# Round 32 fixer «corr32» — F8 corrections after the pilot (apply / recompute / take-back / closed-question quality)

## ▶ RESUME
- **Base:** 9afe1d36 (work branch claude/life-program-flow-diagram-q37jvr). Worktree branch of this fixer; not pushed, not on main.
- **State:** step 1 done — round-32 scenarios packed (`tests/r32_pack.js` ⇒ `tests/fixtures/r32_tour/<G>_<sid>.json` + `.ref.json.gz`, 18 runs);
  `tour1_r31_fullreplay.js` reads `LLA_FX_DIR` (default unchanged). Next: S1 A32-5 / B32·D14 (take-back of a checked answer).
- **If resumed:** `python apps/learning-architecture/build.py`; compare `git log` with the «Commits» table below; continue at the first id not marked.

## Commits
| Commit | What |
|---|---|
