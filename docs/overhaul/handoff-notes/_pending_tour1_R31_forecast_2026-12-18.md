# Handoff — Pólya tour round 31, fixer «forecast» (F4 🎯), 2026-12-20

Page source only under `apps/learning-architecture/src/`; nothing added to a26 AS.SYS. Branch merges: BASE31 04e8378e, harness, oracle 9ccfbc2a, prior, arith, answer (025bf25a).

## C220 — B31·D18 bisect (bp2 p12 «هشتاد درصد مطمئنم. راستش …»)
Frozen bp2 replay (fixtures/r31_tour/B_bp2) on four builds: 38ce2710 (round-30 start), 8bcbcf9c (round-30 end), e0e26045 (round-29 page),
33f7de9f (round-28 page): none makes a 🎯 or an ask. **Round 30 did not cause it.** The round-28 «🎯» the runner remembers was the B28·D15 defect
(the 🎯 text was the confidence itself) in a different conversation. Root: a confidence-only reply to the coach's «پیش‌بینی کن … چقدر مطمئنی؟» had no reader.

## Contracts the other fixers must respect
- **Arbiter (C208):** the settle reader (`PR.predVerdict`, a41) calls `A.ARB.which(s, m)` (non-empty ⇒ books nothing that turn) and, while
  `s.predAsk` is open, `A.ARB.known(s, m, "settle") && !A.ARB.answers(s, m, "settle")` ⇒ the binding is vetoed (the question still closes and
  the «بی‌جواب ماند» line stays). The `settle` provider in a47 is unchanged.
- **New asker (hook for the arbiter, C31-38/C31-41 line of the brief):** `s.coach.confAsk31 = {p, at}` — «🎯 «N درصد» — اطمینانِ کدام پیامد؟»
  (a41 `apply28`). Its answer is read only from her NEXT message (`predExplicit`, block «CA31»): no own confidence, not a question, a future verb
  or a number ⇒ `bookPred(…, {p})`. It skips when `A.ARB.which` is non-empty. It is NOT yet an a47 provider: to move it, add
  `ARB.provide("conf", s => s.coach.confAsk31 ? [{kind:"conf", id:"confAsk31", last: confAsk31.at === prev.at, named: t => FUT/number}] : [])`
  and gate the CA31 block with `A.ARB.answers(s, m, "conf")`.
- **Every new 🎯 gets a page line** (`PR.predNews31`, last afterTurn hook in a41): «🎯 ثبت شد در «🎯 دفترِ پیش‌بینی»: «…» — اطمینان N٪ · موعد …/بی موعد».
  It is skipped when a line of the same turn already names that 🎯 (due ask, «چند درصد؟», update). Tests that count sys lines after a forecast
  sentence see this line.
- **`PR.bookPred` refuses a question** (text or its source sentence ending in «؟»). The model's guess→pred path (a27 `predTurn23`) goes through it.
- **🎯 text** is trimmed by `trim31` (data clause before «و ⟨اطمینان⟩», «چون/زیرا/مگر این‌که/به شرطی که …», trailing «هر دو رو»).
- **a40 `addSessEvents`:** a pred whose `prob.pk` became a live problem (`STORY.lived26(se, pk)`) shows in that live problem's 📜 (B29·D2).
  file/stage: this is the only a40 change (one predicate in the coach.preds loop).
- **datePend (a41, dates' area, one filter):** pred items whose 🎯 was settled this turn are dropped from `left` before the «🎯 موعدِ پیش‌بینی بی‌جواب ماند»
  line (A31-41, B31·D46).

## Functions changed (exact)
- a41: new `confNow31`, `dayConf31` (+`TW31`, `QW31`), `trim31`, `PR.predNews31`; `predDue` (whenInfo on `confNow31`), `PR.bookPred` (question gate),
  `apply28` (B31·D18 branch; «هر دو رو» list split), `PR.predExplicit` (CA31 answer block; `dayConf31`), `read28` (second percent after «،»), `FUT28`
  (subjunctives + «بر/در/ور/وا»می‌), `outcome28` (`conf31`, `subjOnly31`), `score28` (`sv` with several open), `verdict28` (copula), `PR.predVerdict`
  (arbiter gate, «پس شد/نشد» conclusion, «X نه», named take-back `tb31` incl. cross-session + `re31` take-back, silent verdict ⇒ line), `datePend` (settled filter).
- a40: `addSessEvents` (`lv31`). a29: tech-calibration Brier point (display only; `techText` prompt untouched).

## Tail / scenario ids handed over
- **answer:** A31-10 (s01 p60 «امضا نه.»): now «کدام پیش‌بینی؟» between the two «امضا» 🎯 (C208 d) — judged by the coordinator.
- **file:** B28·D9, B31·D40 (nB1); **propagate:** B31·D38 (nB1); **stage/file:** B29·D7 (nB1 plan in the other 📜) — scenario nB1 is not green-ready because of these.
- **dates:** D31-22 (tD2 addendum: unanswered «سرِ برج»/«یکشنبه … بنگاه» asks after their day) — scenario tD2 not green-ready because of it.
- **surface:** B31·D33's system-question half (the routing of «چرا جمله‌های پیش‌بینیم …؟» as a page question) — the 🎯 half is closed here.
