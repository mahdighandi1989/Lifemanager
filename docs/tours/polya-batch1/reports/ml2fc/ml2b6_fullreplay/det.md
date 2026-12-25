# Full replay, flags off — base 9d303629 vs ml2-b6: the 16 changed turns are the page's own non-determinism

`ml2b6_tools/fullreplay.sh` (all 112 r31 runs, 8 281 turns, NONREPRO excluded; base built in a 9d303629 worktree with
docs/supervisor/ownership.json): 0 changed in 109 runs; 16 changed turns in 3 runs — B_s19 (9: forecast records of one turn ordered by
their clock ids, as in ml2-b5's det.md), C_pC2 (2: two sample cards of the same time swapped), D_tD2 (5: two deadline rows of the same time
swapped).

Check: the three runs dumped again, base twice (B1, B2) and ml2-b6 twice (N1, N2), each alone (`--only C_pC2,D_tD2,B_s19 --jobs 3`):
| pair | changed |
|---|---|
| base B1 vs base B2 | 16 (B_s19 9, C_pC2 2, D_tD2 5) — the base against itself |
| ml2-b6 N1 vs N2 | 5 (D_tD2) |
| base B2 vs ml2-b6 N1 | **0** |
| base B1 vs ml2-b6 N1 | 16 (the same turns as B1 vs B2) |

⇒ every changed turn is an order flip the base build makes against itself; base and ml2-b6 give identical dumps (B2 vs N1). With the
flags off the page is unchanged.
