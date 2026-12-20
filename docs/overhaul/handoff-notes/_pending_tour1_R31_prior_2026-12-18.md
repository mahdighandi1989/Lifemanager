# Handoff — Pólya tour round 31, fixer «prior» (F17 + tail), 2026-12-18

Contracts the other round-31 fixers must respect (functions changed, exports added). Page source only under `apps/learning-architecture/src/`; nothing added to a26 AS.SYS.

## a45_story.js (shared with file, stage)
- `priorMerge` (prior ledger merge of a model report):
  - **New binding step `byName31(old, y, used)`** (exported `ST.priorByName31`). A report item with no `n`, no equal quote and no «گامِ N:» label is bound to the ledger step whose `step` name the model itself gave (exact, normalised) — only if exactly ONE ledger step has that name, that step is not «درست» now (`okNow` false, not dropped, not waiting), and the new text touches the step (a shared word of ≥ 3 letters with its quote / text / name / why / fix, or a number equal to the page's value of its wrong calculation `badC` within C9). The verdict of the new text is still `tryFix` (the engine). Report items carry `nm31` (the model gave a name); it is removed before a ledger is stored.
  - **Containment matches skip steps the same report already bound** (`used27`), and when a containment match's step name differs from the item's model name, a unique name match wins (pwB2 p3: the weights clause no longer lands on the just-fixed step 1).
- `relink`: a step fixed BY HER from wrong/incomplete (`fixed.by === "her"`, `v0 !== "ok"`, not a restatement, now ✓) stales every step whose recorded `dep` names it, unless that step was updated after the fix (pwB2: weighted sum after the weights fix; pwC1 p2: panel step after the pump step). Before, only her old numbers reappearing verbatim did this.
- `priorTurn25` → `rel26` (the «its» path, a model step/result as her redo of the resume step): for a step whose own text holds an engine-read calculation, a word that is a unit right after a number («ساعت» in «۴٫۵ ساعت» / «۴ ساعتِ آفتاب») no longer links another sentence to it (`unitWords31`). Non-numeric steps keep the word rule.
- `readReply`:
  - `SAYR26` also reads «(گامِ n) همونه/همینه که نوشتم/گفتم/حساب کردم» (not a question) as «my step is right» ⇒ a dispute of a ✗/⚠️ verdict (B31·D26).
  - «چرا میگی …؟» with no step named: if her words (whole message, quotes removed, ≥ 3 letters) touch the RESUME step's why/name, it is that step's dispute (C208 (a): the pending question's object); otherwise the old best-match/tie rule (B31·D28).
- `dataOf`: a clause that starts with a conclusion marker (`CONC31`, exported `ST.CONC31`: «پس / یعنی / بنابراین / در نتیجه», never «پس‌فردا / پس فردا / پس‌انداز / پسر…») is not «داده» (C31-3). **file:** your clause filing reads `dataOf` — keep `CONC31` or call it.
- `ST.ownCalc28` (unreported data rows): a sentence that carries the fix numbers of an ok correction the page's engine registered for THIS message (`C.retracts` with `cur === mid`) is not a new «داده» row (C31-42). Other sentences of the same message still file.

## a40_dossier.js (shared with file, stage, forecast)
- `A.dossier`: new event kind **`accept`** «پیشنهادِ صفحه را پذیرفتی» — one per acceptance (`it.acc` of `L.stale24` / `L.stale24h` items written by a38 `accept28`), lines «v ⇒ re (label)» + «با «n» به‌جای «o» — نوشتهٔ خودت همان ماند». Read only. `NOMV28` gets `accept` (page-made line, no «↪»).

## a44_route.js (shared with loop, surface, answer)
- `BACK_K` gets `accept` (an acceptance is a back-point like a correction, not a main-line step). One key, nothing else.

## tests
- `tests/tour1_r31_fullreplay.js` (harness's): `replayRunOnce` also records the prompts (`calls`) and returns `page` and `calls` — additive; dumps unchanged.
- `tests/test_tour1_r31_prior.js` — page replays of B_pwB1, B_pwB2, C_s28, C_s29, C_pwC1 from `fixtures/r31_tour` + unit look-alikes.

## For the «answer» fixer (C208 arbiter) — the prior-verdict asker
- The prior-step verdict question is `priorReply` (a45): the per-step «درست است؟ ✓ درست است / ✗ نه — دوباره بسنج» buttons and her chat reply, read by `readReply`. Its bare-yes branch (`R.yes`, YES24, `pr.st === "ask"`) books «تأییدِ تو ✓» on EVERY step — this is the A31-2 shape (a bare «آره» to another page question). Hook: replace the `R.yes` branch's condition with «the arbiter says the bare reply answers the prior-verdict question of this ledger» (register the ask when `pr.st` becomes `"ask"`; object = the ledger's steps). I did not change it (answer owns C208).
- A31-35 (pwA1) is **not** this shape: steps 1 and 2 got «تأیید شد ✓» from her own clicks on «✓ درست است» (kit steps 23 and 24, before p3). Evidence in the hand-back report.

## Tail / scenario ids handed over
- C31-9 (pC2 p4, a stuck report counted as the diagnostic answer) — **answer** (C221). pC2 has no other prior id.
- C31-8 — returned to the coordinator as «not a page defect» (A25-4: tested cases are not a prior ledger; her two cases are in 📜 as «حسابِ تو (از گفت‌وگو)» ✓).
- pwB1 step 5 (p4 «پس پنل: ۰٫۱۶۴ ÷ ۴٫۵ = ۰٫۰۳۶ کیلووات … بسه؟»): the redo of step 5's calculation is not attached because the message carries a guess (A26-14 rule) — «نسنجیده», for a ruling.
- **propagate:** A s04 p27 «اون پیشنهادِ قبلی که گفت ۲ میلیارد — آره، همون ۲ درسته» is accepted by a38 `accept28` (chat «پذیرفته ثبت شد», and now the 📜 «accept» line mirrors it); C233's look-alike requires C87 (name the stale base, accept nothing). The 📜 line follows `it.acc` — fix `accept28` and the line follows.
- **bind / propagate:** B pwB1 p12 (head 15 ⇒ 18): ledger step 9 («۱ = ۱/۲ + ۱/۳ + ۱/۶») still gets «کهنه پس از اصلاحِ خودت»; C228 rules it is not a dependant.
- relink's calculation-dependant rule (`calcStep31`): a numeric dependant of a step she fixed is «باید دوباره حساب شود»; a proof conclusion is not.
