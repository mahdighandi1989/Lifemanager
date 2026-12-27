# FILTER37: independent classification of the merge37 merged-tree diff

**Status: DRAFT.** Inputs are filled in at merge37.

Follow the method and report layout of `reports/fix36/merge36_filter.md`. Read it first, together with FILTER36.md.

## Inputs (S = `/tmp/claude-0/s/967059300564/scratchpad`)
- **Base:** ceb2d851 (round-36 page), dumped in `S/m37/BASEtoday`.
- **Merged code:** merge37 <commit> (bundle <…>), dumped in `S/m37/NEW112`.
- **Diff:** `S/m37/diff.md` with NONREPRO excluded, plus `diff_all.md`, `diff_runs.md` and `diff.json`.
- **Closed questions to her:** `S/m37/q.json`.
- **Rebuilders' hand-backs and rulings:** `reports/rebuild37/`. Tips:
  - engine37 <tip>;
  - date37 9d39e1cc + date37b <tip>;
  - dossier37b 0eb5653c + dossier37c <tip>.
- **merge37's own changes:** any `M37_*` flags.

## Task
Classify **every** changed turn into exactly one class:
- DATE drift;
- ENVIRONMENT;
- EXPLAINED (an intended change by a named rebuilder or ruling item);
- INTERACTION (benign or defective);
- UNEXPLAINED.

Judge each turn by the two need maps (roadmap §9). Fewer questions is NOT good by itself, a dropped needed question is a defect, and an added question must be needed.

To attribute, use a per-rebuilder r31 whole-tour dump at each tip, plus the merged tree with each `RB37_*_OLD` flag on in turn. This isolates the interactions between modules: E37 × D37 × DS37 on the same turn.

**Bar: 0 UNEXPLAINED and 0 defective INTERACTION.** For anything that fails, give the run, the turn, the source rebuilder and the needed fix.

## Rules
- Read-only on the repo and every worktree. Write only under `S/f37/`.
- Report in `S/f37/merge37_filter.md`. Write the resume note `S/f37/RESUME.md` after each dump.
- At most 3 dumps at once, detached.
- Disk floor is 3 GB: delete each build's dist once its dump is done, only your own files.
- Never pkill by name; kill only your own PIDs.

## Hand back
Give the verdict line, the per-class counts and every defect.
