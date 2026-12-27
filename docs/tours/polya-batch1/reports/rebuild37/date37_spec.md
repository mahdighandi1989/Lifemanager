# date37 — contract of the date / plan / recurring / deadline reader (rebuild37)

Module: `apps/learning-architecture/src/app/a50_date37.js` (`APP.D37`), built by `build.py` after `a47_answer.js`.
Old behaviour of every decision below: flag `Q31.RB37_DATE37_OLD` (runtime `APP.Q31`, presettable `window.__llaQ31`; listed in
`docs/overhaul/REMOVAL_CANDIDATES.md` «Round-37 date37»). §10.2: meaning only from a model-reported, verified field or a provenance link the page
already stored; word patterns only verify a model report; at most one closed question, only for an irreversible uncertain effect.

## Inputs (records only)
| input | where it comes from | verified by |
|---|---|---|
| `coach_state.plan {text, when, same, every}` | model | text = her words (a27 plan18), `when` against her own day words (planWhen26), `every` = D37.rec.verify |
| `coach_state.plan_done {id, done}` | model | id names an open plan (a27 planDone18; fix36b W1) |
| `coach_state.past` | model | pastAct32 (quote in her message) |
| `deadline` / `deadline_done {what}` | model | a33; `what` names exactly one open deadline, else exactly one open date question (D37.deadlineDone) |
| `practice_log {prc, quote}` | model | quote in her message, one open practice file (a41) ⇒ provenance `coach.filed37` |
| date questions `s.datePend*` items `{what, date, plan, pred, free, gone31, opts}` | page (a41 datePend) | — (page records: when asked = `P.msg`, answered = `P.seen`) |
| prior-work ledger `{at, upAt, upAt2, st}` | page (a45) | — |

## States of a plan (`s.plans[]`)
`open` (when = YYYY-MM-DD | next-session; optional `whenPend` = asked day, `whenAsk` = ambiguous ask) → `done` / `notdone` (plan_done, «امروز» tap,
her yes to «انجام شد؟») · `review` (on_guess) · `expired` (OLD path only). New: `askOff` = «the conversation asked once and got no answer» —
the plan stays `open` (in the coach's id list, in «امروز»), it is only not asked again.
A recurring plan (`q.every {unit, n, quote, wd?, md?, anchor?}`) is ONE row; `q.when` = the next occurrence not yet reported; `q.occ[]` = history
`{was, now, by: roll|roll-ask|first|done|notdone, rep?}`.

## Decisions — one owner each
| # | decision | owner | inputs | what she sees | replaces (old path behind the flag) |
|---|---|---|---|---|---|
| 1 | Is an open page question «the previous turn's question» (so a bare «آره/نه» goes to it)? | `D37.askedLast(askedAt, prevAt)` — asked after her previous message | when the page put the question | a bare «آره» answers the one question of the previous turn; «کدام؟» only if two kinds were both asked then | a47 prior provider `last` via `turns < 1` / `turns ≤ 1` (DT36_PRL) |
| 2 | May «آره + ⟨day⟩» re-date an item of a multi-item date ask? | `D37.yesRedateOk(P0, it, day)` | the ask's items and their asked days | the item asked for that day is booked; the others keep their question (or «بی‌جواب ماند») — no «(به‌جای …)» re-ask with her yes sentence as their text | a41 dateAnswer C72 branch for any item |
| 3 | May the page offer «همان ⟨plan⟩ بود؟ انجام شد؟» for her message? | `D37.filedElse(s, at)` (+ the existing seen/shown rules) | provenance: a verified model action filed this message as another record (practice session) | nothing is asked; the practice line stays | a41 doneFromHer28 word-overlap suggestion for such a message |
| 4 | Does an unanswered «موعد رسید — انجام شد؟» close the plan? | `D37.keepOpen(q)` | the plan | the plan stays open in «امروز» and in the coach's list («هیچی یادم نره»); not asked again | a27 plansDue / plansDueR18 `state = "expired"` |
| 4b | Does a word «اگه/اگر» veto a reported plan? | `D37.condVeto(pt)` | the verified plan text | the plan is kept unless its commitment itself is conditional (text opens with the if-clause) | a27 plan18 any-«اگه» veto |
| 5a | Is a reported recurrence real? | `D37.rec.verify(ev, ut)` (= `PR.every36`) | `plan.every` + her message | — | a41 every36 (did not know «یک روز در میان», «هر ⟨weekday⟩», «هر شش ماه» kept) |
| 5b | When is the next occurrence? | `D37.rec.atOrAfter / after` on the anchor grid (= `PR.nextOcc36`) | anchor = booked day / the open ask's day / the rule's own weekday or day of month; month keeps the anchor's Jalali day | «🔁 هر دوشنبه» / «🔁 یک روز در میان» / «🔁 اولِ هر ماه», next occurrence date — never «next-session» for a rule that names its day | a41 nextOcc36 (stepped from whatever day it was given) |
| 5c | A passed occurrence | `D37.rec.roll` (= `PR.roll36`) | q.when, anchor | rolls with no question | a41 roll36 |
| 5d | A passed occurrence while its date question is still open | `D37.rec.rollItem` (= `PR.rollItem36`, also called before «امروز» draws the row) | the ask item, the plan | the same question at the next occurrence; never «روزش گذشت — انجام شد؟» for a recurring plan | a41 rollItem36 (only in lapse27; «امروز» drew the gone row first) |
| 5e | plan_done of a recurring plan | `D37.rec.done` (= `PR.occDone36`) | anchor grid, q.occ reports | the reported occurrence = the latest one on/before today with no report (a rolled one counts), else the next one (early); the plan rests on the occurrence after it; an open date question of that plan is answered by the report (kept in `P.answered37`) | a41 occDone36 (stepped from q.when after a roll ⇒ skipped one; from «today» when the ask was open ⇒ lost the anchor) |
| 5f | The same recurring plan sent again with a day it did not have | a27 same-path calls `PR.sameWhen35` when `D37.on()` | plan.same + when | that day is asked once | a27 same36 returned before sameWhen35 |
| 6 | deadline_done when no deadline record exists (date never confirmed) | `D37.deadlineDone(a, s)` (wraps `AS.DO.deadline_done`) | `what` vs the open date questions of this conversation (contained either way, exactly one) | «✓ «…» — به گفتهٔ خودت انجام شد؛ پرسشِ روزش بسته شد.»; the «روزش گذشت» row goes | a33 deadline_done silently ignored it |

## Look-alikes that must keep working (in the replay suite)
A bare «آره» right after one page question books it; «آره، پس‌فردا» to a one-item ask for «فردا» still moves it (C72); a plan she never answered
for is still asked once; a non-recurring plan's passed day still gets «روزش گذشت — انجام شد؟»; plan_done of a non-recurring plan closes it; a
conditional commitment («اگه با یه سنسور نشه، …») is still not a plan; a deadline_done for an open deadline record behaves as before.

## Not owned here (handed over in the hand-back)
📜 plan row «موعد: جلسهٔ بعد» label (A34-8, C35-1) — dossier37 (the open ask's day is available as `APP.PR.dueOf37(q)`); 10-item plan-id cap (C34-16) — dossier37.
