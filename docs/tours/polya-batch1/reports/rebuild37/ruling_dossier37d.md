# Ruling on dossier37d + 37e (2026-12-28)

**Branch:** rb37-dossier37d 755dc828, code e00abd1d.

**Accepted.**

## dossier37d
- F37-1 and the same-root t362 are FIXED.
- W1 is fixed.
- The s06 look-alike and the engine37 A36-4 flag check are now exact.
- r28 bank B181: its check was re-scoped to her record rows, and the row now asserts the whole pair.

## dossier37e
- The bare-unit 📜 head (B181) is FIXED with the F37-1 rule.
- A scan of the 149 r31 pair heads found 0 bare-unit heads.
- 29 automatic look-alike instances are green.

## Numbers
| measure | result |
|---|---|
| dossier suite | 2/87 (the same two old defects); 0/54 look-alikes broken; 0/11 flag sides failing |
| engine37 checks | 29, no errors |
| date37 suite | 7/35 · 0/72 |
| full replay vs ND | 143 changed turns, 0 unexplained, none visible to her (`full37` in the eval dump, plus environment) |
| correction pairs | 364 |
| closed questions | 255 |
| page tests | 70/73 (the same 3 red as on base) |
| docs gate | 14 passed |

## Process note
One docs commit (1693e03e) was pushed with the docs gate red. The next commit fixed it. Before merge, the gate must be green on the merged tree; it is checked again there.

## Next
The merge worker merges 755dc828 onto merge37 5f45f6b5. FILTER37 stage 2b then covers this delta.
