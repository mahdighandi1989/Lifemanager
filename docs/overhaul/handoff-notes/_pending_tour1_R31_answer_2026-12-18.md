# Handoff — Pólya tour round 31, fixer «answer» (C208 arbiter of pending page questions), 2026-12-18

## The arbiter — `apps/learning-architecture/src/app/a47_answer.js` (loaded last; `build.py` list + one entry)
ONE reader decides which pending page question her reply answers (DECISIONS_R31 C208 (a)–(f)). Every subsystem keeps its own state;
the arbiter reads it through **providers** and decides once per message (cached; computed in the FIRST prompt hook, before any
consumer closes its own question).

API (`A.ARB`):
| call | what |
|---|---|
| `provide(kind, fn)` | **register**: `fn(s, ctx)` ⇒ `[{kind, id, last, text, named(t)}]`; `ctx = {um, prev, t}` (current and previous user message). `last` = asked in the page's last turn (after `prev`). `named(t)` = the reply names this question's object. |
| `pending(s, msg)` | every pending question at this moment |
| `answers(s, msg, kind, id?)` | **answer**: is this reply the answer to that kind (and id)? |
| `which(s, msg)` | **ask-which**: the candidates when a bare reply fits two or more kinds from the last turn (C208 d) |
| `known(s, msg, kind)` | is any question of that kind pending (no provider / nothing pending ⇒ the consumer keeps its old path) |
| `decide(s, msg)` | `{to, which, hypo, stuck, bare, lead, P}` |
| `cut(t)` / `bare(t)` / `lead(t)` / `stuck(t)` | base readers: conditional clauses removed (`ST.hypoCut`, a45); bare reply («آره/نه/باشه/شد/نشد» + fillers only); leading yes/no followed by no other object (no «گام», «حکم», quote, digit, day/date word); C221 stuck report |
| `dateYesOk(s0, t)` | the one-line gate for the date asker (see migration) |

Decision: named questions win (any kind); else a bare/leading reply goes to the ONE kind asked in the page's last turn; two or more
kinds ⇒ `which` (a page line «❓ «…» ِ تو جوابِ کدام پرسش بود؟ …» once + a «کدام؟» context block for the coach); otherwise nothing.
A conditional clause answers nothing; a reply that names another object answers none of the unrelated questions.

Providers shipped: `round` (C.arithAsk, a46), `prior` (ST.priorFor, a45), `fit` (PRE.sysAll, a44), `date` (PR.datePends, a41),
`settle` (s.predAsk, a41), `diag` (PRE.all, a44), `recheck` (C.rechk26, a27).

