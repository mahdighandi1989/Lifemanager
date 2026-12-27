# Ruling on the merge37 hand-back (2026-12-27)

**Hand-back:** merge37 73ae11d3 (code 0cdc1cc7, bundle lla.c2e459333a.js).

**Accepted for FILTER37 stage 1.**

| check | result |
|---|---|
| engine37 suite | 28/28 |
| date37 suite | 7/35, 0/72 look-alikes broken |
| dossier37 suite | 2/56, 0/52 look-alikes broken (A34-8 s02 no longer arises) |
| pass-B | 66/66 |
| dossier page tests | no new red |
| docs gate | 14 passed |
| full r31 replay | 3,494 changed turns, 0 unexplained, 118 INTERACTION (clitic value in dossier rows; checked line by line, no defect) |
| closed questions to her | 257 ⇒ 255 |

## Rulings
- **The 3 rewritten suite checks are provisionally accepted.** FILTER37 judges each one independently, and runs the both-flags case for the engine37 A36-4 flag side.
- **FILTER37 runs in two stages.**
  - Stage 1 runs now on this merge.
  - Stage 2 covers only the engine37b delta, once engine37b is accepted and merged on top. The merge worker merges engine37b, then re-runs the suites, pass-B and the full replay against this build's dump.
