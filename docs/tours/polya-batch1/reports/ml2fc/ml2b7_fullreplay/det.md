# Full replay, flags off — base 436222f4 vs ml2-b7: the 14 changed turns are the page's own non-determinism

`ml2b7_tools/fullreplay.sh` ran all 112 r31 runs (8 281 turns, NONREPRO excluded). The base was built in a 436222f4 worktree with
docs/supervisor/ownership.json; ml2-b7 is the final build, pinned as `S/b7/pin/learning-architecture.html`.
- 0 changed in 108 runs.
- 14 changed turns in 4 runs:
  - A_pwA1 (5: two «📜» history rows of the same time swapped)
  - C_pC1 (1: two sample cards swapped)
  - D_s31 (3: the due forecasts of one turn listed in another order)
  - D_tD2 (5: two deadline rows of the same time swapped — the D_tD2 flip that ml2-b6's det.md already found)

Check: the four runs were dumped again, each run alone (`ml2b7_tools/det.sh`, `--only A_pwA1,C_pC1,D_s31,D_tD2 --jobs 2`): the base twice
(B1, B2) and ml2-b7 twice (N1, N2).

| pair | changed |
|---|---|
| base B1 vs base B2 | 6 (C_pC1 1, D_tD2 5) — the base against itself |
| ml2-b7 N1 vs N2 | 5 (D_tD2) — ml2-b7 against itself |
| base B1 vs ml2-b7 N1 | 5 (D_tD2) |
| base B2 vs ml2-b7 N2 | 6 (C_pC1 1, D_tD2 5) |
| base B2 vs ml2-b7 N1 | 1 (C_pC1) |
| base B1 vs ml2-b7 N2 | **0** |

⇒ Every changed turn is an order flip that the page makes against itself. A_pwA1 and D_s31 came out identical in all four re-dumps, and one
base / ml2-b7 pair is identical on all four runs (B1 vs N2). With the flags off the page is unchanged.
