# dossier37e — whole-tour r31 diff against the dossier37d run (S/rb37f/ND, build = S/rb37f/d3.html)

base: rb37f/ND
new: rb37f/NE

turns: 8281 · changed turns: 143

| class | changed lines |
|---|---|
| UNEXPLAINED | 0 |
| dossier37e record field full37 / same turn under one normaliser | 2 |
| dossier37e record field full37 in the eval dump of the retract record (probe: S/rb37f/NX = same code without full37 ⇒ 0 changes vs ND) | 164 |
| environment: B_s19 forecast/reminder order varies between replays of one code (R0_1/R0_2 = R3; ND ≠ NX with no code change between them) | 18 |
| environment: NONREPRO turn (C206 list) | 124 |
| environment: one-off order flip — two re-dumps of the same new build (S/rb37f/NE_1, NE_2) equal the base on this run | 10 |
| environment: same items, another order (equal-time ties, random ids) | 2 |
| environment: the build file name in the runner's eval output | 6 |
| environment: two base replays (B112, B2) differ on this turn | 2 |

## Runs and turns per class (before the late re-classing of view/order rows)

- dossier37e record field full37 / same turn under one normaliser: D_s31 (1)
- dossier37e record field full37 in the eval dump of the retract record: A_s03 (5), A_s04 (2), A_s05 (4), A_s07 (1), A_s10 (2), B_bp2 (1), B_s17 (4), B_s18 (4), B_s19 (8), C_s22 (7), C_s23 (7), C_s25 (3), D_s34 (11), D_s36 (10), D_s37 (3), D_s38 (10)
- environment: B_s19 forecast/reminder order varies between replays of one code: B_s19 (9)
- environment: NONREPRO turn: A_s01 (2), A_s07 (1), B_aB2 (9), B_dB2 (23), B_s13 (2), B_s18 (2), C_s22 (2), D_s31 (1), D_s32 (2), D_s35 (1), D_s37 (4)
- environment: one-off order flip — two re-dumps of the same new build: D_s31 (2)
- environment: same items, another order: C_pC3 (1)
- environment: the build file name in the runner's eval output: A_tA1 (1), C_tC1 (1), C_tC1t (1)
- environment: two base replays: D_s31 (1)

## Unexplained lines


## Head scan (every 📜 correction-row head with a pair, S/rb37f/tools/bareheads.js)

```
distinct 📜 retract heads with a pair: 149 · heads with no digit on either side: 34
bare-unit 📜 heads: 0
```

The r31 tour has no bare-unit head; the one instance is r28 bank B181 (red on merge37 and on dossier37d, green here). Correction pairs: 364 ⇒ 364 (pairs.js). Closed questions: 255 ⇒ 255.

Probe for the full37 class: S/rb37f/d4x.html = this build with full37 not stored; its dump S/rb37f/NX of the 7 runs with eval-dump changes equals ND (only NONREPRO + the B_s19 order), and NX ⇒ NE differs only in retract-record lines that gain full37.
