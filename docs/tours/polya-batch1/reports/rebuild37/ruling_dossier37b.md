# Ruling on the dossier37b hand-back (2026-12-27)

**Hand-back:** rb37-dossier37b 0eb5653c (code ef8f56b2).

**Accepted.** The work is rulings 1–3; it closes the oA1 p16 regression.

| measure | result |
|---|---|
| new instances | 10/11 ⇒ 0/11 |
| full suite | 2/50 defective; 0/50 look-alikes broken; 0/9 flag sides failing |
| full r31 replay | 4,346 changed turns, 0 unexplained |
| closed questions to her | 257 ⇒ 257 |
| page tests | 70/74; the 4 red fail identically on base |

## The two defects still open

- **oA1 meeting:** the recorded model replies don't carry the new fields. Live round 37 decides it.
- **A34-15 s08:** stays at session level (ruling 4).

## The four date37 ids

These go to the follow-up **dossier37c**:

- A34-8, C35-1: use `APP.PR.dueOf37`.
- R36-D-43: a27 `due35.slice(-10)` ⇒ keep every confirmed or open plan via `DS37.planList`.
- C34-16 is already covered by dossier37 (open recurring plans are kept).

dossier37c is cut from rb37-dossier37b with rb37-date37 (9d39e1cc, accepted) merged in, so that `dueOf37` exists.
