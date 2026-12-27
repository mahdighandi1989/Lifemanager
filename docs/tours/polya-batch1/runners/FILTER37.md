# FILTER37: independent classification of the merge37 merged-tree diff

**Status: FINAL for stage 1** (2026-12-27). Stage 1 = merge37 without engine37b. Stage 2 = the engine37b delta only, on the coordinator's message.

Follow the method and report layout of `reports/fix36/merge36_filter.md`. Read it first, together with FILTER36.md.

## Inputs (S = `/tmp/claude-0/s/967059300564/scratchpad`)
- **Base:** ceb2d851 (round-36 page), dumped in `S/m37/BASEtoday`.
- **Merged code:** merge37 73ae11d3, code 0cdc1cc7 (bundle `lla.c2e459333a.js`, page `S/m37/merged.html`), dumped in `S/m37/NEW112`. merge37 card: `reports/rebuild37/merge37.md`. The merge worker's own attribution is `S/m37/final_cls.json`, `attr.py` and `inter.py`: re-derive it, don't trust it.
- **Diff:** `S/m37/diff.md` with NONREPRO excluded, plus `diff_all.md`, `diff_runs.md` and `diff.json`.
- **Closed questions to her:** `S/m37/q.json`.
- **Rebuilders' hand-backs and rulings:** `reports/rebuild37/`. Tips:
  - engine37 c19520f8 (code 5a20d5ed), its dump in `S/rb37e/NEW112`;
  - date37 9d39e1cc + date37b 7606631b (code 7cba836b), its dump in `S/date37b/N5`;
  - dossier37b 0eb5653c + dossier37c 124db448 (code 27bbb4b0, includes date37), its dump in `S/rb37d/NC`.
- **merge37's own changes:** no code beyond conflict resolution (the a27 contract line), plus 3 suite checks the merge rewrote because of INTERACTION. Judge each rewrite: is the new check still a real check of the need, or did it only follow the code?
  - engine37 A36-4 flag-side regex: run the both-flags case (`RB37_ENGINE37_OLD` + `RB37_DOSSIER37_OLD`) to confirm the old label returns;
  - dossier37 look-alike s06;
  - date37 look-alike C31-47.
- **Also check:** the dossier instance A34-8/C35-1 s02 no longer arises after date37b's A33-7 fix. Confirm that the stale ask is really gone, not hidden.
- **The 118 INTERACTION turns:** C_aC3 #99–115, C_oC1 #31–64, C_s23 #165–191 and D_pwD1 #6–45. Check them line by line.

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
