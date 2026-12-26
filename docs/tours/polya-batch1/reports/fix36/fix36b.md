# fix36b — the FILTER36 defects on merge36 (D1, D2, D3, W1) — card

## ▶ RESUME
- Branch `fix36b` (worktree S/wt_fix36b, S = the session scratchpad), from origin/merge36 3eadec08. Pushed: `fix36b` only.
- Builds: base = S/fix36b/base.html (3eadec08, bundle lla.66242b3870.js = merge36 h5); work builds S/fix36b/h*.html. Probes S/fix36b/probe/, logs S/fix36b/logs/.
- **Step 1 DONE (code 2d28c46c, test 7d976fd3).** Code for D1/D2/D3/W1 in src (a27, a45, a41), flags `FX36_RETRY`, `FX36_LEDGER`, `FX36_REVB`, `FX36_PDONE` (unset = fix ON). Test `tests/test_tour1_r36_fix36b.js`.
- Final build = S/fix36b/final.html (md5 8c638b97…, bundle lla.3d7ac27037.js; src = 2d28c46c).
- `test_tour1_r36_fix36b.js`: base (3eadec08 build) **13/21 red** (every D1/D2/D3/W1 id check; the passing 8 are look-alikes and flag sides); final **NO ERRORS (21 checks)** (logs S/fix36b/logs/t_base.log, S/fix36b/pb/test_tour1_r36_fix36b.log).
- **Step 2 RUNNING (since 12-25 23:23 UTC):** pass-B page-test set (65 + new test, 2 lanes, `S/fix36b/lanes.sh`, logs + status in S/fix36b/pb/) and the r31 whole-tour dump `--jobs 3` into S/fix36b/NEW112 (log S/fix36b/NEW112.log).
- **Next:** when both finish: status table; diff S/m36/NEW112 ⇒ S/fix36b/NEW112, attribute every changed turn; q count (S/m36/qcount.js method); docs gate; docs.

## Flags and default
Flag unset = the fix is ON (house style: the flag restores the old path). This branch is the round-36 build that gets merged, so the fixes must ship on; each flag is the one-switch way back to the merge36 path.
