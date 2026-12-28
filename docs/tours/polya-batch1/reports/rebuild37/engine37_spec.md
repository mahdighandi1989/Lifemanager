# REBUILD37 · engine37 — contract of the correction / take-back / stale / proposal engine

Module: `apps/learning-architecture/src/app/a50_engine37.js` (`APP.E37`). Built by `build.py` right after a26 and before a27/a38, so a38's load-time unit
table can take E1; every other decision is called at run time from the old entry points. Flag: `APP.Q31.RB37_ENGINE37_OLD` (set ⇒ every E-rule
returns «not mine», the old path runs unchanged). Listed in `docs/overhaul/REMOVAL_CANDIDATES.md` («engine37»).

§10.2 holds for every rule: meaning comes from the model's report or from provenance the page recorded itself; the page verifies; no rule reads
meaning from her words by regex or digit equality; no rule adds a closed question.

## Inputs (and only these)
| input | from | used by |
|---|---|---|
| `retract {msg, fix, old, key, what, rests}` | model (coach_state) | all rules |
| `coach.corrAsk31` (pending closed ask: `cur` = id of the message that carried the correction, `items[].x` = the model's report, `items[].q {old, fix}`) | page record (F8 pilot) | E2 |
| `coach.tb37[]` (withdrawals E2 made: `cur`, `of`, `items`) | page record (E2) | E2b |
| `coach.retNote` / `refused36` (refused reports with the raw reason) | page record (fix36b) | E3 |
| `D.ctx31` / the model's quote, `p.cl29` (datum's own clause in its source message), `src35` | page record (a38 correction register) | E4 |
| unit table (definitions: 1 min = 60 s) | the unit's definition | E1 |
| `coachEv[].src20.span` (the span each mind event was recorded from) | page record | E7 |

## States of a correction (one owner function each)
| state | owner | she sees |
|---|---|---|
| reported, quote verified, fix in her message ⇒ applied | a27 `retractRun20` → `retractApply` (unchanged) | «✓ اصلاح شد: …» |
| reported, sign ambiguous ⇒ PENDING (closed ask) | a27 `cf31` (unchanged) | «❓ اصلاحِ «a» به «b»؟» |
| pending, then the model reports the take-back of the pending value | **E2 `E37.pendTB`/`pendTBApply`** | «↩ اصلاحِ «b» را پس گرفتی — هنوز ثبت نشده بود (صفحه فقط پرسیده بود …)؛ آن پرسش کنار رفت و «a» همان‌طور که بود ماند. چیزی عوض نشد.» — no record changes, no stale mark, no proposal |
| withdrawn, then the model reports the ask's fix again quoting the withdrawal message | **E2b `E37.unTB`/`unTBApply`** | the ask's own report applied against its own message (= her «بله») ⇒ «✓ اصلاح شد: …» |
| refused (quote from the current message, or quote not found) ⇒ re-send | a27 fix36b `cands36` with **E3 `E37.resendOk`** deciding which refusals are re-sendable | the re-send lands against the refused message, no question |
| applied ⇒ dependants | a38 `staleCore25` with **E4 `E37.rootKeep`** (which occurrence IS the datum), `fragClause` with **E4 `E37.quoteClause`** (the clause the model quoted) and **E1** units | «عددهای حساب‌شده از «a»: … (x ⇒ y)» only for numbers derived from the quoted occurrence, values in one unit |
| applied, the model sent `rests: []` ⇒ chat results | a27 `retractApply` result loop with **E6 `E37.restHit`** | a result «دیگر برقرار نیست» only when its own text holds the old value AND the page found a written relation from it |
| applied with a class key (`ans`, `lesson`) ⇒ mind events of the source message | a27 `aff` with **E7 `E37.keyHit`** | only the event whose recorded span holds the quoted part is withdrawn |

## Decisions (one place each)
- **E1 units:** the second is a unit of the time family (`sec`, factor 1/60 of a minute). Pairs across units are converted to the old value's unit
  before any proposal (existing `pairs25` arithmetic). Replaces: nothing removed; `UNITS`/`UFAC` gain one entry through `E37.unitsInto`/`ufacInto`.
- **E2 pending take-back:** verified when (a) the quote is in the message the ask was recorded from, or is the ask's own quote, (b) `fix` equals the
  ask's old value, (c) `old`, if sent, equals the ask's fix. Effect: ask state `withdrawn`, its journal rows `ans32 {pol: tb37}`, a `tb37` row.
  Replaces, for this shape: `retractCheck` accepting the report as a new correction of her line (A36-4).
