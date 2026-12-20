# Handoff — Pólya tour round 31, fixer «dates» (F6 under C207 lifecycles), 2026-12-18 (work 2026-12-20)

Page source only: `apps/learning-architecture/src/app/a41_practice.js` (date-ask functions). No a26 AS.SYS change, no a40/a29 change.
Tests: `apps/learning-architecture/tests/test_tour1_r31_dates.js` (frozen page clock built from the run's own today, seven weekdays,
look-alike per case; day sequences for C207). Report: `docs/tours/polya-batch1/reports/fix31/dates.md`.

## Contracts the other fixers must respect (a41)
- **C211 row state `gone31`** (new). A pending date-ask item whose day passed unanswered is never dropped and never turned into
  «قولِ بی‌تاریخ»: it becomes, in place, a free item with `gone31: {date, opts, at}`, `fq: "روزش (…) گذشت — انجام شد؟ یا روزِ تازه؟"`,
  `free/amb: true`, `date = today` (the same convention as every free «کدام روز؟» item). Its plan keeps `dateAsk` (so the plan's 📌 row
  stays hidden behind the one ask) and loses `whenPend`/`whenAsk`. Where: `lapse27` (message time), `PR.dateAnswer` (first loop: it
  replaces the old `lap.push`), and the «امروز» renderer (`lapsed27 === "date"` ⇒ the same text through `goneLine31`, before any message).
  `PR.dateResolve(sid, pi, ii, "done31")` is the «انجام شد» tap. 🎯 due asks (`it.pred`) keep their own path (`lap`).
- **`PR.putOff31`** (C212 / C193): «X رو بعداً.» with no day for X in the same sentence ⇒ X's booked plan/deadline is unbooked
  (`whenHist` / `fixHist` with why «گذاشت برای بعد (C193)») and an open free «کدام روز؟» item is pushed (one page line, the datePend ask).
- **`PR.dayless31`** (C213): «یه روز (هم) باید … ⟨فعل⟩» and «باید به X (هم) زنگ بزنم» with no day ⇒ one open free «کدام روز؟» item
  (`dayless31: true`). Called from `PR.datePend` only (not from `PR.herDates`, so the prompt hook and other callers are unchanged).
  These items are C117 candidates in `cands29` like every free item.
- **`PR.herDates`**: (1) an act clause whose weekday disagrees with the date clause right after it (comma) ⇒ one `dis30` «کدام یکی؟»
  item (B30·D20), also when the act clause itself was read; (2) `clauseOk26` returns `{fell31: true}` for «X افتاد ⟨روزِ آینده⟩» (C203;
  the date must be today or later and not a month-day already past this year); (3) «اولیش ⟨روز⟩» of a course/class named in the same
  sentence with no other owner is her plan (C194 / F6-050); with another owner anywhere in the sentence ⇒ nothing (D31-14).
- **`PR.datePend`**: on an ✏️ turn only the clauses the ✏️ changed are read as new words (B31·D39); `fell31` items move the booked
  record of the same act (`(به‌جای …)`, A31-6).
- **`PR.planWhen26`**: a month-day the model reports with its PAST date (`w < td`, `pastDay28(pt) === w`) returns `{when: ""}` — no
  next-year plan ask; the C93 ask of `herDates` stays the only one (A31-32).
- **`pastActs30`** reads relative past spans (`relPast31`: «ماهِ پیش/قبل/گذشته», «هفتهٔ پیش», «سالِ پیش/پارسال», «N روز پیش»). The line
  label is her words («📜 کارِ گذشته — ماهِ پیش»; EVLOG title the same); the comparison day is the span's calendar bound. Story/surface:
  render `z.lab` when present.
- **`verbs28`** also reads the subjunctive after «باید/قراره/میخوام …» («بفرستم» ⇐ «فرستادم», «بزنم»); `PR.dateAnswer` accepts «تاریخ نه»
  as the first reply too (the waiting line itself offers it).
- **Arbiter migration (C208, recipe of `_pending_tour1_R31_answer_2026-12-18.md`)**: `PR.dateAnswer` keeps answer's one-line yes gate
  and adds `arbV31`: when `A.ARB.known(s, t, "date") && !A.ARB.answers(s, t, "date")`, or when `A.ARB.which(s, t)` is non-empty, no bare
  «آره» (R.yes) and no bare «نه» (`NO25b`) is read as a date answer. Named days, «تاریخ درسته/نه», negations and lapse bookkeeping are
  untouched. No second reply binder was written; the date provider in a47 is unchanged.

## Functions changed (exact, a41)
`PR.planWhen26`, `PR.herDates` (B30·D20 block, fell31 plumbing), `clauseOk26` (fell31, ord31), `PR.datePend` (✏️ filter, fell31 move,
dayless31 call, putOff31 call), `PR.dateAnswer` (gone31 instead of lap, `arbV31`/`NO25b`, «تاریخ نه» first reply, `unL31` hint, C31-26
`newObj29` guard), `lapse27` (gone31), the «امروز» renderer in the last dueList layer (gone31 row, «انجام شد» act), `PR.dateResolve`
(`done31`), `verbs28` (subjunctive), `pastActs30` / `pastLog30` (`relPast31`, `z.lab`). New: `gone31`, `goneLine31`, `putOff31`, `dayless31`,
`relPast31`, `unL31` (exports `PR.gone31`, `PR.putOff31`, `PR.dayless31`, `PR.relPast31`).

## Tail / scenario ids handed to others
- **forecast:** B31·D34 («این هفته/هفته‌ی بعد» 🎯 ⇒ «موعدی نگفتی») is a 🎯 due reader (`PR.bookPred` family), not a date ask — handed over.
- **surface / story (a40):** render `z.lab` of the `pastact` EVLOG event (already the title) — nothing else needed.
- Everything else on the dates line that is not closed stays with dates (see the report's «Not done»).
