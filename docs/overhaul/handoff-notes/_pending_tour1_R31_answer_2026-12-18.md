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
  that the arbiter does not give to `round` records nothing (B31·D24 S1).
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

## Tail / scenario ids handed over
- **forecast:** C31-38 (pwC2 p32 «… پس شد»), C31-41 (pwC2 p44 «بارون نه.»), A31-10 (s01 p60 «امضا نه.»), D31-28 (tD2 p39 take-back of a named
  verdict), B31·D46 (nB1 lapse notice for a 🎯 settled in the same turn) — all are the settle reader's binding; the arbiter's `settle`
  provider names them; the reader must call `A.ARB.answers(s, t, "settle")` (recipe 2) — status open, not proved here.
- See the hand-back report for the rest (A31-35, A31-23, A31-30).