- **E2b take-back of the withdrawal:** verified by the `tb37` row of the quoted message and `fix` = the ask's fix. Effect: same as her «بله» (the ask's
  report, against the ask's message, `her31` path).
- **E3 re-send:** a refusal whose raw reason is «quoted from the current message» OR «not found in her earlier messages» is re-sendable; identity of the
  re-send = same fix, a different quote (fix36b `pick36`), checked against the refused message (fix36b `umOf`).
- **E4 the datum's occurrence:** in the datum's source message an equal BARE SMALL COUNT written before the quoted clause is another quantity
  («۷ تا سرور» ≠ «۷ تا لایسنس»); an amount with a magnitude word or a decimal restated before the clause stays the datum («۱ میلیون و ۱۰۰» before
  «از ۹۰۰ هزار تا ۱ میلیون و ۱۰۰»); inside/after the clause and in later messages the existing matching holds
  (current correction: the clause located from the model's quote; another datum: its recorded `cl29`). `fragClause` prefers the clause that
  holds the model's quote when it also holds the old value AND the old rule's first clause does not already hold the quote (r26 A26-34: otherwise a
  copy ask reached her other «۲ لیتر»); copy asks keep the old clause.
- **E6 explicit `rests: []`:** a chat result is set aside only on a verified written relation from the old value inside its own text, or when the
  stale engine run of the same correction reached one of its numbers (`E37.restAfter`, after `liveSessStale`); otherwise the mark is taken back.
- **E13 one proposal per number per turn:** when several corrections land in one message, a number proposed again by a later list (computed with
  every correction of the turn applied) leaves the earlier list; an earlier list left empty goes.
- **E11 value form:** the model's `fix` loses her colloquial copula clitic (ـه، ه، ن، ند، ست، است) after a number, «تا» or a unit/amount word, once, in
  `replyFix`, so every path sees the same value («۱۵ تان» ⇒ «۱۵ تا», «۲۰ هزار تومنه» ⇒ «۲۰ هزار تومن»). The value itself is unchanged. When her
  quoted old value carries the same clitic («دقیقه‌ای ۲ لیتره» ⇒ «۱٫۶ لیتره») the pair is parallel and nothing is normalised (r26 A26-34).
- **E7 class key:** a key with no id binds by the recorded span (`over(span)`, else text containment of the quote); a known non-overlap stays.

## Open in this family (not yet rebuilt — see engine37.md «per id»)
The compound-amount rewrite «۴ میلیون و ۵۰۰ ⇒ ۵ میلیون» ⇒ «۵،» (R35-D-30, not the clitic: E11 leaves it open); the remaining ledger/proposal ids listed in the inventory.

## engine37b additions (2026-12-27)
- **E9 recompute verification (end of staleCore25):** a proposed number stands only on her written relation: an operand equal to the corrected value takes the new value, an operand that is a dependant of the same correction takes its proposal, any other operand stays as written. A number of her statement / data message that is not a result she wrote is not a dependant (dropped). In a step the page rewrote from an accepted proposal (`acc37`), an operand equal to the result of another stale ledger step (`st37`) ⇒ no number. A result she wrote in words (after «=، میشه، یعنی، پس») keeps the engine's reading. Where the engine had no value and no blocked origin, the page computes her one-step relation; when the engine has a different value, its value stays.
- **E12 same-problem inputs (props29):** registered corrections whose source message belongs to another problem (story items' `mid`) are not current inputs.
- **E14 pair (a27 → liveSessStale):** the model's numeric `old`, present in the quote, is the pair's old value.
- **E15 ledger binding (a45):** in a ONE-step model prior report numbered from 1, the item binds by its step NAME when the name contains exactly one other step's name. (Blocking a weakly linked RESULT from rewriting a step was tried and withdrawn: it broke the C8 resume binding; R36-D-17/18 stay open.)

## engine37c additions (2026-12-28, ruling_filter37s2a F37-2 / F37-3)
- **E9 (b):** operands of a page-rewritten step = its written relation only (engine rel, or her «a op b = X»); a stale step's value = its written result only (after «=، میشه، ≈», or the single number of a text stating a value); a step with no result gives none. When (b) holds a number back, the line names the operand and the step (`E37.opLine`, from a38 `blkF35`).
- **E9 (d):** a PROPOSED number whose written relation is known, of plain numbers (no unit / magnitude word), none of whose operands is the corrected value or a dependant of this correction, leaves the list.

