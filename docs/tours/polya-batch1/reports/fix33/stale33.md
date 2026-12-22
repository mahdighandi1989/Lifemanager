# Round 33 fixer «stale33» — staleness engine at its root (FIX33)

## ▶ RESUME
- **Base:** 7d3d9e05 (work branch). Worktree `/tmp/claude-0/s/967059300564/scratchpad/wt_stale33`, local branch `fix33-stale33` (not pushed). Head = `git log -1` there.
- **Code state:** all stale33 src changes are committed (see «Commits» below). The machine restarted twice mid-run; every scratch job was re-launched from scratch files, nothing lost.
- **Running / to re-launch after a stop (machine time only, nothing to redo by hand):**
  1. base whole-tour dump: `stale33/dumpbase.sh <basetree dist html> BASE` (resumes only the missing runs; basetree = `git archive 7d3d9e05` + `build.py` in `/tmp/claude-0/s/967059300564/scratchpad/stale33/basetree`).
  2. probes of the remaining ids: `stale33/multi.js NAME:UPTO …` ⇒ `stale33/multi1.jsonl`.
  3. test batch: `stale33/runset.sh <outdir> <tests…>` (one browser job, timeout 7200 each) — the g1 batch was cut by the restart; re-run the full list (see «Proof»).
- **Next step:** read multi1.jsonl ⇒ decide per id; add replay tests to `tests/test_tour1_r33_stale.js`; then NEW dump (`dumpbase.sh <worktree dist> NEW`), diff vs BASE, question count, docs, hand-back.
- **Never forget:** build with `python apps/learning-architecture/build.py` FROM THE WORKTREE ROOT (a `cd ..` from src/app silently skipped two builds once). No debug hooks left in src (`grep -c DBG33` = 0).
- Base build for red-first: `LLA_FILE=/tmp/claude-0/s/967059300564/scratchpad/stale33/basetree/apps/learning-architecture/dist/learning-architecture.html`.
