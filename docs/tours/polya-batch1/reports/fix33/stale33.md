# Round 33 fixer «stale33» — staleness engine at its root (FIX33)

## ▶ RESUME
- **Base:** 7d3d9e05 (work branch). Worktree `/tmp/claude-0/s/967059300564/scratchpad/wt_stale33`, local branch `fix33-stale33` (not pushed). Head = `git log -1` there.
- **Code state:** all stale33 src changes are committed (see «Commits» below). The machine restarted twice mid-run; every scratch job was re-launched from scratch files, nothing lost.
- **Running / to re-launch after a stop (machine time only, nothing to redo by hand):**
  1. base whole-tour dump: `stale33/dumpbase.sh <basetree dist html> BASE` (resumes only the missing runs; basetree = `git archive 7d3d9e05` + `build.py` in `/tmp/claude-0/s/967059300564/scratchpad/stale33/basetree`).
  2. probes of the remaining ids: `stale33/multi.js NAME:UPTO …` ⇒ `stale33/multi1.jsonl`.
  3. test batch: `stale33/runset.sh <outdir> <tests…>` (one browser job, timeout 7200 each) — the g1 batch was cut by the restart; re-run the full list (see «Proof»).
- **Code is FINAL at cdd429b1** (S33_IMPL narrowed to tier د after the full batch showed seven bank regressions; earlier claim «final at d87865cf» superseded) (bundle lla.68baf3a242.js; later commits: tests/docs only). Two bank regressions found by the first full batch were fixed (R27 B27·D8: writing order must not cut other data's roots; R33-D-14 key from the datum's own clause); r26 U7 is now two-sided under `Q31.S33_IMPL` (REOPENED-BY-QUARANTINE, named). BASE dump complete (112/112, `stale33/BASE`).
- **Running now:** final test batch `stale33/g6/RESULTS` and NEW dump `stale33/NEW` (`dumpbase.sh <worktree dist> NEW`, resumes missing runs). **Do not run build.py until the NEW dump is complete** (it replaces dist under the running dump).
- **Next step:** when both end — red-first run of `test_tour1_r33_stale.js` with `LLA_FILE=<basetree dist>`; `node tests/tour1_r31_fullreplay.js diff stale33/BASE stale33/NEW --exclude tests/fixtures/r31_tour/NONREPRO.json --report stale33/diff.md`; classify changed runs; count closed questions; then build.py, docs gate, final hand-back.
- **Never forget:** build with `python apps/learning-architecture/build.py` FROM THE WORKTREE ROOT (a `cd ..` from src/app silently skipped two builds once). No debug hooks left in src (`grep -c DBG33` = 0).
- Base build for red-first: `LLA_FILE=/tmp/claude-0/s/967059300564/scratchpad/stale33/basetree/apps/learning-architecture/dist/learning-architecture.html`.

## Family root (what decided meaning, and what replaced it)
The staleness engine decided «this number IS the corrected datum» and «this number WAS computed from it» by equal digits (+ vetoes). Replaced by records checks only, each behind an `APP.Q31.S33_*` opt-back flag (REMOVAL_CANDIDATES):
| Flag | Where | Old deciding path (now off) | New rule |
|---|---|---|---|
| S33_RX | a45 retract ⇒ prior step | step picked by «all digits + one shared word», rewritten as «her» fix | only the datum's home (holds the model's verified quote) is rewritten; others only marked by the engine |
| S33_UNIT | a38 `pairs25` | unit read from the cut core pair («۱۲ متر») | unit read in her source sentence at the pair's own position («۱۲ متر مکعب») |
| S33_ORD | a38 `liveSessStale`, `ord27Of`, `livePriorStale` | chat path without a live problem had no writing order; no key ⇒ no order | writing order always; key from the datum's own clause (counter words take the counted noun); inside the source message, a number before the datum's clause is not the datum; order cuts only the corrected datum's roots |
| S33_IMPL | a38 `staleCore25` tier (د) | guessed one-op relation between two numbers anywhere in the problem | no mark, no question (tier ج inside her own message stays) |
| S33_CUR | a38 `props29` | one intermediate value per datum | every value in the correction log is the datum inside its own time window ⇒ recompute with current inputs |
| S33_BACK | a38 `staleMark1` | a take-back cleared every prior-step mark | only the marks of its own chain (`c29`) |
| S33_DER | a45 `applyFix` + retract | a step she rewrote from a stale mark lost its link to the datum | `der33` stores the link; the next correction of that datum marks the step (no number) |
Entry point for take33 (unchanged, documented): `APP.liveRetractSessApply(sid, ref, o)` / `APP.retractMsg(sid, ref, newText, opts)` run the whole engine (`staleMark` ⇒ `staleMark1` ⇒ `chain29` + `props29`); a take-back is a correction whose chain entry has `back: true` (`chain29`), and `staleMark1` then withdraws exactly that chain's prior-step marks (S33_BACK). For a stale-mark refresh without a new correction: `APP.liveChain29(sid, D, ctx)` + `APP.liveStaleRecs(pid, sid)`.
