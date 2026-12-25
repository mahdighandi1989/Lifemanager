# fix36b — the FILTER36 defects on merge36 (D1, D2, D3, W1) — card

## ▶ RESUME
- Branch `fix36b` (worktree S/wt_fix36b, S = the session scratchpad), from origin/merge36 3eadec08. Pushed: `fix36b` only.
- Builds: base = S/fix36b/base.html (3eadec08, bundle lla.66242b3870.js = merge36 h5); work builds S/fix36b/h*.html. Probes S/fix36b/probe/, logs S/fix36b/logs/.
- **Step 1 (code + red-first test) — in progress.** Code for D1/D2/D3/W1 in src (a27, a45, a41), flags `FX36_RETRY`, `FX36_LEDGER`, `FX36_REVB`, `FX36_PDONE` (unset = fix ON). Test `tests/test_tour1_r36_fix36b.js`.
- **Next:** red on base / green on head for the new test; then the merge36 pass-B page-test set on the final build; docs gate; r31 whole-tour dump (S/fix36b/NEW112) + diff vs S/m36/NEW112 + q count; docs.

## Flags and default
Flag unset = the fix is ON (house style: the flag restores the old path). This branch is the round-36 build that gets merged, so the fixes must ship on; each flag is the one-switch way back to the merge36 path.
