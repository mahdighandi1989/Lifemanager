# Round 33 fixer «stale33» — staleness engine at its root (FIX33)

## ▶ RESUME
- **Base:** 7d3d9e05 (work branch). Worktree `/tmp/claude-0/s/967059300564/scratchpad/wt_stale33`, local branch `fix33-stale33` (not pushed).
- **State:** step 1 — C33-15 (S1) reproduced on the base by replay of `fixtures/r33_tour/C_pwC1.json` (packed with the new `tests/r33_pack.js`) up to step 92.
  Three page-deciding paths found: (a) a45 retract→prior-step rewrite chooses the step by digits + one shared word (`inStep`) and substitutes 12⇒9 as «her» fix;
  (b) the datum's unit is read from the cut core pair «۱۲ متر» instead of her source sentence «۱۲ متر مکعب» (so «۴۰ + ۱۲ = ۵۲ متر» passes the unit check);
  (c) the chat path without a live problem (`liveSessStale`, no `ord31`) has no writing order, so a number written 40 messages before the datum binds by digits.
- **Next step:** implement (a)(b)(c) behind `APP.Q31` flags, build, red/green test `tests/test_tour1_r33_stale.js`.
- Scratch: `/tmp/claude-0/s/967059300564/scratchpad/stale33/` (probe.js, dumps).
