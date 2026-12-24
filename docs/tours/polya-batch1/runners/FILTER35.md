# FILTER35 — independent classification of the merge35 merged-tree diff

Do this the same way as `reports/fix34/merge34_filter.md`: read it first and follow its method and its report layout.

## Inputs
S = `/tmp/claude-0/s/967059300564/scratchpad`.
- Base: a94f8a8b, dumped in `S/m35/BASEtoday`.
- Merged code: merge35 0550c4c6 (bundle `lla.d85279f360.js`), dumped in `S/m35/NEW112`, page `S/m35/new2.html`.
- Diff:
  - `S/m35/diff.md`: 1,108 changed turns in 39 runs, NONREPRO excluded.
  - `S/m35/diff_all.md`.
  - `S/m35/diff_runs.md`.
- Drift check: `S/m35/drift.md` and `S/m35/drift_all.md`.
- Closed questions to her:
  - files: `S/m35/qcount.js`, `S/m35/q.json`;
  - totals: 259 → 256.
- merge35 card: `reports/fix35/merge35.md`.
- Fixer hand-backs: `reports/fix35/{stale35,take35,bind35}_handback.md`.
- Fixer tips:
  - stale35 0dbc9c58;
  - take35 bc49497b;
  - bind35 4494cc5f.

## Task
Classify **every** changed turn into exactly one class:
- **DATE drift**;
- **ENVIRONMENT**, e.g. the page-path print in A_tA1 63, C_tC1 85 and C_tC1t 85;
- **EXPLAINED**, meaning an intended fix of a named fixer item;
- **INTERACTION**, either benign or defective;
- **UNEXPLAINED**.

Judge each change by the two need maps (roadmap §9): what the page part must deliver, and what the person needs at that moment. Fewer questions is NOT good by itself. A dropped needed question is a defect.

To attribute changes, make the per-fixer r31 whole-tour dumps yourself with `tests/tour1_r31_fullreplay.js --jobs 3`:
- each fixer's tip;
- the merged tree with `LLA_Q31=M35_TBASK` toggled, to isolate the merge fix.

Builds come from `git archive <commit>` + `build.py` in your own directories under `S/f35/`. Check each md5 against the fixers' pages.

**Bar: 0 UNEXPLAINED and 0 defective INTERACTION.** For anything that fails the bar, give the exact run, turn, the fixer it comes from, and the needed fix.

## Rules
- Read-only on the repo and on every worktree.
- Write only under `S/f35/`.
- At the end, write the report to `S/f35/merge35_filter.md`.
- Run at most 3 dumps at once, detached.
- Disk is about 7.8 GB free. Delete each build's dist as soon as its dump is done, and only your own files.
- Never pkill by name.
- Keep a resume note `S/f35/RESUME.md` up to date after each dump.

## Hand back
The verdict line, the per-class counts, and every defect.
