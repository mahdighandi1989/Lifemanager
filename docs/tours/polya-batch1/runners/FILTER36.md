# FILTER36 — independent classification of the merge36 merged-tree diff

Follow the method and report layout of `reports/fix35/merge35_filter.md` (read it first; it follows `reports/fix34/merge34_filter.md`).

## Inputs (S = `/tmp/claude-0/s/967059300564/scratchpad`)
- Base: 682d62c7 (md5 c7e2fb5f…), dumped in `S/m36/BASEtoday`; previous day's base dump `S/m35/NEW112` (date drift in `S/m36/drift.md`, 13 turns).
- Merged code: merge36 c49b580a (tip 3eadec08, bundle `lla.66242b3870.js`), dumped in `S/m36/NEW112`, page `S/m36/h5.html`.
- Diff: `S/m36/diff.md` (855 changed turns of 8,281 in 18 runs, NONREPRO excluded), `diff_all.md` (969), `diff_runs.md`, `diff.json`.
- Closed questions to her: `S/m36/q.json`, 256 → 257 (A_s01 −1, C_aC3 −1 net, A_s03 +1, C_s22 +2 — verify each by the two need maps).
- merge36 card: `reports/fix36/merge36.md`; rulings `reports/fix36/rulings36.md`.
- Fixer hand-backs: `reports/fix36/{bind36,date36,take36}_handback.md`. Tips: bind36 ac891417, date36 3ffe19ce, take36 1fc9d49e.
- merge36's own changes: flags `M36_SHOWN`, `M36_R3`, `M36_RETRY`, `M36_PSTMT` (toggle them via `LLA_Q31=` to isolate the merge's part).

## Task
Classify **every** changed turn into exactly one class: DATE drift / ENVIRONMENT / EXPLAINED (an intended fix of a named fixer or ruling item) /
INTERACTION (benign or defective) / UNEXPLAINED. Judge each by the two need maps (roadmap §9): what the page part must deliver, and what the
person needs at that moment. Fewer questions is NOT good by itself; a dropped needed question is a defect; an added one must be needed.
Watch specially: the C35-10 re-send path where the stale engine proposes «۱۰۰ ⇒ ۱۸۰» (is a wrong value shown to her? whose defect?).
Attribute with per-fixer r31 whole-tour dumps (`tests/tour1_r31_fullreplay.js --jobs 3`): each fixer's tip, and the merged tree with the M36_* flags off.
Builds from `git archive <commit>` + `build.py` in your own dirs under `S/f36/` (the base build must include docs/supervisor/ownership.json); check md5 against the fixers' pages.
**Bar: 0 UNEXPLAINED and 0 defective INTERACTION.** For anything failing, give run, turn, source fixer, and the needed fix.

## Rules
Read-only on the repo and every worktree. Write only under `S/f36/`; report `S/f36/merge36_filter.md`; resume note `S/f36/RESUME.md` after each dump.
At most 3 dumps at once, detached. Disk ~4.6 GB free (floor 3 GB): delete each build's dist once its dump is done, only your own files.
Never pkill by name; kill only your own PIDs.
## Hand back
Verdict line, per-class counts, every defect.
