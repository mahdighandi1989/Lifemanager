# ml2-b8 full replay — determinism check of the changed runs

The full replay (`ml2b8_tools/fullreplay.sh`, flags off, 112 runs / 8 281 turns, NONREPRO excluded) found 16 changed turns in three runs:
B_s19 (9), C_s23 (4), D_s31 (3). Every one is an order flip of records written at the same moment (the reminder list `rem` / `REM`, the 🎯
due list and the practice timeline order) — no value, verdict, question or text of hers differs.

`ml2b8_tools/det.sh B_s19,C_s23,D_s31` dumped those runs again alone: the base build twice (B1, B2) and the ml2-b8 build twice (N1, N2),
then the six pair diffs (`det_summary.txt`):

| pair | changed turns |
|---|---|
| B1 vs B2 (base vs base) | 13 (B_s19 9, C_s23 4) |
| N1 vs N2 (ml2-b8 vs ml2-b8) | 12 (B_s19 9, D_s31 3) |
| **B1 vs N1** | **0** |
| B2 vs N2 | 7 (C_s23 4, D_s31 3) |
| B2 vs N1 | 13 |
| B1 vs N2 | 12 |

The same build differs from itself by the same flips, and one base / ml2-b8 pair differs by none ⇒ the flips are the replay's own
nondeterminism; **with the flags off the page is unchanged.** Base pin: `S/b8/basepin/learning-architecture.html` (sha1 59d55cac…, built at
81225f1c, docs/supervisor/ownership.json in the tree); new pin: `S/b8/pin/learning-architecture.html` (sha1 1ded9597…, the final ml2-b8 build).
