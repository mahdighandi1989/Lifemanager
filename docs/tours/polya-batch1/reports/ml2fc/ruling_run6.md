# Ruling on ML2FC run 6 (coordinator, 2026-12-27)

## The run
- **Runner:** ml2fc-run6 8b85b046.
- **Page:** ml2-b10 1f3b015d, 36 flags.
- **Labels:** sealed at ml2fc-label6 771c3dfe.

## Result
- **Score:** 10/12 PASS, deep 5/7.
- **Page questions:** 11 asked, against a cap of 13; 9/9 required were asked, and 1 was asked on a forbidden turn.
- **Calibration:** 31 right, 1 open, 0 wrong.
- **Tokens:** 129 calls, 844,009 real tokens.
- **Trend:**

| run | PASS (of 12) | deep PASS (of 7) |
|---|---|---|
| 1 | 3 | 0 |
| 2 | 4 | 0 |
| 3 | 7 | 2 |
| 4 | 9 | 5 |
| 5 | 11 | 6 |
| 6 | 10 | 5 |

## Loop guard (ruling_run5): TRIGGERED
Run 6 had to reach 12/12 and 7/7 with zero defects, and it fell below run 5.

**The FC line STOPS here and the owner is told.**
- The FC switch stays OFF and nothing from ML2 is merged.
- No ML2B11 is started without the owner's word.
- All branches stay pushed (ml2-b10, ml2fc-run6, ml2fc-label6) for a later restart.

## Defects
1. **tD2 t11: a parked card is asked again on a forbidden turn.** FCMISS misses an item whose span differs only by a trailing period, and nothing removes a duplicate ask on the same forecast id. The new b10 flags did not cause it.
2. **s31 t14: a which-card answered «اون یکی هم» closes on the option she excluded.** a1 ends unjudged. The same bound answer appears in 3 of 3 runs; earlier runs booked it as a replay gap.

Both root causes are written down in run6.md for whoever resumes the line.

## Why stop rather than fix again
Both defects are new shapes, not regressions of run 5's fixes: run 5's s31 t12 is now fixed. This is the pattern the guard was written for: each run fixes the last defects and surfaces new ones, at about 0.8M tokens per run. The owner's standing priority is the tour. The FC line is not part of the round-37 path, and the owner ruled «no move of any family to ML2».
