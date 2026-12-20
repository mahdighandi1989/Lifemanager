# Rulings on the §10.2 audit of the round-31 branches (coordinator, 2026-12-20)

Source: `docs/tours/polya-batch1/reports/fix31/audit_s10_2.md`. The coordinator decided these items itself, under the owner's standing directive. Basis: roadmap §10.2 (the model judges meaning, the page verifies; a word pattern may only propose or ask, never store) and «OWNER DECISIONS 2026-12-20» in STATE.

## Shared rulings (accepted as proposed)
- **R1 — veto-only pattern:** allowed *temporarily* when it only narrows a page-only pattern→store path. It must be removed when that path is replaced by a model report. It is quarantined if it overrides a model report.
- **R2 — display claim from a pattern:** the page displays only records and model reports, never a claim derived from a pattern.
- **R3 — her reply to the page's own closed question:** allowed, because asking is what §10.2 permits, but only when all of these hold:
  - the reply is routed by `A.ARB`, or it is the very next message;
  - only yes/no, which-one, or her verbatim words are stored;
  - the stored line echoes her words.

## The eight items
| Item | Ruling |
|---|---|
| T2 stage `notAns209` veto in `coachPhase0`/`turnSig` | KEEP (R1, temporary); remove together with `solvedSaid → ph="b"` (SO-1) |
| T7 stage `wholeRes` `ansUnk(unq209)`, `CLOSE25` needs a digit | KEEP (R1, temporary) |
| T9 stage `planIdea` keeps «… خوبه؟» at «طرح» | KEEP (R1, temporary) |
| F5 forecast `cz31` «… پس شد/نشد» to the page's own settle question | KEEP (R3) |
| F8 forecast `conf31`/`subjOnly31` (+ a76ab7ed) | KEEP (R1, temporary) |
| F13 forecast `bookPred` refuses a text ending in «؟» | KEEP (a question mark is a fact, not word meaning) |
| D9 dates `dayless31` | QUARANTINE; use `coach_state.plan {when:"next-session"}` and ask «کدام روز؟» only for plans the model reports |
| D13 dates `newObj29` filter | KEEP (R1, temporary) |

The split parts follow R2/R3: T13's phrase branch is dropped (R2); F2(b) and D5 are kept (R3).

## Merge plan (Step 2), as in the audit's «What to merge»
- **Order:** propagate (all), loop, dates, forecast, stage, surface.
- **Quarantine:** in code by flag or by an unused path, recorded in `docs/overhaul/REMOVAL_CANDIDATES.md`. Never delete.
- **Defects reopened by quarantine:** they stay on the list (see the audit) and are redone later through model reports, family by family.
- **`main`:** NOT merged after Step 2. The owner's checkpoint rule (b) requires a full live tour before any behavioural merge to main. The first full live tour comes at the end of the F8 pilot and covers both.