## Consumers moved onto it (this branch)
- **arith rounding (C16/C24/C25)** — `ST.arithAnswer` is wrapped in a47 (`ST.arithAnswerRaw31` = the original; a46 untouched): a reply
  that the arbiter does not give to `round` records nothing (B31·D24 S1, also with arith's second ask B31·D23 on the same turn); a reply it
  DOES give to `round` is applied with arith's `ST.arithAskApply(…, {noX: true})` (C208 (f): «گرد نکردم» alone never makes ✗).
- **loop fit** — a44 `sysLines` (`arbOk31` gate on every `e.state==="wait" && e.ask` entry); `tiePick` drops conditional clauses
  (`A.STORY.hypoCut`) and report clauses (`REPORT31` «دیدم … ساخته/آمده» without an explicit pick word `PICK31`); `PRE.sysFit`
  ignores a model quote that lies only in a conditional clause (C31-11 S1).
- **prior verdict** — a45 `priorReply`: a whole-message yes (`YES24`) or bare «نه» is the ledger's answer only if the arbiter says so
  (A31-2). Step-by-step replies naming «گامِ n» keep the old path.
- **C202 re-check** — a27 (the `rechk26` block): bare reply through the arbiter; C222 `RECHK31` (a recomputation «پس … <عدد>» or
  «جور درمیاد/هنوز … کافی») closes it, also when it is in the correcting message itself; after its first turn the question is
  parked: one context line «پارک‌شده، C202», never the turn question again (A31-40, oA1 look-alike).
- **diagnostic (C186)** — a44 `ansNJ30` skips a stuck report (`A.ARB.stuck`), keeps the question open (`e.stuck31`), and
  `directive` asks a smaller question instead of repeating it verbatim (C221, C31-9).
- **date yes (partial, A31-38)** — a41 `PR.dateAnswer`: ONE named line `R.yes = false` when `A.ARB.dateYesOk` says the «آره/ثبتش کن»
  is not the date answer. Everything else in the date reader is untouched.

## Migration recipe for dates and forecast (after this merges)
1. Keep your provider in a47 (or move it next to your code and call `A.ARB.provide(kind, fn)` from a file loaded AFTER a47 — a41 loads
   before a47, so register lazily: `if (A.ARB) A.ARB.provide(…)` inside a function that runs at turn time, or edit the provider in a47 by name).
2. At your reader's entry: `if (A.ARB && A.ARB.known(s, t, KIND) && !A.ARB.answers(s, t, KIND)) ⇒ treat the reply as not yours`
   (leave your «unanswered/lapse» bookkeeping running — only the BINDING is vetoed; the date gate shows how).
3. Never re-read bare «آره/نه» yourself when another kind is pending from the last turn: `A.ARB.which(s, t)` non-empty ⇒ book nothing
   (the arbiter already wrote the page's «کدام؟» line).
4. Improve your provider's `named(t)` instead of adding a second reader (e.g. forecast: «پس شد», «X نه» with X a word of the forecast — the
   `settle` provider already accepts «پس شد/نشد» and any ≥4-letter word of the forecast sentence).
5. Prove with the whole-tour diff (C206).

## Contracts the other fixers must respect
- Never re-read a bare/leading «آره/نه/باشه/شد/نشد» in your own reader when `A.ARB.known(s, t, KIND)` — ask `A.ARB.answers(s, t, KIND, id)`.
- Never add a second «کدام؟»: when `A.ARB.which(s, t)` is non-empty the page line is already written (`k31: "arb"` on the sys message).
- `ARB.lead` reads only the FIRST sentence («آره درسته. اگه ۶ ردیف …» is a bare yes; «نه، گامِ ۲ درسته» is not — it names a step).
  `OBJ` (another object) = «گام…»، «حکم»، a «…» quote, a digit, a weekday/«فردا/امروز/هفته/ماه» — NOT «تاریخ» (B tB1y «نه، این که تاریخِ ابزارهاست»).
- The prior verdict question counts as «asked in the last turn» only when the ledger is fresh (built/updated from the previous message) AND
  the coach's last reply asked a question about verdicts/steps (B nB1 p11, D dp2: a date ask alone ⇒ «آره» books the date).
- The model's `sys_fit` report stays valid for rejections by meaning (C tC1 p13); it is vetoed only when the reply answers another question
  or the quoted span names another tool in «…» (C tC1t «اون «کارگاهی» همونیه»), or the quote lies in a conditional clause.
- Providers must be read-only: `PRE.all/PRE.store` create empty scopes (D s30) — read `pre22` directly.

## Functions changed (exact)
- new `src/app/a47_answer.js` (whole file), `build.py` (one list entry).
- a44: `sysLines` (`arbOk31` gate), `tiePick` (`REPORT31`/`PICK31`, `hypoCut`), `PRE.sysFit` (conditional quote; arbiter/other-tool veto), `ansNJ30` (C221 stuck), `directive` (stuck31 line).
- a45: `priorReply` (one gate before `if (R.yes)`).
- a27: the `rechk26` block in the prompt hook (`RECHK31`, `bareOk31`, self re-check `rechk31self`, C202 park).
- a41: `PR.dateAnswer` (one line after `herDays27(t)`).
- a46: untouched (`ST.arithAnswer` wrapped from a47; original kept as `ST.arithAnswerRaw31`).

## Tail / scenario ids handed over
- **forecast:** C31-38 (pwC2 p32 «… پس شد»), C31-41 (pwC2 p44 «بارون نه.»), A31-10 (s01 p60 «امضا نه.»), D31-28 (tD2 p39 take-back of a named
  verdict), B31·D46 (nB1 lapse notice for a 🎯 settled in the same turn) — the settle reader's binding; the `settle` provider already names
  «پس شد/نشد» and any ≥4-letter word of the forecast; the reader must call `A.ARB.answers(s, t, "settle")` (recipe 2). Not proved here.
- **prior:** A31-35 (pwA1 p3→p8, «تأییدِ تو ✓» on every step after accepting one) — not an arbiter binding: her replies name «گامِ ۳/۴»;
  the likely path is the ledger rebuild at p8 (`applyFix` sets `her = "ok"` for every step her rewritten proof re-states) — a45 ledger semantics.
- **bind:** A31-23 (s02 p18 «آره ۱۲ درصد بود» not linked to the ✗ line «۳ × ۴ = ۱۰ درصد») — the page asked no question; this is the binding of her
  fix to a ✗ calc line (F8).
- **arith:** A31-30 (s06 p9 «آره ۸ تا می‌مونه، ببخشید» not linked to the earlier ✗ remainder) — same shape on a remainder line (F2).
- **dates:** A oA1 (A31-38 side): the date ask «تا پنج‌شنبه باید جواب بدم» now stays a question and, after its day, disappears from «امروز» — the
  D31-22/C211 lifecycle defect (an unanswered ask must stay as «روزش گذشت — انجام شد؟ یا روزِ تازه؟»).
- **loop:** C tC1t p15 «دو تا ابزار اومده. اون «کارگاهی» همونیه …» — the other tool chosen by name is not handled (C31-12 shape); the page now
  books nothing instead of the wrong tool.
