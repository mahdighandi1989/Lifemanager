# Round 33 fixer «stale33» — staleness engine at its root (FIX33)

## ▶ RESUME
- **Base:** 7d3d9e05 (work branch). Worktree `/tmp/claude-0/s/967059300564/scratchpad/wt_stale33`, local branch `fix33-stale33` (not pushed).
- **State:** step 2 DONE — C33-15 fixed (commit after a350afe3): a45 `home33` (Q31.S33_RX), a38 `pairs25` source unit (Q31.S33_UNIT), a38 `liveSessStale` writing order always (Q31.S33_ORD); `tests/test_tour1_r33_stale.js` red on base (2 checks) ⇒ green (5 replays, two-sided flags).
- **Earlier:** step 1 — C33-15 (S1) reproduced on the base by replay of `fixtures/r33_tour/C_pwC1.json` (packed with the new `tests/r33_pack.js`) up to step 92.
  Three page-deciding paths found: (a) a45 retract→prior-step rewrite chooses the step by digits + one shared word (`inStep`) and substitutes 12⇒9 as «her» fix;
  (b) the datum's unit is read from the cut core pair «۱۲ متر» instead of her source sentence «۱۲ متر مکعب» (so «۴۰ + ۱۲ = ۵۲ متر» passes the unit check);
  (c) the chat path without a live problem (`liveSessStale`, no `ord31`) has no writing order, so a number written 40 messages before the datum binds by digits.
- **Step 3 (code committed, tests running):** a38 `props29` `hist33` — every value a datum had in its correction log maps, inside its own time window, to the CURRENT value (A33-16; Q31.S33_CUR);
  a38 `staleCore25` implicit one-op relations (tiers ج/د) only when she wrote the connective in the same sentence (anch29) — otherwise no mark, no question (Q31.S33_IMPL);
  a38 `staleMark1` a take-back withdraws only the prior-step marks of THAT correction chain (R33-D-15; Q31.S33_BACK). Test batch `stale33/g1/RESULTS`; base dump `stale33/BASE` (restarted with `--only` the missing runs, list in `stale33/base_rem.txt`).
- **Step 3b (code committed, NOT yet built/tested — the batch g1 runs on the a3b8e142 build; do not rebuild while it runs):** a45 `applyFix` stores `x.der33` when her rewrite resolves a stale mark, and the a45 retract path marks a step stale through it on the next correction of that datum (C32-17; Q31.S33_DER). Test file: two-sided checks now use all S33_* flags together.
- **Then:** step 4 — quarantine the implicit one-op relations (tiers ج/د, «can be computed from») behind Q31.S33_IMPL; then A33-16 (current inputs), the other ids; fixtures for A s04 s02 s08 s03 pA2 s07 oA1 · C s23 · D tD3 pwD1 tD1 s36 oD1 are packed (uncommitted until used).
- Base build for red-first: `/tmp/claude-0/s/967059300564/scratchpad/stale33/basetree` (git archive 7d3d9e05 + build.py); `LLA_FILE=<it>/apps/learning-architecture/dist/learning-architecture.html`.
- Scratch: `/tmp/claude-0/s/967059300564/scratchpad/stale33/` (probe.js, dumps).
