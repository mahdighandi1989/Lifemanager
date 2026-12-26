---
title: "مدل حالت را گزارش می‌دهد، صفحه می‌سنجد — به‌جای حدسِ حالتِ کاربر با الگوی متن"
tags: ["ai", "assistant", "state-tracking", "regex", "validation", "tutoring"]
topic_canonical: "model-reports-state-page-validates"
source:
  type: "claude-code-task"
  origin: "claude-code"
  imported_at: "2026-10-16T12:00:00Z"
created_at: "2026-10-16T12:00:00Z"
updated_at: "2026-10-18T14:00:00Z"
updated_at: "2026-10-18T16:00:00Z"
updated_at: "2026-10-18T21:00:00Z"
updated_at: "2026-11-11T12:00:00Z"
updated_at: "2026-10-18T20:00:00Z"
updated_at: "2026-10-25T09:00:00Z"
updated_at: "2026-11-15T20:00:00Z"
updated_at: "2026-11-18T06:00:00Z"
updated_at: "2026-12-18T12:00:00Z"
updated_at: "2026-12-19T06:00:00Z"
updated_at: "2026-12-20T12:00:00Z"
updated_at: "2026-12-24T12:00:00Z"
updated_at: "2026-12-24T15:00:00Z"
updated_at: "2026-12-23T21:00:00Z"
updated_at: "2026-12-21T12:00:00Z"
updated_at: "2026-12-24T09:00:00Z"
updated_at: "2026-12-24T12:00:00Z"
updated_at: "2026-12-25T19:00:00Z"
updated_at: "2026-12-25T23:59:00Z"
updated_at: "2026-12-26T06:00:00Z"
updated_at: "2026-12-26T10:00:00Z"
updated_at: "2026-12-26T14:00:00Z"
merged_from: []
---

# Model reports state, page validates

## 🎯 چالش / Challenge
یک مربیِ درون‌صفحه باید بداند کاربر در کدام مرحلهٔ کار است: کدام پرسش را واقعاً جواب داد، کی نتیجه گفت و کی گیر کرد. اولین راه‌حل الگوهای متنی بود (regex). این الگوها در هر دو جهت خطا می‌کردند:
- **مثبتِ کاذب:** هر «؟» را «مجهول گفته شد» می‌گرفتند، هر رقم را «داده»، و هر پیامِ بعدی را «جواب داد».
- **منفیِ کاذب:** «جواب ۱.۳»، «غلطه» و «پرونده رو بستم» را نمی‌شناختند.

هر دور آزمون ده‌ها عبارتِ تازه پیدا می‌کرد. افزودنِ الگو پایان نداشت.

## 💡 راه‌حل / Solution
1. **مدل گزارش می‌دهد.** در پایانِ هر پاسخ یک کنشِ ساختاری می‌فرستد، مثلاً `{"do":"coach_state","ph":…,"said":[…],"ans":[ids],"stuck":…,"fail":…}`. این گزارش فقط دربارهٔ پیامِ کاربر است، نه پاسخِ خودِ مدل. هر پرسش شناسهٔ کوتاه دارد تا گزارش دقیق باشد.
2. **صفحه هر ادعا را می‌سنجد** و فقط بعد ثبت می‌کند. «ans» فقط اگر پیامِ کاربر پس از آن پرسش پاسخِ واقعی باشد، نه «نمی‌دونم». «said» فقط از متنِ خودِ کاربر، نه متنِ چسبانده‌شده. داور (نوعِ مسئله) فقط پیشنهاد است و انتخابِ صریحِ کاربر برنده است.
3. **عدمِ تقارنِ خطا** پشتیبانِ الگویی را تعیین می‌کند. پرسیدن که کدام خطا گران‌تر است: «جواب‌گرفته»ی دروغ پرسشِ مهمی را بی‌صدا حذف می‌کند؛ «هنوز نه»ی دروغ فقط دوباره می‌پرسد. پس پشتیبان هرگز در جهتِ گران خطا نمی‌کند.
4. **سیگنال‌ها دامنه دارند:** هر سیگنال به (مسئله، پیامِ بعدیِ کاربر) بسته است و بعد منقضی می‌شود. دفترِ پاسخ‌ها برای هر مسئله جداست، نه برای هر گفت‌وگو.
5. **یک پرسش در هر نوبت، از یک تابع.** اولویتِ صریح دارد: کارِ همین نوبتِ کاربر، بعد کارتِ خاصِ صفحه، بعد گیر، بعد نردبان. چت و صفحه همان رشته را نشان می‌دهند.

## 🧪 نمونه کد (Anonymized)
```js
DO.coach_state = function (a) {
  var u = lastUserText(), led = ledgerFor(problemKey());
  (a.ans || []).forEach(function (id) { if (askedBefore(id) && realReply(u)) led.ans[id] = true; });
  if ((a.said || []).indexOf("result") >= 0 && !pastedOnly(u)) led.ph = "b";
  if (a.fail) recordPhaseFailure(led.ph);
  return "";                      // no visible chat message
};
// fallback (model omitted the report): may move phase on strong evidence, NEVER marks answered
```

## ⚠️ نکات حیاتی / Pitfalls
- گزارشِ مدل یک نوبت دیر می‌رسد، چون پرامپتِ این نوبت پیش از گزارش ساخته شده. پس سیگنالِ کهنه را دقیقاً یک نوبت نگه دار و بعد پاک کن.
- «حرکت به عقب» را محدود کن: گزارشِ ضعیف‌تر نباید نشانهٔ قوی‌ترِ قبلی را بازنویسی کند.
- آزمون را با دو مدلِ ساختگی بنویس: یکی که گزارش می‌دهد و یکی که نمی‌دهد. هر دو مسیر باید درست باشند.
- متنِ دستورِ گزارش را در قلابِ پیامِ کاربر بگذار، نه در پرامپتِ سیستم، اگر سیستم سقفِ طول دارد.

## 🔁 چطور در جای دیگر اعمال کنیم / How to Apply Elsewhere
هر جا که برنامه باید حالتِ گفت‌وگو را بداند، این الگو کاربرد دارد. نمونه‌ها: مرحلهٔ فروش، وضعیتِ تیکت، و پیشرفتِ آموزش.
1. یک طرحوارهٔ کوچکِ حالت تعریف کن، با شناسه برای هر مورد.
2. از مدل بخواه گزارشِ ساختاری بدهد.
3. هر ادعا را با شواهدِ قطعیِ سمتِ برنامه بسنج: متنِ کاربر، فرم‌های ثبت‌شده، و زمان.
4. برای پشتیبان، جهتِ گران‌ترِ خطا را پیدا کن و پشتیبان را فقط در جهتِ ارزان خطاپذیر بساز.

## 🔗 References
- `tests-that-cannot-fail-the-red-baseline.md`
- `paired-agent-live-campaign-for-an-in-page-ai.md`

## Update 2026-10-18 — one classifier, one result structure
Two follow-up lessons from the round-21 tour:
- **Route by the page's own classification, never by a second keyword list.** The router (which model tier gets a turn) had its own small keyword gate. Meanwhile
  the page already showed "chat problem in focus" in its state line. The two disagreed on 12 of 51 decisive turns. The fix is one detector that feeds the state line,
  the problem statement and the router. A pure command is recognised by structure ("every clause is a page command or filler"), not by "contains a command word".
- **Hand results between modules as a structure, not as prose.** One module returned a sentence, and the caller dropped any sentence starting with «چیزی…» as "nothing".
  As a result, no-ops and pending questions never reached the model or the user. Now the page uses one shape `{changed:[{rec,old,new,why}], ask:[{field,label,old,new}], note}`:
  it is merged across modules, given verbatim to the model, and turned into one plain line for the user.
  If changed is empty, the user is still told.
## Update 2026-10-18 — a correction must reach every copy of the fact, and what rested on it
Matching a correction to records by identical words misses most copies: units written differently (۲۰۰ مترمربع / 200 m^2), colloquial vs
written forms, a record composed from two messages, a field she typed herself. Three rules fixed it at the root: (1) a value composed from
several messages keeps one source span per message, and a correction changes only the clause that came from the corrected message;
(2) "same fact" is judged on normalized meaning (units, colloquial forms, function words ignored), never by a hand list per scenario, and the
model may name the page field; a different unit is never the same fact; (3) every judgement (verdict, guess outcome, "solved") records the
data it used at the moment it was made, and a changed datum — by correction or by her "yes" to a copy — sets aside only the judgements that
used it, with the reason. Return one result structure ({changed, ask, note}) from every path, so the model is told exactly what changed,
what is waiting for her answer, and what was refused.

## Update 2026-10-18 — a reported cause with a stack, and a map derived from the same event log
- **Challenge:** a tutor treated every stuck point as a mind knot or low ability. A learner who only lacked one concept (factoring a² − b²) got five turns of generic hints, the concept was never named, and the progress card booked those stucks as a stage weakness. Nested gaps (area ⇒ Pythagoras ⇒ expanding (14−x)²) lost the waiting place entirely.
- **What worked:** the model reports `prereq {concept, step, quote}` (or several, in priority order, with `parent` for nesting) plus lifecycle reports (`diag: missing|had`, `mastery: yes|no`, `learned`, `cause: knot|skill`), each with her own quote. The page validates (quote in her latest message after ZWNJ/ezafe normalisation, a specific concept not a field name, an open problem and an open step, not "I learned it last year") and only then keeps a **stack of waiting places on the problem itself**. The turn question comes from the stack top through the single existing turn-question source, and every other block's turn question is demoted to context. After mastery the page restates the exact waiting place and checks once, before display, that the reply returned to it.
- **Cause, not verdict:** every stuck point carries a cause with evidence (prerequisite / knot / skill / "not yet known"). A stuck point never gets knot or skill without a quote. Prerequisite-caused stucks never lower a stage, and a learned prerequisite counts as progress, including when learned while teaching someone else.
- **Map without a second store:** the problem route map (origin ⇒ now ⇒ destination, dotted detours for prerequisites, auxiliary problems and tested guesses, back-jumps for corrections, hover details) is computed on each render from the same dossier/event log, plus the stack. Opening it writes nothing.
- **How to apply elsewhere:** whenever an assistant must say *why* a user is stuck, have it report the cause and the user's own words, and have deterministic code accept the cause, order nested work and own the "where were we" state. Draw any progress view only from the event log you already keep.
## Update 2026-10-18 — apply a correction once, by meaning, from the basis each judgement used
Round 22 showed what still broke after "reach every copy":
- **Two engines applying the same correction.** The page applied a ✏️ edit from the full old/new texts. Then the coach re-sent each bare fragment («۱» ⇒ «۱.۵», «۴» ⇒ «۵»)
  to the same engine, which applied it again on the already-corrected text («۱.۵.۵») or matched an unrelated lone digit («بر ۴»). Rule: one correction is applied
  once, by the engine that has its full context. Every later path reads that result; it never re-applies the change.
- **Replace the minimal span, keep the person's wording.** When the model reports `old` plus a longer `fix` («۵۰» ⇒ «۶۰ متر مربعه»), replace only the number
  if the rest of `fix` is the unit already in the text. A replacement that would duplicate words already next to it («عروسی … تا عروسی») takes in those
  neighbouring words instead. A whole-sentence fix that would land in the middle of a clause is not applied in place: show the full proposed text and ask.
- **"Same fact" means value plus unit family, with conversion.** «پنجاه متر مربع» = «۵۰ مترمربع» and «۱۵ سانتی‌متر» = «۱۵۰ میلی‌متر». A lone number with no unit
  and no shared neighbour (a word or another number) is never the same fact. When a correction moves a number, write the new value in the copy's own
  unit and digits.
- **Dependencies come from the basis the model reports; the page checks the written evidence.** A verdict the model says does not rest on the datum
  («مربع بهترین است» for any perimeter) stays unless its own evidence text names the old value. A deadline correction touches no verdict or guess.
- **One structure, updated by every later answer.** The person's «بله» to a copy-ask must update the same result the model reads next turn, or the model says
  "nothing changed" about a change the page already made.
## Update 2026-10-18 — one turn question per prompt, decided last; "answered" means answered in another turn
Round 22 showed the turn-question layer drifting in four ways, all from the same root (several modules each choosing "the" question):
- **Decide the single turn question after every module has written.** Each block (live problem, tutor frame, practice block, correction
  block) emitted its own "ask exactly this" line, so prompts carried two. A final pass after all hooks/filters keeps one (explicit moment >
  live-problem line > first) and marks the others as context, without the verb "ask". Any per-module demotion is only a partial fix.
- **The successor question must never override the user's own act in the same turn.** After a step outcome the page asked "what is your
  next step?" even when she asked to restate, had just named her next step, asked "is this right?" about her steps, or presented a proof.
  Read her current turn first; the generic successor is only for a turn that carries none of these, and only once per outcome.
- **"Already asked" must be keyed by turn, not by call.** The question builder ran twice per turn (two hooks); the second call saw the
  question it had just chosen as "asked" and moved on. Record the turn key with the mark and treat calls of the same turn as one.
- **The post-check must recognise the page's own question in every surface form**: nested quotes inside it, a preamble before it, a
  two-sentence page question, "e.g. …?" elaborations and cheat-sheet bullets. Compare by token majority against the page questions in the
  prompt (balanced-quote extraction), not by substring. And make the page's own turn question one sentence before it reaches the model.
- **Classify meta messages before problem detection.** Practice requests, "keep what I learned", self-ratings ("maybe 40%"), corrections
  and deadline notes were being taken as a new chat problem or as a guess. One classifier, consulted by the problem detector, the guess
  detector and the statement holder, removes all three symptoms.

## Update 2026-10-18 (round 22, practice + lists)
Derive a record's dependent rows from the record itself, never from the path that changed it. A calibration case booked a session only when the
judgement arrived through the chat action, so a prediction judged on its own page (or in a worksheet row) left the case "stabilising with zero
sessions" and hid a 90% miss. The fix books the session from every judged linked prediction on save (one per judgement day, removed again when
the judgement is withdrawn). The same rule picks the record a report refers to: when several candidates share words, use the numbers the person
said (her stated confidence must equal the record's, other numbers must appear in its text) and ask "which?" only if more than one still fits —
never invent a new record because no word matched. For lists the model fills from conversation, require the same consent check as for any other
write, and accept numbers and dates only if they occur in her own message.

## Update 2026-10-18 (round 23, prereq + territory loop)
Three reusable lessons. (1) **A truncation budget must cut by priority, not from the end.** The assistant's system map was shortened from its tail when the
prompt was too long — and the tail was exactly the territory list the model needs for a "this is missing, file a sheet" decision. Split such context into
sections, mark the decision-critical ones as never-cut, and shorten the rest least-harm-first (drop description columns before names, glossaries before
registries), always with an explicit note. (2) **When a hook marks records, run it again after the records exist.** The gap sheet is filed before the
reply's actions run, so the stuck event of that same message did not exist yet when the sheet tried to mark it "cause = system"; the fix marks once at
filing and again right after the state action. (3) **"Built" is a diff against a snapshot, and "answers the need" is checked deterministically.** Take a
snapshot of the registry when a capability gap is reported; later, anything new or completed since then (or named in the reply under the sheet) is a
candidate, and it counts only if it shares enough specific words with the waiting step (ignore words common to most registry entries). That keeps the
"notice ⇒ verify ⇒ resume" loop model-independent, and a mismatch reopens the request instead of silently resuming. For attributing failures, use the
last step boundary as the evidence of "same step" when events carry no step name, and let an evidenced cause in the same message override a default.
## Update 2026-10-18 (round 23, story) — a validated report must reach every reader, not just the module that validated it
The coach's validated reports (said, plan, step, result) were stored only where the chat module kept its own state, while the forms, the stage,
the dossier and the route map read only the forms. So the system "knew" she had stated the whole and a plan, yet asked for the whole again and
showed "no plan yet". Lessons:
- **Write each validated item once into the shared event log** (the same one the dossier and map read) with its source message, and derive every
  view from that log. A second "chat copy" of the record is the bug, not the fix.
- **Feed forms only as proposals:** fill an empty field, mark it «from chat — correct?», never overwrite her typed text, never refill a field the
  chat filled once (her edit wins). Commit stays her click.
- **One stage source = max(form stage, validated story stage)**; change the readers' source, not the old stage function many callers rely on.
- **Every event carries its owner** (which problem, by binding time or the problem's chat window); "the only live problem of the session" is not an owner.
- **Explicit markers beat inference for summary acts:** a "whole in one sentence" is recognised only from her explicit marker ("in one sentence: …"),
  never from `said:u` alone.
## Update 2026-10-19 — a correction follows the value's role, never rewrites a computed or refuted result
- **Same value is not same fact.** Match a copy by the value *in its role*: the members of a list share the list's trailing unit; a range bound («۱۰ تا ۲۰») is not the single value «۲۰»;
  the counted noun after a number («۸۰۰ کارتن») names it; masked digits («؟۴۸۷؟») match only masked digits; a word window stops at the next number (words after it belong to that number).
- **Never borrow a unit.** When she said a value without a unit («۱.۶ ارتفاع») and corrects it with a unit («۱۵۰ سانت»), the old unit is unknown — let the copy that wrote the unit
  («۱.۶ متر») say it, and convert from there.
- **Derived values become stale, not rewritten.** A result computed from the old datum («۱۰ × ۹ ÷ ۲ = ۴۵») cannot be fixed by number substitution; mark it stale with the reason and let the
  person recompute. Her own refuted guess/result is evidence of her work — "I misstated" (rewrite) differs from "my result was refuted" (keep «رد شد»).
- **A bare "yes" is ambiguous.** Apply a chat answer to an open copy question only when it names the field or says "change it" with exactly one question open.
- **Test the meaning, not a regex the bug can pass.** The round-22 assertion accepted the reordered «عروسی ۱۵ اسفنده برادرم مونده»; write the negative of the exact runner text.

## Update 2026-10-25 — every replacement path needs the same boundaries; derived values by verifiable arithmetic
- **One rule, every path.** The page's replacement respected number boundaries since round 22, but a second, older replacement path (the coach's fallback) did not — «۱» inside
  «۱.۷۵» again. When two modules rewrite the same records, grep for every raw `replace`/substring match and give them the same boundary rule.
- **Roles beyond units.** «۱۶ هفته» (a count of days) and «۱۵ اسفند» (a day of the month) are both "numbers"; give each a role (unit family, «بر» = divisor, a month name = day of
  month) and never pair different roles. When the model's report pairs two roles, take the same-role value from the person's own message («۱۸ هفته … نه ۱۶»).
- **An unspoken unit is recoverable from neighbours.** «۳.۲ متر طول، ۱.۸ عرض، ۱.۶ ارتفاع» ⇒ the 1.6 is metres; writing the corrected «۱۵۰» there without its unit reads as 150 m.
- **Derived numbers: compute, don't ask the model.** A number is stale when one arithmetic operation on the old value and an earlier number reproduces it; suggest the recomputed value
  only when every derivation agrees, and skip any number some derivation leaves unchanged (10÷10 = 8÷8). Mark, never rewrite — it is her text.
- **One user action, one result.** A multi-pair edit must run the downstream engine once with all pairs; per-pair runs overwrite the result and repeat shared lines.
- **Display one direction.** If change lines say «new (corrected ⇐ old)», asks must not draw the opposite arrow; give proposals a wording without an arrow.
- **Quote the user verbatim in reasons.** A helper that blanks quotes (to ignore quoted third parties) must not feed a "because she said …" line.

## Update 2026-10-25 (round 24, classify) — normalising must not erase the signal; a log lookup asks "does ANY entry cover both?"
- **Strip for display, detect on what was said.** Removing greetings and lead-ins makes a clean title, but a lead-in like «Problem: …» or «the teacher
  gave this question: …» was itself the evidence that a problem follows. Run the detector on the raw message too (or treat a removed lead-in that names
  the thing as a signal), and keep the raw text next to the cleaned one so later readers of the cleaned text can still ask the same question.
- **A predicate defined by subtraction needs something subtracted.** "Only a greeting" was coded as "the stripper leaves nothing" — silence («...»)
  also leaves nothing, and lost the whole coaching block. Require that the stripper actually removed a clause.
- **Matching against an accumulating log: test membership in every entry, not the first hit.** The post-check merged two question segments only when
  both matched the same page question, but the lookup returned the first page question with enough shared words; once the session log held an older
  question with overlapping vocabulary, the page's own two-sentence question split across two entries and was rejected as "two questions".
- **Single-turn tests hide state bugs — replay the real conversation.** The same reply passed in a fresh session and failed in turn 5. Replaying the
  runners' actual prompt sequence (saved per turn) on the previous build reproduced it exactly; the fixture for the red test is the log at that turn.
- **Mixed messages: the stronger kind wins in the direction of harm.** "I used X … and now I don't know what to do" is a stuck, not a use report —
  misreading stuck as report silently removes help; the reverse only asks once more. Likewise a percent is a confidence only when tied to a confidence
  word or answering "how sure are you?"; data percents never are.
## Update 2026-10-25 (round 24, today) — the page closes a record only from her own sentence, read at the right grain
- **Read negation per clause, not per message.** «میان‌ترم رو ۱۴ گرفتم، سر جلسه قفل نکردم» is a done-report; the «نکردم» belongs to another clause. Split at sentence
  punctuation, commas and «ولی/اما» before testing "done" vs "not done" — and keep the whole message as the quoted evidence.
- **An outcome needs her sentence, in the shapes people actually use.** Refuting in the same message after the guess («… = ۱۰۰. زیاد شد»), testing a no-number guess in the
  *immediately* next message, justifying («چون … پس … = ۲۵۰۰»), or concluding another number («درنمیاد … پس پنج تا»). Store the sentence with the verdict; never infer
  across unrelated messages (no link ⇒ stays "untested").
- **"Fulfilled" is what the turn did, not what she asked.** A later-request («… فردا») is a promise only when the same turn ran no write action; the promise text is her
  request — the assistant's question is context only when her message is a reply to it.
- **One decision, one place.** When a gate decides "refuse" and a later wrapper turns that into "kept", the reply pre-check still reads "refuse" and the model contradicts
  the page. Put the final decision in the gate both readers call.
- **A model date needs her time words.** Without them use a dateless follow-up («جلسهٔ بعد»); a relative day she said («تا شنبه‌ی بعد») is computed by the page clock.
## Update 2026-11-11 (round 25, correction) — "can be computed from" is not "was computed from"; propose only your own recomputation, otherwise ask
- **A closure over arithmetic coincidences is not a dependency.** "One operation on the old value and any earlier number gives this number" is true of most small
  numbers (her goal 8 = 16 ÷ 2, a list index 2 = 8 ÷ 4, a data percentage 10 = 20 − 10). Dependency needs *evidence in her own text*: the number stands in a result
  position (after «= / یعنی / پس / سهمِ هر نفر», before «رسید / شد», in an explaining parenthesis, or is a one-number result record) **and** its relation is identified.
- **Rank the evidence, let the best class decide.** Written expression that evaluates to the number → a word of the sentence that defines the formula («محیط», «مساحت»,
  «جفت») → one operation with a number of the same sentence → one operation with an earlier number. Run the weaker class only after the stronger ones reached a fixed
  point, or a coincidence found early (100 = 20 × 5) beats the written relation found later (10 × 10).
- **Role comes from position, not from a word list.** An unmarked number in the statement/data form is a given (goal, measurement, bound) and so is every later
  restatement; list indices, labels («گامِ ۳», «n=4»), years are never quantities; clock times and month days only subtract from their own kind.
- **Dimensions cut most coincidences cheaply.** Add/subtract only like units; a ratio of two like quantities cannot carry that unit; percent is ÷100; when the unit
  table has no unit, the noun after the number is its kind; a unit-less number inherits the unit of an equal number written with one; an old value without a unit
  takes the unit from a record that states it — if none does, no value is computed.
- **A proposed number must be the tool's own verified computation.** Show a new value only when every relation of the deciding class agrees and no operand is itself
  "possibly stale"; otherwise ask «was this computed from it?» with no number. A wrong confident proposal is worse than a question.
- **Set-asides follow the same basis rule.** A result/guess/verdict is set aside by a correction only if it rests on that value: not when the corrected value is a
  time or date, not when her own written computation of that number does not contain it, not when the kinds differ. Keep the old presumption only for "unknown".
- **Bank entries are user sentences: run them through the real validator.** Two entries failed only because the correction-cue check did not know «X ندارم، ۱۵ …».

## Update 2026-11-11 (round 25, story) — one conversation can hold several problems; a "result" is whole only if nothing is left

Three failures of one kind: the page had a single slot where the conversation had two things.

- **A label is not a state.** The model reported `result`, and every result moved the problem to look-back. A result is *whole* only when
  nothing is left: the person says in the same message what she still does not know, or the problem's own ledger (prior-work steps not yet
  correct, plan steps not yet done) still has work. Judge it in ONE function and let every reader (stage machine, story ledger, turn
  question) call it. Decide from her words and the ledger, never from a word-overlap threshold.
- **Focus must be able to move.** While a session was bound to an open problem, no message could introduce another one, so the second
  problem was filed as data of the first. Run the "is this a new problem?" check BEFORE every other prompt builder of the turn, so that
  all blocks of one prompt see the same problem. Every place that derives "the problem of this turn" (bound record, page in view, cached
  key) must honour the same decision; a fix in one of four places looks done and is not.
- **The boundary message belongs to both.** "The first is solved, the answer is 12. Another problem: …" carries a result of the old
  problem and the statement of the new one. Split it by sentence at the point where the new problem starts; attribute by position, and
  mark what you excluded so later readers (dossier, route) do not re-attribute it by timestamp.
- **Two readers, two stage sources** is the same bug again: when a second derived source appears (story ahead of the form), grep for
  every reader of the first one.

### How to Apply Elsewhere (this update)
1. For any "done/result/solved" signal ask "what would still be open?" and read that from the user's own message and the record's ledger.
2. When state is bound to "the current item", list every derivation of "current" and route them through one predicate.
3. Put scope-changing detection first in the pipeline; let later stages only read it.
4. For a message that closes one item and opens another, split at the opening sentence; keep an explicit exclusion mark on what you cut.

## Update 2026-11-11 (round 25, prior) — a ledger the model reports into is merged, never replaced; and the page asks its question before the model has reported

- **A report is a delta, the record is the ledger.** When a model reports structured state turn after turn (judged steps), storing "the latest report" as the record
  silently deletes everything the latest report did not repeat: her confirmations, a waiting step, the still-wrong step. Key every reported item (its number, or the same
  quote) into ONE persistent ledger; a new item is appended only when the message itself qualifies (the opening, or she names it her earlier work); unmatched items on
  ordinary turns are ignored. Recompute every derived field (resume point, dependency marks, stage, summary) from the ledger after each change — never carry them over.
- **The turn question is built before the reply, so read the message yourself.** A contract that says "the model reports X, then the page asks about X" produces the wrong
  question on the very turn that matters, because the prompt is assembled before the report exists. Give the page a pure reader of her message (opening with her own worked
  step, dispute of a verdict, acceptance, a fix it can check itself) and use the SAME reader before the reply (to choose the turn instruction) and after it (to record).
- **Per-item replies need per-clause reading.** «گامِ ۳ را قبول ندارم، چون … ولی گامِ ۴ را قبول دارم» is two states. Split on sentence ends and «ولی/اما», read each
  clause's own polarity and step number; a leading «نه» decides nothing by itself («نه، بس نیست!» answers another question; «نه نه، درست میگی» is acceptance).
- **Her fix lands only when the page's own check agrees.** If the step is computable, a "validated" model report is not enough: the page re-evaluates the new text against
  what it computed for the old one; disagreement leaves the step as it was, shows the mismatch without the right value, and keeps the question.
- **A question about a state must expire with the state.** «به چه دلیل؟» for a rejected verdict is asked once; a re-check (the model's report for that step, or the page's
  own recomputation) writes its result on the record and ends it; a repeat without a new reason shows the recorded evidence instead of opening a new dispute.
- **Coach-facing text and person-facing text are two fields from the start.** One line used for both the prompt and the event log leaks «don't give the answer away» and
  the answer itself to the person. Build the person line from the person field; pass a flag for the coach variant; test every surface that renders the log.
- **A reader that the gate filters is a reader that the screen needs.** The mind card ignored events whose source it did not list; the events existed and were never shown.
  When adding an event source, grep every consumer's source filter.

## Update 2026-11-11 (round 25, today) — a judgment must find the record it judges; a date is read, shown and confirmed, never defaulted

**What happened.** (1) A prediction made in chat and later judged through another path (a practice log) became two records: the judging path
only searched records already linked to its own container, so it created a fresh one and the original stayed open in the daily list. The
sentence that judged a prediction («پس پیش‌بینیم غلط بود») was itself booked as a new prediction, because the trigger word was matched
without asking what the sentence does. (2) A plan with no time words got a default date (+7 days); a prediction whose date the model's
quote had dropped took the date of an unrelated open plan. (3) A weekday named on that same weekday is ambiguous and was silently resolved.

**Rules.**
- Before a path creates a record for an outcome, it searches every place the same thing may already live (unlinked records from the same
  conversation first) and, on a hit, links instead of creating. "One thing, one record" is a search rule at every writer, not a display rule.
- A sentence that contains a trigger word is classified by what it does (states, judges, asks, hedges) before anything is booked.
- A date comes only from her own sentence. No fallback number. If the sentence is ambiguous, the page asks once and books her answer; if a
  dated commitment has no record, the page shows the sentence with the date it read and books it on her yes. Unanswered ⇒ nothing is booked.
- When the model's quote is shorter than her sentence, read the missing part (date, confidence) from her own sentence that contains the quote
  — never from a neighbouring record.
- An outcome needs a test. A claim she only argued for keeps the status "not tested" and shows her reason beside it; do not upgrade it.

## How to Apply Elsewhere (round 25 addendum)
- For every "create" in an event handler, list the other writers of the same entity and make the handler look in their output first.
- Replace any `else default_date` branch with "ask once" plus a stored pending question that the next user message answers.
- Compare pending answers by message identity, not by timestamp order (two events can share a millisecond in tests and in fast replies).

## Update 2026-11-12 (round 26, prior) — one judge per fact; read a reply against the state it answers; when undecidable, ask
**Challenge.** A validated ledger of the person's own steps accepted her correction only if "the page's check agrees". Three things went wrong at once.
(1) The agreement was computed by two readers — the authoritative arithmetic engine and a second, lighter pattern kept for a side job (matching "the same
calculation with a new number"). The light one misread chains (`a = b = c` as `a = first number of b`) and did not know `≈`; its false "wrong" vetoed the
engine's "right", so correct work was refused while the same page showed the same numbers as checked. (2) Replies to verdicts were read by words alone:
"step 4 looks wrong to me" was an acceptance whatever the verdict was, a quoted "I don't accept" inside a take-back was a new rejection, and a clause
"I accept step 4 and step 3 not" gave both steps the first polarity. (3) A model-validated result was booked as her fix of whatever step had been asked,
with no link to that step.

**Resolution.** One judge per fact: the engine decides; the light reader only matches and is the fallback where the engine read nothing (and it was made
correct for chains anyway). A reply is read **relative to the verdict of the step it names** ("it is wrong" on a ✓ is a dispute, on a ✗ an acceptance), per
named step even inside one clause, with quoted spans treated as mentions; a take-back is only of her own open rejection and restores the pre-dispute state
with history; taking back an acceptance is a new dispute. A result becomes "her fix" only when it is about that step (same calculation or the page's own
value; for non-numeric steps shared content) and the turn carries no open guess. Where the reading cannot decide (a "why do you say …?" that fits two steps)
the page asks "which step?" instead of guessing.

**How to Apply Elsewhere.**
- When two validators can both veto, list them; make exactly one authoritative per fact and demote the other to a matcher or a fallback. A side-reader
  written for convenience will sooner or later contradict the real one — and the user sees "right" and "refused" on the same screen.
- Never classify a reply by its words alone when it answers a stated position: compute polarity from (stated judgement × current state).
- Strip quoted spans before polarity detection; a quoted phrase is being talked about, not said.
- For every "book X as the answer to the pending question" shortcut, require evidence that X is about that question; otherwise leave the question pending.
- Pair every positive reading with its look-alike negative in the same test ("not yet" vs "not", "kept for later" vs "set aside", a memory vs a present doubt).
## Update 2026-11-12 (round 26, today) — a confirmation gate sits on the record, not on one writer; a pending question is state

**What happened.** Round 25 added "show the date the page read and book it on her yes" — but only for dated sentences that no other
writer had recorded. The two other writers of the same record kept their old path: a plan date reported by the model and a `deadline`
action went straight into the store, so the rule held exactly where it mattered least. The same round's question was dropped when the
next message was not an answer, and «باشه» was not accepted, so real conversations (where the assistant asks its own question in the
same turn) lost the date without a word. Separately, the date reader matched weekday names without word boundaries after it had removed
the spaces («جلسه شنبه» ⇒ «سه‌شنبه»), and "is this her commitment?" was tested on the whole sentence with a verb pattern that also
matched nouns («برادرم»), so a retracted day, a brother's schedule and a puzzle's name all got a date question.

**Rules.**
- A validation gate belongs to the record it protects. List every writer of that record (her words, the model's report, the model's
  action, a correction, a page form) and route each through the same "pending ⇒ yes ⇒ book" step, or name it as an exception with its
  reason. A gate on one writer is a bypass on the others.
- When two reports of one thing arrive in one turn (a plan and its follow-up reminder, her sentence and the model's action), they join
  one question. One commitment, one question, linked records that close together.
- When the model's value and the page's reading of her own words disagree, her words win; when her words carry several candidates the
  model's report only chooses among them; a value that is in nobody's words is neither booked nor asked.
- A pending question is state with a life cycle: asked ⇒ answered | declined | corrected | still waiting. "Still waiting" is said once,
  stays visible where the result would have appeared, and is answerable there. Never let it lapse silently.
- Read a reply to a pending question by what it does: a plain yes (nothing else in its first sentence), a no, the same value repeated,
  a different value (drop the old one, ask the new one for the same item), or an answer to somebody else's question (keep waiting).
  A bare "yes" several turns later is not an answer; "yes, that date is right" is.
- Tokenise before matching: join a prefix to a stem only when the prefix starts a word. Test on the pair that breaks it.
- "Her own future action" is a property of the clause that holds the date, not of the sentence: past tense, reported speech, another
  person's subject, a negated value, and a token that is part of the problem's own wording each disqualify that clause.
- A stated attribute identifies the record (a stated confidence names the forecast). A verdict never lands on a record whose stated
  attribute differs; if nothing identifies the record, ask which. Verdicts are reversible, with the previous verdict kept as history.
- Reproduce before fixing: one reported defect of this family did not reproduce with the reporter's own inputs and was left alone.

## How to Apply Elsewhere (round 26 addendum)
- Grep for every assignment to the protected field; each hit is either routed through the gate or documented as an exception.
- Old tests that assumed the ungated behaviour: answer the pending question through the product's own path (here the row's button in
  the Today list) instead of adding a test-only bypass flag; change an assertion only where the decision replaced the behaviour.
- A fixture whose sentence and reported value disagree («… ۲۰ آبانه» with a date twenty days ahead) was harmless while the report won;
  once the user's words win, make the fixture consistent rather than weakening the rule.
- Keep the question's identity (which message asked it) on the pending record, and stamp the booked record's source with the message
  that made the commitment, not the message that said yes — later corrections look for the commitment.
- (2026-11-15) An ambiguous reading should carry its candidates, not a default plus an "ambiguous" flag whose alternative is implied
  by one hard-wired rule («today or a week later»). When new ambiguities arrived («next Friday» said on a Sunday; «the weekend» =
  Thursday or Friday) the hard-wired alternative was wrong for both; storing `opts: [a, b]` on the pending item let the question text,
  the answer reader and the buttons all follow the same two dates, with the old rule as the fallback when no options are stored.
## Update 2026-11-12 — one judgement, positive evidence, and "which thing is this about"
Round 26 of the same tour showed two more forms of the same failure.

- **Two judges for one fact.** The ledger decided "this result is the whole answer" by positive evidence (the verb or counted noun of her own
  unknown, a closing phrase, the last plan step). The stage decided the same fact by exclusion: every reported result that was not proved
  intermediate moved the problem to look-back. Four scenarios went to look-back on a remainder, an estimate of a datum, a refuted test and one
  branch of two. In all four the model itself had NOT reported the look-back stage. Rule: one function answers the question for every caller;
  it accepts the page's own positive evidence, or the model's report when no page evidence contradicts it — never "not disproved".
- **A counter word is not the quantity.** "چند تا اتوبوس؟" was answered by any "N تا". Match the counted noun, not the classifier.
- **"The current object" is not "the object she is talking about".** With several problems in one conversation every writer filed under the
  bound problem. The fix is a single focus decision before any block is built: an explicit naming frame plus a title/statement word binds the
  turn; two candidates or an unknown name ⇒ ask and record nothing; a shared word without a frame does nothing. Stamp the binding at her
  message time, because records of that message carry the message time, not the time the prompt was built.
- **A record made before its owner existed has no owner.** A plan said while the problem was only a chat problem belonged to nobody and was
  therefore shown under everybody. Ownership must be answerable for every time (bound object, window of the chat object that later became
  the registered one, boundary inside the message that created a new object); "no owner" is shown only where there is exactly one candidate.
- **"Closed" has one source.** Three surfaces read a raw state field and said "solved" while the page's own closure said "in review".

## How to Apply Elsewhere (round 26 addendum)
- Grep for every place that decides the same fact; keep one function and make the others call it.
- When matching an answer to a question, drop classifiers and auxiliaries from both sides before comparing.
- Before attributing an event of a turn, ask "which object did she name?"; make that a function with three outcomes: bind, ask, nothing.
- For every list that filters by owner, test the case "owner unknown" explicitly — it must not mean "everyone".
- A name inside a comparison («like that other one») is a reference, not a switch: strip comparison frames before deciding focus, and if
  the rest of the message carries a datum whose owner the text does not decide, ask instead of filing it under either object.
## Update 2026-11-15 — a correction must follow dependency, not equal digits; and reproduce with the runner's own turns

- **Identity of a quantity is value + unit + role.** When a person corrects a number, an equal number elsewhere is not "the same datum" unless the
  page can show it: same unit family (with conversion — a value written in another unit is compared in its own unit), same time rate («per day» is
  not «per minute»), not an independently computed result, not a measured value. Each check removed a real false alarm.
- **Follow only written dependency.** A number is stale when the person's own writing derives it from the corrected value: an expression, a unit
  conversion, a rounding of a result, a named difference list, or a chain of results she wrote in the same message. Anything else is asked.
- **Never mark half of a chain.** If one operand of a written relation depends on the corrected value through a path the page cannot see, the
  recomputed value would be stated as exact and be wrong. Ask instead (the page's own exact recomputation, or nothing).
- **One voice.** The person and the model must be told the same list of what went stale — build both from one engine result.
- **Reproduce agent-tour defects by replay.** Store each runner's control steps and the recorded model replies, freeze the page clock on the run's
  day, and pair each recorded reply with the call by the content of its "fresh turn" (not by call index), so a fix that adds or removes a model
  call still gets the right reply. Map generated ids by creation order. A fixture that lacks the defect's turn is reported, not faked.

### How to Apply Elsewhere
When a user edits a value that other records were computed from, keep a dependency graph from what the user actually wrote (expressions,
conversions, roundings) and use it for marking, proposals and the assistant's summary alike; treat unit, rate and provenance as part of a value's
identity; and when the graph has a hole, ask rather than recompute.

## Update 2026-11-15 (round 27) — dependency has a time axis; a proposal is a recomputation, never an inference

- **Writing order is the cheapest dependency test.** A number written *before* the person ever stated a datum cannot be built on it, and a
  number written *in or after* the correcting message was written with the new value. Give every record the time of the message it came
  from (or its own form time) and most equal-digit false positives disappear without any word heuristics.
- **An edit is her own verdict.** When she edits a bubble and leaves another occurrence of the same digit untouched, that occurrence is not the
  datum she changed. Use the changed spans of the edit, not the digits.
- **Units are implied by what she wrote next to the number:** an operand of a sum carries the sum's unit; «۲۵ سانته، ۲۵ ÷ ۴» restates the
  same quantity; a magnitude word («میلیون») is part of the value. A product changes dimension, so never infer an operand's unit from a product.
- **Propose only what you can recompute from her written expression.** Parse what she wrote first (a square, a root, «A×B (C)») so the exact
  relation answers before any inferred one; an irrational result is shown exactly and approximately («√۲۰۸ ≈ ۱۴٫۴۲»); a rounding to
  her digits is labelled «≈»; an operand already stale from an earlier correction enters the recomputation with its own new value.
- **Over-tightening is a regression too:** making every inferred relation "ask only", and later dropping the cross-sentence tier, broke
  earlier banks whose relations («۱۲ نفر … هر نفر ۳ تا، یعنی ۳۶»; «… میشه ۱۶٫۸ … پس ۲٫۱ لیتر») are her own writing. Narrow by evidence of
  the datum (writing order, units, the edit's spans), not by deleting a tier; keep the old banks in the loop.
- **A trailing `//` comment can swallow code.** Inserting a line before a statement that continued on the same physical line, then commenting
  the inserted line, commented out the rest of that statement (a unit-preserving rule) — the gate caught it as «۶۰ متره مربعه». After a
  scripted insertion, diff the touched line against the base.
## Update 2026-11-15 — a "yes" belongs to one question; a stored sentence is never re-read against a new today
- A confirmation word answers the newest question the page asked under its last reply, wherever it stands in the message («…، بله، لطفاً فردا …»);
  older unanswered questions need an explicit reference ("the date is right", a button, or restating the same act). Otherwise a yes meant for the
  assistant's other question silently books a stale date.
- Relative dates are facts about the moment they were said. Store the anchor day with the question and never recompute "tomorrow" from a later
  today; a question closes when its day ends or when the user reports the act done — it is never re-asked with a shifted (or next-year) date.
- An edit turn that quotes the old text is not an answer: re-derive from the corrected text, close the old question as "replaced" (keep history),
  and ask once for the new day. A negated day is excluded everywhere (booking, offers, answers to other questions).

### How to Apply Elsewhere
Bind every confirmation to exactly one pending question (the newest under the last reply); keep the anchor time of every relative expression and
never re-evaluate stored text against a new clock; close stale questions instead of re-deriving them; treat edit/correction turns as data changes
that replace questions, never as answers.
## Update 2026-11-15 (tour 1 round 27, «story»)
- **A short name is a title word, never any statement word.** Binding a message to a problem by a bare word at its head («مهره‌ها رو …») must match only the problem's *title*, only a word unique to one problem, and never a time/general word («هفته»، «داده»، «نتیجه»). Matching the statement bound «مهم‌ترین داده:» to a problem that said «دست داده», and «یه هفته گذشت:» to «… هفته‌ای دو بار».
- **Drop the clipped tail of a display title before tokenising it.** A title shortened for display («… تو یه مه…») yields a fragment token («مه») that equals the stem of unrelated words («مهم» ⇒ «مه»).
- **One record, two states:** when a record must exist at once but gains a field later (a 🎯 before its date), keep a separate pointer for the incomplete state (`fc0`) so every old check of «complete» (`fc`) keeps its meaning, and route every creation through one function that reuses the incomplete record.
## Update 2026-11-15 (round 27, loop) — a question the page SHOWED is a question; pick the best by inclusion, not by counting

- **Shown, not only asked.** The page posted «❓ … A or B?» in the chat and in Today, but read her answer only once the coach had made it
  "this turn's question" (a key set at prompt time). Her very next message — «it's the "workshop" one» — fell through, three groups saw it.
  Rule: a question the page displayed to the person is pending from the moment it was displayed. Her next message answers it when it names
  or ordinal-points to a candidate; a bare yes/no answers it only if that question was the newest thing she saw before replying.
- **Best by inclusion.** "Two shared words each ⇒ tie" asked about an obvious winner. Without inventing a threshold: candidate X is the clear
  best when it covers every word of HER step that each rival covers, and its own description (its name removed) strictly contains each
  rival's overlap with the need. Identical descriptions never dominate each other ⇒ a real tie stays a question; a word that only sits in
  one candidate's NAME (often copied from the sheet title) does not break a tie.
- **Zero weight ≠ nothing came.** Frame words ("system", "sheet", "problem") carry zero weight for "arrived", but a candidate the reply
  NAMED and that shares only those words is still a candidate: ask, do not reject as "no shared word".
- **Every input gets one visible outcome.** When two replies are read in one sweep, the losers are named in the arrival's record (not offered in the chat); a later «no»
  that names a loser rejects that one, never the tool that arrived.
- **Reproduce with the runner's own state, not a tidy fixture.** The after-closure case only failed once the session also carried the
  chat-problem statement of the closed problem (as the real run did); a clean bound session passed and would have hidden it.

### How to Apply Elsewhere
When a UI shows a question, record "shown at" and treat the next user turn as a candidate answer, gated by explicit reference (name,
ordinal) unless it is the newest question; prefer set inclusion over count thresholds for "clearly best"; give every incoming item one
visible outcome; build reproductions from the logged state, including state that looks irrelevant.

## Update 2026-11-16 (round 27b, «history») — a derived history speaks with the record's voice, and a misfiled line moves, never vanishes
A history view (the 📜 dossier) that is assembled from several writers drifts into "two voices": the coach's verdict next to a line the page
judged ✗, a header taken from the model's `{frag, fix}` report although the page applied a different change, a mind-card "+" the mind card
itself never counted, and one sentence shown three times under three kinds (plan, guess, ledger step) because three writers each logged it.
What fixed it, as one rule: **every line of the derived view takes its verdict, kind and wording from the one record that owns the fact** —
the arithmetic engine's own check beside her line; the ledger step's kind for any sentence the ledger quotes; the applied change (not the
report) as the header of a correction; the mind model's own act list for "+/−". Duplicates are merged by sentence identity (normalised
containment of ≥ 12 characters), never by shared words. A line filed under the wrong item is **moved with its record** and the original stays
as a history note ("moved ⇒ X"), so the move is reversible and nothing is deleted.

### How to Apply Elsewhere
For any timeline/audit view built from several producers: render each line from the owning record (recompute, do not copy a second
producer's label); merge by identity of the underlying sentence/record, not by keyword overlap; derive headers from what was applied, not
from what was requested; give "misfiled" a move+undo that keeps the original as history; and add a look-alike negative for every merge rule
(two genuinely different items must stay two).
## Update 2026-11-16 (round 27B, leftovers) — one record change, one function: corrections of a booked date
**What happened.** A person had booked «Friday» with her own yes, then corrected it («Thursday, not Friday», or a ✏️ on the bubble). Three code paths
reacted to the same correction: the correction applier moved the date and wrote a history line, the page's own ✏️ replay moved it again with its own
history line, and the date-ask engine then closed the (already moved) record and asked again. One correction ⇒ two or three history lines, and on the
✏️ path a day was booked without her yes before being asked.

**Rule.** Every path that changes the date of a booked record calls ONE function, which decides the mode (an edited message ⇒ close as «replaced» and
ask once; her chat correction that names the new day ⇒ move once), writes exactly one history line, and leaves nothing for a later path to do (the
record is closed or already on the new date). The old per-path code is quarantined, not deleted.

### How to Apply Elsewhere
When several handlers can observe the same user event (a reported correction, an edit replay, a scheduler pass), route every mutation of a shared record
through a single idempotent function whose effects make the record's state answer «already done» to the next handler; test it by counting history
lines after one event, not just by checking the final value.

## Update 2026-11-16 — a shape field dropped on one path, and a report that contradicts the turn itself (Pólya round 28, «dates»)
Two date defects of round 28 were not in the reader but on the way from the reader to the record. (1) The date reader marked «بعد از عید» as
`free` (no day; ask «کدام روز؟»), but the path that stores an ambiguous day on a MODEL-REPORTED plan kept only `wd`/`opts` and filled an empty weekday
with a default («جمعه»); the ask later built from the plan fell into the «today is Friday» template. Unit tests that called the reader directly, or
sent her sentence without a model plan action, were green; only the runners' recorded model replies took the broken path. (2) The model reported
`plan` and `plan_done` for the same plan in one turn; the page accepted both and the plan was «done» at birth.

### How to Apply Elsewhere
When a value object is copied between layers (reader ⇒ stored record ⇒ re-built request), copy its whole shape through one helper rather than
picking fields at each site, and never default a missing discriminator to a plausible value. Test with the real upstream payloads (recorded model
replies through the real harness), not only with the reader's input. And reject model reports that contradict the page's own clock of the same
turn (a record cannot be created and completed in the same step).

## Update 2026-11-17 — a verdict covers only what was read (Pólya R29 «story»)
A validator that reads part of an input must not stamp the whole input. The page wrote one ✓ for a whole sentence whenever its arithmetic reader had read *some* calculation in it — so a wrong clause the reader never saw («نصفش هم میشه ۱ میلیون و ۳۰۰») looked verified (S1). Fix: segment the input into the units the user means (clauses), mark each unit the reader covered by its recorded position, and give every unit with a claim but no coverage an explicit «unchecked» mark beside it. The extra reader only adds «unchecked»; it never judges (one judge). The same shape fixed duplicate filing: two writers (model report and page reader) filing per sentence vs per clause; and a dependency ask that read dependencies from display text that only existed after a correction — read the record, not its rendering.

### How to Apply Elsewhere
Any validation badge (✓/✗/score) must carry the scope it covers. When a checker returns positions, test coverage by span overlap, and render uncovered claims as «not checked» next to themselves rather than inheriting the badge of their neighbours. Derive relations (dependencies, ownership) from the stored model, never from strings the UI happens to print. Check every new rule against look-alike sentences from real transcripts before shipping it.

## Update 2026-11-18 — a missing report is not an empty answer; "contains the new number" is not "redoes the step" (Pólya R30 «prior»)
Three lessons from the prior-work ledger. (1) The page itself decided that a message carried worked steps and asked the model for a `prior` report; when the model omitted it, the page built nothing — the person's three numbered steps simply vanished. If the page is the judge that asked, the page must also be able to build the record from the message itself, validating only what it can (engine-read arithmetic ✓/✗, everything else "not checked"). (2) A stale step accepted as its "redo" any calculation that contained one of the new values: «۲۲ ÷ ۷ ≈ ۳ روز» replaced «۲۰ × ۱٫۱۲ = ۲۲٫۴» because 22 was the step's new input. A redo is the same computation: the step's new result, or the new input together with the step's own other operand. (3) A corrected step stored the whole message («نه، ۲۷٫۵ نیست. منظورم طول بود: …»); store the span that carries the claim, keep the whole text as provenance.

### How to Apply Elsewhere
- When the validator is also the component that requested a report, give it a fallback builder from raw input — absence of the report must degrade to "built by the page, partially checked", never to "nothing happened".
- Match an update to a record by the record's own structure (same operation / same operands), never by sharing one token with it; write the negative look-alike (a new calculation that reuses the number) next to the positive.
- Store the minimal claim span as the record's text and keep the full utterance separately; strip only meta lead-ins, keep item labels.
- Attribution boundaries (another person's words) must be applied on every path that can write the user's record, not only on the main one.
## Update 2026-11-18 — when the page stops waiting for the model, downstream contracts fire (Pólya R30 «story»)
The page left a verdict at «maybe» whenever the model did not quote the user's own check message, even when that message was right there in the conversation. Letting the page find the check itself (≥ 2 meaningful words of the reported check, outside the problem statement) fixed the verdict — and a whole-scenario replay then showed a second-order effect: a now-«verified» verdict that rested on a datum the user later corrected was superseded, and the existing "re-check with the corrected value" question stayed the turn question for nine turns while she talked about other things. Nothing in the changed function was wrong; a stronger, correct state reached a contract that had only ever seen weaker states.

### How to Apply Elsewhere
When you make the validator assert *more* (a stronger state, more often), replay whole real sessions turn by turn, not just the target turn, and list every downstream rule keyed on that state. A late, more precise report from the model must still be able to replace the validator's own find (keep a `by` field such as `page` vs `model` so the upgrade path stays open).

## Update 2026-12-18 — one arbiter for every pending question, not one reader per asker (Pólya R31 «answer», C208)
Seven subsystems each asked the person something (rounding, a tool fit, prior-step verdicts, a date, a forecast outcome, a diagnostic,
a re-check) and each bound her next short reply to ITS question. «نه، گامِ ۲ درسته…» (a dispute of step 2) became "no, I did not round"
on another line; «اگه این به کارم نمیاد، صبر می‌کنم» became "yes, this tool arrived"; a bare «آره» to a date ask accepted every prior
verdict. Fixing each reader would never end: the root is that no one owned the question "which pending question is this reply for?".
The fix is a single arbiter: every asker registers a provider (kind, id, asked-in-the-last-turn, `named(t)`), the arbiter decides once
per message before any consumer closes its own question (named question wins; a bare or leading yes/no goes to the ONE kind asked in
the page's last turn; two kinds ⇒ the page asks «کدام؟»; a conditional clause or a stuck report answers nothing), and consumers
only bind when the arbiter says the reply is theirs. Vetoing only the BINDING matters: the first version skipped a whole date reader
and also silenced its «still unanswered» bookkeeping — the whole-tour diff showed the lapse line moving 14 turns.

### How to Apply Elsewhere
When several features each ask the user short questions in one conversation, register every question with its object and let ONE
reader route the reply (name ⇒ that question; bare yes/no ⇒ only if exactly one was asked last; else ask which). Wrap or gate the
existing readers instead of rewriting them, veto only their binding step, compute the routing once per message before any reader
mutates state, and prove it with a replay of whole real sessions where a change anywhere downstream is listed and explained. Then run the old sentence banks too: the session replay found six side effects, but eight more (a bare «ثبتش کن» alone, a «هیچ‌کدوم» to a tie, a «همون اولی» reading pick, a question-form attempt «یعنی …؟», a verdict question the coach never re-worded) only appeared in the synthetic banks — the two proofs see different shapes.
## Update 2026-12-19 — the model's own label is the record's identity; a verified fix must reach THAT record (Pólya R31 «prior»)
A person corrected two steps of her worked solution in one message; the model reported both fixes correctly but gave no step number, only the short step NAMES it had itself assigned in its first report («انرژی», «وزن‌ها»). The page matched report items to ledger steps only by number, identical quote, or a «step N:» label, so the fixes found no step and were dropped: the page showed her corrected step as «✗ wrong» and kept resuming from it for the rest of the session — her correct work marked wrong, both to her and to the coach. Three related lessons: (1) the identity the model assigned to a record (its step name) is a valid key for its later reports about that record, as long as it is unique and the page verifies the content (shared word with that record, or the record's corrected value) — the verdict of the new text still comes only from the page's engine; (2) a containment match ("this quote contains that record's text") must skip records the same report already bound, or two items collapse onto one; (3) when a base record is fixed, every record that declared a dependency on it is stale even if the old numbers do not reappear verbatim (40 % vs 0.4) — the declared dependency, not digit overlap, is the relation. A fourth, smaller one: a unit word after a number («ساعت» in «4.5 h») is not evidence that two sentences talk about the same thing.

### How to Apply Elsewhere
- Give records a stable identity at creation (an id or the reporter's own label) and accept later updates keyed on it; verify with content, never trust the key alone, and refuse when the key is ambiguous (two records with the same label).
- In one batch of updates, each target record is bound once; containment/fuzzy matching runs only over still-unbound records, and an exact identity match beats a fuzzy one.
- Propagate staleness along the recorded dependency graph, not by searching for the old literal in dependants.
- Exclude units and other generic tokens from "shares a word" relevance tests on numeric records.
- After moving a pointer forward (here: the resume point), replay whole sessions: the next record it now points at may be linked by weaker rules that were never exercised.

## Update 2026-12-19 — "covered" is a property of the whole sentence, not of one record; the person's own label decides the class (Pólya R31 «file»)
- **Challenge.** A fallback importer filed a sentence as new data unless ONE already-filed record of the same message contained all its numbers. When the primary reader had split the sentence into clauses (one record per clause), no single record covered it, so the whole sentence came back beside its pieces — 13 runs of one scenario family failed on that alone. Her own labels ("unknowns:", "condition:") were ignored, so any sentence with a quantity became "data"; a forecast the page had just booked was filed as data too; a reply to the page's own question ("the 15th is right", "65 percent.") became data.
- **What worked.** Coverage by clause against the union of the message's records: a sentence any of whose clauses is already filed is never re-filed whole, only its uncovered clauses. The label at the start of her sentence decides the class (a new record kind for her sub-unknowns, so the destination/goal logic that reads the main unknown is untouched). What the page itself already recorded this turn (a booked forecast) is the authority — no second guess from wording. A reply is classified as an answer only when the page's last turn asked something AND the clause is a confirmation, a single bare quantity naming no quantity, a forecast outcome, or a day-of-month.
- **What bit us.** Two look-alikes surfaced only in the whole-tour turn diff, not in unit tests: "a bare quantity" first matched a multi-number calculation (dropping a ✓ line), and "day of month" first matched any month name ("the Mehr exam averaged 12"). Moving an inference clause ("so about 30 a year") from data to "calculation" silently overwrote another calculation record of the same message — reverted.

### How to Apply Elsewhere
1. When two readers file pieces of the same input, decide "already covered" over the union of everything filed from that input, at the granularity the first reader split it — never per record.
2. Let explicit user labels pick the bucket; give a new bucket its own kind rather than reusing one that other logic treats as primary.
3. Prefer the page's own already-made record over re-detecting the same thing from text.
4. Gate "this is an answer to us" on both: we actually asked, and the reply has an answer shape; keep each shape narrow (single quantity, adjacent day+month).
5. Run the whole recorded-session diff after every heuristic change; list every changed line as intended or side effect before merging.

## Update 2026-12-20 — the drift back to patterns, and how to stop it

**What happened:** over many fix rounds, each fixer had to close a named defect «with page proof». The fastest way to do that was to add a word or digit pattern on the page that reads the user's sentence and stores its meaning. Each pattern passed its own test, but the next round's new phrasings broke it. Strict scenario passes stayed flat for four rounds, and the token cost was large. The rule «the model judges meaning, the page verifies» was written down, but nobody enforced it at review time.

**How to Apply Elsewhere:**
1. Put the rule in every fixer brief AND in the reviewer's checklist. For each change, ask: «does the page now decide meaning and store it?» If yes, quarantine the change.
2. Ask the model for a short structured report (a few fields), so cheap, weak and local coach models can produce it. The page checks it against its own records and asks the user when it does not fit. A weak model then costs an extra question, never a wrong record.
3. Measure every model-dependent feature with at least one real weaker model, not only with the strong model used to build the system.
4. Add a stop rule: if the strict pass count does not rise for two rounds, stop and re-examine the method before spending more.

## Update 2026-12-20 — when the page cannot rank candidates, it names them all; the answer binds to what she names (Pólya R31 «loop»)
A "does this new tool answer your waiting step?" loop had three silent picks. (1) Two newly built tools arrived, neither clearly fitting;
the page asked only about the one with more shared words — a word count choosing between two unclear candidates is an invented threshold.
(2) She then described the OTHER tool in her own words and the model reported «fit: true» with her quote; the page applied that to the
tool it had asked about, because the report carried only yes/no, not which tool. (3) She later named a third, never-asked candidate
by a distinct word of its name, and the page recorded nothing. The fix: when no candidate is clear, ask naming every candidate that
shares any need word (and label it "came along", not "tied"); read the model's quote with the same name-matcher the page uses for her
own replies, so the quote decides which candidate a «yes» means; widen the candidate set to everything relevant that arrived for the same
need, so naming an un-asked candidate is still a pick. Two smaller lessons from the same loop: a negation that is part of a candidate's
own name («… past behaviour, not opinion») is not a rejection; and a post-hoc reply checker must not flag a claim that another action in
the same reply backs («I registered it» beside the register action) or a quote the page itself gave one turn earlier.

### How to Apply Elsewhere
- If your validator cannot order candidates without a made-up metric, present all of them and let the person choose; never ask about
  one silently.
- A model's "yes" without an object is half a report: make the page resolve the object from the model's quoted evidence with the same
  matcher it uses for direct replies.
- Let a person's explicit choice reach any relevant candidate, not only the ones in the current question.
- Text the page writes about "where to click" must be computed from the page's current state, never a fixed string.


## Update 2026-12-20 — a stage change needs the page's own evidence of an answer AND a check (Pólya R31 «stage», C209)
Three runs showed «solved — look back» after messages that were not answers: a teacher reporting «two students gave ideas», a researcher's hypothesis ending «done!», and «so my assumption was wrong and the ambiguity is resolved». Each passed because a lexical cue stood in for the answer: «حل شد» in «ابهامم هم حل شد», «تموم شد», the unknown's verb found inside a question she was QUOTING, or the model's own phase report alone. A fourth run marked a correct, self-checked guess «refuted» because the guess was compared with the result of ANOTHER problem in the same chat. The fix keeps the model's report as a claim and lets the stage move only when the page sees (a) a result that answers the recorded unknown, judged on her own words outside quotes and not when the sentence is a clarified assumption or her hypothesis, and (b) separately, a check by her or by the page before it says «solved». Every judge of an outcome is scoped to the same problem.

### How to Apply Elsewhere
- Separate "an answer exists" from "the answer was verified"; label the state by the weaker of the two you can prove.
- Strip quoted speech before keyword or verb matching on a user's text — quotes are someone else's words.
- A keyword that names its own subject («the ambiguity is resolved») is about that subject, not the task.
- When a record can be judged by later evidence, scope the evidence to the same task id before comparing values; allow a weak source to confirm but never to refute.
- Bisect a regression against the previous release before fixing: here the suspected recent change was innocent and the cause was three rounds older.

## Update 2026-12-20 — integrating fixer branches under the rule: quarantine by flag, and keep the tests honest both ways (Pólya R31 integration)
- **Challenge.** Six fixer branches had to land together, but an audit ruled that some of their changes let the page guess meaning from words and store it. Deleting them loses proven work; leaving them in breaks the rule; leaving their tests red hides every other regression.
- **What worked.** Each ruled-out change stays in the code behind one named flag (default off) that only switches its store path; asks the change added stay on. Each test case of such behaviour runs twice: flag on ⇒ must pass (the kept code still works when the proper model report later drives it), flag off ⇒ must fail (the defect is honestly reopened). Flags are read at call time (a regex constant is wrapped), and a test hook presets them before load for whole-session replays.
- **What bit us.** Merge interactions appear only in the whole suite: a static harness rule tripped on a test from another routine, and an old bank regressed from a change the audit had kept (found by bisecting merge by merge). A stale expectation in one fixer's test came from another fixer's wording change. Several flag pairs depend on each other (a "close" path needs another flag's verb reader) — the "flag on" run reveals this.

### How to Apply Elsewhere
1. Quarantine = flag + record (what, where, why, reopened ids), never deletion; keep the asks.
2. Turn every test of quarantined behaviour into a two-sided check (on ⇒ pass, off ⇒ fail) rather than deleting or skipping it.
3. Make flags runtime-readable and presettable, so replays and unit tests can exercise both states.
4. After merging several branches, run the whole suite once and bisect any red old bank by merge commit before blaming a quarantine.

## Update 2026-12-20 — ending a wording-gate treadmill: the model report decides, the gate may only turn an accept into one closed question (Pólya R31 F8 pilot)
- **Challenge.** The page already had a structured model report for corrections (`retract {msg, fix, old, key}`) and verified its quotes, but a wording gate in front of it (a regex of "correction words") threw the verified report away whenever her phrasing was new. Each tour round found a new phrasing, widened the regex, and found the next one — seven widenings, no end.
- **What worked.** Keep every gate's code behind a flag, but change its role: when the report's quotes verify, the report is accepted; a gate that does not match (no correction word, question shape, "someone else's error", "my answer was wrong", an old value not in her message, a unit-family mismatch) only turns the accept into ONE closed question ("correct ⟨old⟩ to ⟨fix⟩?"). Her reply is routed by the same arbiter every other page question uses; only yes/no (or which of the two values) is stored, and the page's line repeats her words. Verifiers stay records-based: quote present, value/unit family, key resolving to an existing record.
- **What bit us.** (1) A "key must resolve" verifier that asks on a miss produced false questions: the key namespace was overloaded (`deadline:d1` was also a live-problem datum id). A verifier that cannot be trusted must only record its miss, not ask. (2) A unit check on the model's quote asked about «۱۵۰ مترمربع» ⇒ «۱۲۰ متر» although she herself said «۱۵۰ متر نیست، ۱۲۰ متره» — compare the old value as SHE named it in the same sentence; and time/day/calendar-date are one family. (3) A fix with no number for a numeric old is a take-back of that value, not a missing value — ask «… را پس می‌گیری؟», do not treat it as a refusal. (4) A fresh sample of model replies all passed the old gates too (the gates were tuned to exactly these sentences), so the difference only shows on recorded runs where the phrasing was new — measure on both.
- **Also.** A regression where a page fallback re-accepted evidence that the model-quoted path had already rejected was fixed by applying the same records check in the fallback, not by a new pattern.

### How to Apply Elsewhere
1. If a structured model report exists, never put a wording gate in front of it that can reject; at most let the gate convert "accept" into "ask".
2. Make every ask closed (yes/no or which-of-two), route the reply through the one arbiter that owns all open questions, store only her choice, and echo her words.
3. Only verifiers you can trust may ask; an untrusted verifier (overloaded ids) records a miss and lets the verified quote bind.
4. Count the extra questions the change adds (replay + fresh sample) — too many is a failure, not safety.
5. Quarantine by flag with two-sided tests (flag on ⇒ old behaviour passes; off ⇒ the old assertion must fail) instead of deleting.

## Update 2026-12-21 — a quarantined pattern store is replaced by a new verified report field, not re-enabled (Pólya R32 «dates32»)
- **Challenge.** Quarantining the page's forecast readers (they booked 🎯 from her wording) reopened eleven ids: two percents in one sentence became one 🎯, «الان ۸۰٪» got a due date of today, data clauses stayed inside the 🎯 text. Re-enabling the readers was forbidden; widening them again was the old treadmill.
- **What worked.** Give the model a field for exactly the fact the page was guessing (`coach_state.fcast [{text, p}]`: the outcome verbatim, its own percent, one item per outcome) and let the page verify only checkable facts — the text is a substring of her message, it is no question, and the percent is a number she wrote next to «درصد». A failed check drops that item; nothing is guessed. When the verified report exists, the page's own pattern reader does not read that message at all (one source per message, no duplicate 🎯). Settling used an action that already existed (`fcast_verdict {id, res, quote}`) but the model was never shown the ids of OPEN items — listing them in the prompt was the whole fix.
- **What bit us.** (1) A word-overlap test that decides "this sentence names the same act" counted a copula fragment («شنبه‌ست»/«پنجشنبه‌ست» ⇒ «ست») as a shared word and booked a deadline without asking; strip date words AND frame/copula fragments before counting overlap. (2) A page link by word overlap («نوبتِ دکتر» ~ «زنگ به دکتر») must yield when the model reported the message as a NEW plan (no `same`). (3) One day must never answer several open rows at once — when more than one row would take it, ask (the normal new-item ask), don't pick. (4) A quarantine that keeps the ask but not the move (whenPend set, booking unchanged) left a state another reader mistook for "an edited plan" and asked a stray move question two turns later — check every reader of the intermediate state the quarantine leaves behind.
- **Proof limits.** Replays reuse recorded model replies, so a new report field is never exercised there; prove it with synthetic replies on the runners' own sentences (red on the base build, green after) and leave the verdict to the next live tour.

### How to Apply Elsewhere
1. When a pattern store is quarantined, add the missing report field to the model contract instead of re-widening the pattern; verify only facts (quote ⊂ message, number present, id exists).
2. When the verified report exists for a message, switch the page's own reader off for that message — two sources make duplicates.
3. Never let one user phrase resolve several open questions; if it fits more than one, ask.
4. After any quarantine, list every reader of the half-state it leaves (pending fields, flags) and test each for stray questions.

## Update 2026-12-21 — one reply answers at most one open question; an ignored question is parked, never a «no» (Pólya R32 «ask32»)
- **Challenge.** With one arbiter in place (C208), the round-32 tour still found replies bound to the wrong question or to several: a «درسته» and a later «عوض کن، ولی بنویس «۱۹ …»» closed the pinned-goal ask with the page's stale proposal; «همون سه‌شنبه ۱۰ آذر.» re-dated two other 🎯 due asks; «امروز پنجشنبه‌ست …» picked the Thursday option of a meeting's «کدام یکی؟»; a sum containing «۲۰۰» answered «اصلاحِ ۲۰۰ جفت به ۱۸۰ جفت؟» as «no»; and a hypothetical clause vetoed the model's verified «not the same tool».
- **What worked.** (1) Routing is per question, not per kind: a reply whose dates all point at other days picks no option; one day never re-proposes two asks at once, and never moves an ask when it is an option of another open «کدام یکی؟». (2) Naming a question needs its object as she would say it — a value WITH its unit, the word «اصلاح», or a lone short reply — not a number that happens to appear inside a calculation. (3) A question she did not answer stays open but parked: no longer «the question of this turn» (a bare «آره» later does not bind), still answerable when named, and nothing is stored. (4) «Change it» with her own different value is not a yes to the page's proposal; the proposal is changed only through the model's correction report of the same turn, verified against the page's records, and then applied with her yes. (5) When the model's own report already says what the question would ask (a correction targeting her answer = she refutes it), the page stores the least invasive form (mark rejected, never rewrite) instead of asking. (6) When a pattern still may not store (a quarantined path), ask the closed question in HER words («… را به «نشد» عوض کنم؟»), not a neutral «شد یا نشد؟» that ignores what she said.
- **What bit us.** A pattern that vetoes a verified model report is the same §10.2 violation as a pattern that stores; the hypothetical-clause veto had been added to stop a false «arrived», but it also swallowed a true «not the same». Restrict such vetoes to the harmful direction and flag the rest. Also: an audited KEEP path (question selection) is not reopened by a fixer; when its pattern misfires, the fix is a ruling request, not a quiet flag.

### How to Apply Elsewhere
1. Give every open question its own id and route each reply to at most one; when two could take it, ask «کدام؟» or leave both open — never apply one reply to all.
2. "Named" must mean named the way the person names that object; incidental numbers and generic class words (any date word) are not names.
3. Unanswered ⇒ parked (open, not current, nothing stored). Never convert silence or an unrelated reply into a «no».
4. A user's own new value overrides the page's proposal; apply only through a verified structured report, then echo her words.
5. If a veto protects against one wrong store, apply it only in that direction; quarantine the rest by flag with a two-sided test.
## Update 2026-12-21 — after the model decides, the page's records must finish the job: take-backs, chains and closed questions (Pólya R32 «corr32»)
- **Challenge.** Once the correction report was trusted, the round-32 tour showed what the records did with it: a take-back of a checked answer rewrote her *correct* line («۹+۴=۱۳» ⇒ «۹+۴=۱۴» ✗) or left «solved — verified» on the withdrawn answer; a second correction of a compound amount produced a value nobody said («۱۸ میلیون و ۵۰۰» ⇒ «۱۹ میلیون و ۵۰۰»), so the third (take-back) could not find it; the page claimed «nothing was recorded» while it had marked a line stale; a proposal built on an operand corrected one turn earlier was accepted; and the closed question asked about corrections whose sentence already named both values, or read a third value as «no».
- **What worked (each a records/arithmetic check, no new word reader).** (1) Before rewriting the result of her own line, run the page's arithmetic on the line before and after: correct before and wrong after ⇒ keep her line and say so. (2) A verdict is about the result it checked: if the corrected message is the source of the problem's result record, the verdict goes; «solved» goes too when the model's `rests` names it. (3) A record a previous correction rewrote *from this very message* is the same datum — follow the chain, don't ask «also here?». (4) Compare amounts by value (the page's amount reader), and take the magnitude of a bare quoted number from what she wrote next to it. (5) Every change line must list what changed, including a stale mark on a kept line. (6) A proposal is stale if any operand in its step text was corrected after it was made (the correction log has time and old value). (7) A closed question is needed only when the report is not already verified by her own sentence (both reported values in it); an answer with a third value is not yes/no — close the question without a store and echo her words.
- **What bit us.** A "value-correct" diff applied globally (to the staleness engine too) broke a dependency chain that relied on the bare first number; scope such a check to the record you are fixing. Rebuilding the page while a long replay is reading it corrupts the replay — snapshot the build for dumps.

### How to Apply Elsewhere
1. When a user takes back a result, check the arithmetic of every line you are about to rewrite; never make a correct line wrong.
2. Tie verdicts and "done" states to the record they judged, so withdrawing that record withdraws them.
3. Keep a correction chain on each record (which message produced its current value) and follow it on the next correction.
4. Ask only when the report is not already confirmed by the user's own words; an answer that is neither option is not "no".
5. A status line must be derived from the full list of changes, including "kept, now stale" — never a default "nothing happened".
## Update 2026-12-22 — fix the FAMILY at its root: the page's own reader goes behind a flag, the model report gains the one missing field (Pólya R33 «fcast33»)
- **Challenge.** Four rounds of per-id patches on the 🎯 forecast family kept PASS flat: every patch widened or narrowed the page's own forecast reader (percent + future verb, «same outcome with a new number» by word similarity, «… درست درومد» ⇒ settle), and each opened a new edge. Round 33 (first fully live round) showed the result: a share «۷۰ درصد کارتن‌ها» booked as a 70% forecast with no model report, open 🎯 closed by sentences about other forecasts, and a verified model update «۶۰٪, not ۷۰» rejected because its text was «too short».
- **What worked.** (1) Find every page path that DECIDES meaning in the family (booking reader, similarity merge, vague-goal booker, guess⇒forecast reclassifier, auto-verdict reader) and put them behind ONE or two runtime flags, default off, code kept. (2) Give the model report the single field it lacked — here `{id, p}` for «new % of an existing forecast» — and list the open ids in the prompt. (3) The page keeps only facts it can check: the percent is a number she wrote next to «درصد/٪»; the text is verbatim in her message (or in it after removing that very percent); her confidence occurrence lies outside the outcome text; ids exist. No length veto: a short text is accepted when the nearest percent is the reported one, or when it names exactly one open forecast. (4) A failed check on a model verdict with a valid id ⇒ one closed «شد یا نشد؟», never a silent store. (5) Keep the page's legitimate closed asks (a contest of a named verdict ⇒ «عوض کنم؟») but skip them when the model's verified report already did the job in that turn.
- **What bit us.** Frozen-reply replays map record ids by creation order; once the fix creates a different set of records, a recorded `fcast_verdict` id lands on the wrong forecast. Pack the id ⇒ text pairs the prompt showed (`fx.ridq`) and map by text first. Old banks that measure the quarantined reader go red by design — preset the flag for exactly those tests from one registry (`tests/q31_legacy.json`, read by `lla_boot.js`) and prove the off side in the family's new test, instead of editing dozens of old tests. Removing the page reader also removed what used to swallow a numberless «مطمئنم …» sentence, so the date engine started asking «کدام روز؟» about it — check neighbouring engines for asks that depended on the quarantined path.

### How to Apply Elsewhere
1. When a family keeps regressing, stop patching cases: list the code paths that decide meaning, flag them off together, and route the family through one verified model report.
2. Add only the field the report really lacks (e.g. an id for "update this existing record"), and show the model the ids it may name.
3. Verification = facts the page can check (verbatim quote, number she wrote, id exists, position of her number). Never reject a verified report by a heuristic like length.
4. On a failed check, ask one closed question; never store silently and never drop silently.
5. Keep legacy tests of quarantined code green by presetting the flag from a single registry, and make the new test two-sided.

## Update 2026-12-22 — undo a taken-back correction from that correction's own journal; fix families at the root, not ids (Pólya R33 «take33»)
- **Problem.** Four rounds stayed flat because every take-back id was patched where it showed up, and each patch made the page's own meaning logic bigger. The page read «that 4,200 was right after all» as a fresh correction of the correction message (which had no records of its own ⇒ «nothing recorded», stale marks kept, verdict/«solved»/title not restored), counted a chat's result event for every problem closed from that chat, rewrote a statement when an answer record was missing, rebooked a new unchecked answer as «correct work», counted checks of the withdrawn answer for the new one, asked about the pinned goal on any numeric correction, and closed plans on verb matches.
- **Solution.** One mechanism per meaning, always a model report plus a record check: a take-back of a correction = a model `retract` whose `msg` lies in an accepted correction message and whose `fix` returns to that correction's old value ⇒ restore every history row stamped during that correction's synchronous application window (record `t0`..`at` on each accepted correction); a second correction reaches the rows that same window wrote. Scope verdict withdrawal by record identity (problem id, recorded solution, source-message story key). The pin changes only by a new verified field (`goal_update`), plans close only by `plan_done`; any pattern candidate becomes one closed question. Every old path stays behind a runtime flag with a two-sided test.
- **What bit us.** Undo plus the ordinary correction path on the same message re-withdrew the verdict the undo had just restored — mark the report as an undo so the ordinary path skips verdict/«solved». A chat-level event without a problem id must not be attributed by "same chat".

### How to Apply Elsewhere
1. Give every applied change a journal window (start/end time of its synchronous application); undo = restore rows in that window whose current value still equals what the change wrote.
2. Decide "this is a take-back" from the model's report and the change log (target message is a logged change; value returns to its old value), never from wording.
3. Let a second change follow the first change's journal, not only the records built from the original message.
4. Attribute shared-context events to an entity only by an explicit record link (id, stored solution, source message), never by "same conversation".
5. When moving a decision from the page to a model field, keep the old path behind a flag and test both sides.

## Update 2026-12-23 — when per-family moves stop converging, rebuild once: a separate strict-schema extractor, a verifier with no lexicon, an event log (Pólya pre-R34 «ml2» design)
- **Problem.** By round 33, moving each family's decision into `coach_state` had stopped converging:
  - no scenario with ≥ 15 coach turns passed (0/46), and the data fit a ~15 % per-turn defect rate;
  - the page's Persian regex deciders grew from 1,158 to 2,845 literals;
  - the coach contract became 4,000 characters of nested prose inside a 78k-character prompt;
  - the new "verifiers" judged meaning themselves (`sameW`, nearest-percent).

  An AST inventory showed 1,280 functions deciding the meaning of her words, 185 of them writing records, and only 25 behind a flag.
- **Solution (design).** Take state out of the coach reply entirely:
  - one small extraction call per turn with a strict JSON schema (37 fields, all required, explicit empties);
  - spans that must be exact substrings after a char-level `norm()`;
  - every reference by id (problem, plan, 🎯, datum, correction, question);
  - every computed value with `calc {expr, inputs, result}`.

  The page verifies containment, closed-class numeral/unit/calendar readings, ids, arithmetic and rounding at her own last digit, and asks one id-bound closed question only for an irreversible effect. Staleness becomes reachability and a take-back becomes a replay of the log without the event. The old engine stays behind flags, runs in shadow mode first, and switches family by family behind a gate.
- **What bit us.**
  - Several old variant-bank expectations encode page-era conventions that contradict the model-states rule (a Gregorian «ماه آینده», a share read as a confidence, a 🎯 without a number). An eval set built from them must flag those cases, not copy them.
  - The banks hold too few of her own sentences for 17 of the 35 fields (tool fit, rhythm, goal changes, step reports…). Those fields cannot be gated until an independent bank exists.
  - A "tolerance" for her rounding is a convention. Use one step of her last written digit instead.

### How to Apply Elsewhere
1. Count the deciders mechanically (AST, attribute each pattern to its function, mark which ones write and which are flagged) before arguing about convergence.
2. Separate "talk" from "state": the conversational call talks; a second, schema-bound call states meaning; the second one is cheap, measurable per field, and routable to another tier.
3. Make every field required with an explicit empty, and keep a list of look-alikes the model saw and deliberately did not book, so that empty means "looked".
4. Verify only what needs no word lexicon: exact containment after character normalization, closed-class number/date grammars that return every reading, id existence, arithmetic.
5. Store provenance and derivation on every record; then staleness, undo and "which entity" are graph operations, not text matching.
6. Build the eval set from existing independent banks, expand every case to a complete output, validate it in the merge gate, and report per-field coverage honestly, including where it is short.

## Update 2026-12-23 — building the verifier: closed tables, every reading, the page's own calendar (Pólya pre-R34 «ml2-s1», step S1)
- **What was built.** One pure module (`a50_verify.js`) holds every check the page may still run on her words after the rebuild: exact containment after a character-level `norm`, numeral readings, her rounding step, a calc evaluator, a unit table, id existence and a closed calendar grammar. Nothing calls it yet; the eval-set runner imports it back, so the labels and the page share one implementation.
- **What bit us.**
  - A numeral has several honest readings: «۱/۵» is 0.2 or 1.5, «4,170» is 4 170 or 4.17, «۱۵ میلیون و ۶۰۰» is 15 000 600 or 15 600 000, «دو سه» is 2 or 3. A verifier that picks one reading is deciding meaning; returning all of them and checking membership is not. The thousands separator U+066C is the exception — it has no decimal reading, and its pieces («۴۲» of «۴۲٬۰۰۰») are not readings either.
  - "Her rounding step" depends on the reading: the step of 600 in the units reading is 1, in the thousand reading 1 000. Take the step from the reading that produces her value.
  - Fused number words need a segmenter, and a naive one invents numbers: «سینه» is not 30 + 9 and «سهو» is not 3 and. Join only on the joiner letter, or a unit word directly followed by a scale word.
  - Weekday words read three ways (the last one, today's, the next one). A weekday next to a date is a filter, not a second date; a contradiction is reported as a conflict and asked, never resolved by the page.
  - "N days later/earlier" is relative to today only when no «از» (from) follows; «سه روز بعد از امتحان» is relative to an event and stays the model's reading.
  - The ezafe on a final heh comes in two encodings: heh + hamza-above (U+0647 U+0654; NFC leaves it, and the mark-stripping removes the hamza) and the precomposed U+06C0 (which NFC keeps and the stripping does not touch). The span check is unaffected (both sides are normalised alike), but a table lookup misses the second form; the calendar folds it explicitly.
  - Comments in the table language make it impossible to test "no lexicon outside the tables". Keep every Arabic-script character in one marked block and test the rest of the file for none.
- **How it was proved harmless.** The bundle after the build is byte-for-byte the previous bundle followed by the new file; the eval runner's output is identical before and after; deliberate mutations of the module turn the runner red, so it really runs the imported code.

### How to Apply Elsewhere
1. Put every natural-language literal a checker needs into a few named, closed tables in one marked block; test that the rest of the file has none and count the tables.
2. Return every reading of an ambiguous token and check membership; never choose a reading in the checker.
3. Derive tolerances from the person's own writing (last written digit × scale word) and from the reading that produces the value — never from a convention.
4. Reuse the system's existing converters (calendar, units) instead of shipping a second one, and test the tables against what that converter renders.
5. Test dates against an independent oracle (e.g. ICU's calendar) over every day of the current week, derived from the real today, and replay every labelled example through the checker.
6. Prove "no behaviour change" mechanically: bundle = old bundle + new file; runner output byte-identical; mutation of the new code turns the runner red.

## Update 2026-12-23 — the event store: staleness as reachability, take-back as replay, no no-op rows, exact units only (Pólya pre-R34 «ml2-s2», step S2)
- **Challenge.** The page's staleness engine found "what depends on the corrected number" by matching digits, so a second «۱۲» in another problem went stale too, and take-backs had to reconstruct the old state by hand from each record's history — with no-op rows («(اصلاح شد ⇐ «»)») and rows like «۵ میلیون ریال ⇐ ۵۰۰ هزار تومان» that change nothing.
- **Solution.** An append-only log of typed events (provenance = message id + her exact span; derivation = `derive {inputs, result, expr}` on every calc and every record citing one; `problem_id` on every event) and one pure fold into the record views the page already renders.
  - Staleness: a record is stale when one of its `derive.inputs` changed after the record was derived, or is itself stale. No value is ever compared to find what is stale; a property test relabels every value ×7 and demands the same stale set.
  - Take-back: an `Undo` event that names the event it supersedes; the fold replays the log without it (an Undo of an Undo brings it back). "Restores exactly" is then true by construction, and the property test compares against an independent oracle of which events are active.
  - No no-op rows: the fold, not the renderer, refuses a correction whose new value equals the current one after an exact unit conversion, or is empty; a first value is booked without a row. The trail keeps every refusal with its reason, so nothing disappears silently.
  - Units: only ratios that are definitions (10 rial per toman, 7 days per week, 12 months per year, 0.0254 m per inch) live in the closed unit table; day ⇄ month and any market-rate currency are incommensurable and produce one closed question.
- **Pitfalls met.**
  - A labelled message often books several things at once (a plan and a correction); "the take-back restores the fold before the message" is wrong there — the right oracle is "the fold of everything else".
  - The same quantity can arrive twice in one output (`parts.data[].replaces` and `retract[]`); applying the first and refusing the second as a no-op gives exactly one row.
  - Under approx, «۸ ÷ ۳ = ۳» is within one step of her last digit; "wrong" vs "rounded" is the ask queue's question, so the store keeps her number and records `exact: false` beside the verifier's `ok`.
  - Floating conversion (0.4 m ⇒ 40.000000000000006 cm) must be cleaned before the no-op comparison and compared with the verifier's tolerance-free `numEq`.
- **How it was proved harmless.** The new bundle equals the previous bundle with the verifier's text replaced by store + verifier, byte for byte; nothing calls either module; the bind oracle and the R33 suites stay green; six deliberate mutations of the store each turn its property test red.

### How to Apply Elsewhere
1. Give every derived record its input ids at write time; compute "stale" as graph reachability from the changed node, never by matching values.
2. Make undo an event and the view a pure fold, so restore = replay without the event; test it against an independent activeness oracle with undo-of-undo.
3. Refuse no-op corrections in the fold (after unit conversion), not in the renderer, and keep the refusal in an audit trail.
4. Convert units only by exact definitional ratios from a closed table; when no exact ratio exists, ask once instead of assuming a convention.
5. Seed random property tests reproducibly (print the seed, allow an override) and replay every labelled case through the store, too.

## Update 2026-12-23 — revising the contract before anything calls it: rule every label gap, flatten the schema at build time, keep the caller behind an off flag (Pólya pre-R34 «ml2-s0», step S0)
- **Challenge.** A strict extractor schema, a verifier and a store existed, but the contract still had gaps a code-blind label bank had found (51 cases nobody could score), a description that contradicted its own enum (`uncertain` "irreversible only" vs reversible fields listed), and no way to say "she rounded" except a boolean the model sets by itself. The model call also needs the schema in a form the provider accepts.
- **Solution.**
  - Rule each gap from the recorded rulings and the owner's axioms, write the rule into the schema text the model reads, and move the case back into a scored file with its label — or keep it with an explicit reason (here: 48 moved, 2 were duplicates of scored cases, 1 kept).
  - Make text and enum agree by splitting the effect, not the field list: an uncertain field is never booked; the page asks only when the reading feeds an irreversible effect (or its input: story, derivation edges, a confidence that will be settled); every other uncertain field is a quiet hold.
  - Turn a self-declared flag into evidence the verifier can check: `approx` counts only with `approx_span` — her own words of approximation (or the problem's words asking for a whole number) found by containment. No word list on the page.
  - Flatten at build time (inline `$ref`, drop `x-*`/`pattern`/`additionalProperties`, `const` ⇒ one-value enum, type unions ⇒ `nullable`, keep `propertyOrdering`), embed it in the bundle as inert data, and test the copy against the source node by node (required, enums, types, bounds) with mutations that must turn the test red.
  - Ship the caller as a skeleton behind an off flag with an injectable transport; prove "off ⇒ nothing runs" (no transport call, no new globals but its own names, no page file references it) and diff the bundle (prefix byte-identical; only the new chunk + the uncalled modules changed).
- **Pitfalls met.**
  - Inlining `$ref` copies the shared definition's long description into every use (95 kB); say it once at the root instead.
  - `json.dumps(sort_keys=True)` reorders properties; a structural comparison then fails and the model loses the field order — keep the source order and emit `propertyOrdering`.
  - A rounding rule tightened by ruling relabels old cases (approx without a signal ⇒ `calc_wrong`); counts stay, labels change — report them.
  - Relaxing one verifier check (a goal number may come from the open goal) changes an existing case's page verdict without changing its label; record that in the case note.
  - Async checks counted after the section pointer moved land in the wrong section; pin the section inside the callback.

### How to Apply Elsewhere
1. Before the first caller exists, rule every open label gap into the contract text and re-score the cases; never leave "ambiguous" as a silent bucket.
2. When a description and an enum disagree, decide from the design's stated purpose and record why; prefer splitting by effect (ask vs quiet hold) over shrinking the field list.
3. Replace a model's self-declared boolean with a span the verifier can find in the source text.
4. Generate provider-specific schemas at build time from one source and test equivalence structurally, with mutation checks.
5. Land the caller behind an off flag with an injectable transport, and prove inertness by test and by a byte-level bundle diff.

## Update 2026-12-23 — the ask queue: one closed question per turn, bound by id, and fewer questions by construction (Pólya pre-R34 «ml2-s4», step S4)
- **Challenge.** The page asked her closed questions from eleven separate providers, each binding her short reply by its own word match (`named(t)`), and several of those questions existed only because the page had guessed what her words meant. Under the model-reports design the queue must ask at most one question per turn, bind answers only by id, never read silence as «no», and ask less — without lowering any check. Two rulings arrived at the same time: rounding (her number is right when it is the correct rounding at her last digit, no question) and «a close is one record» (no `past` beside a plan/deadline close).
- **Solution.**
  - A pure queue (state in ⇒ new state out): bind answers[] by `question_id` ⇒ park the open question she ignored ⇒ add this turn's candidates (deduplicated by the producer's key, never dropped) ⇒ ask the first by priority (irreversible effect, then age), at most one per turn. The module takes no text at all, so no word of hers can ever be read as an answer; the Persian question text comes from a renderer table the caller passes.
  - One reply answers at most one question: if the extractor names two ids, only the one asked last binds; the other stays parked and answerable later by its id.
  - Map every old provider to a producer description with the same kind and closed options, and sort them by one question: «does this question exist only because the page guessed her meaning?» — those disappear (6 of 11), the rest are narrowed to what a verifier cannot decide (5).
  - Rounding as arithmetic: accept |exact − hers| ≤ half a unit of her last written digit, report `exact`/`rounded` separately, keep her sign of approximation as evidence. A wrong line keeps her numbers (✗) and asks only when it feeds a result or a verdict of the same message (reachability over the output's own calc inputs).
  - «One record» without losing information: when a ruling removes a duplicate field, move what only the duplicate carried (the day) onto the surviving record (`when` on the close), and guard the store against the duplicate by span.
  - Measure the noise effect on the whole eval set through the real store, before ⇒ after (here 38 ⇒ 27 candidate questions), and separate "new code on old labels" from "new code on new labels".
- **Pitfalls met.**
  - A tolerance of one full unit silently accepts wrong roundings (2.67 written as 2); half a unit is the definition of a correct rounding.
  - A relabel ruling can make an existing `uncertain` label obsolete (the «did you round?» option) — the runner must flag a `calc_wrong` that is a correct rounding, or stale labels survive.
  - Property tests with reused random keys produce false alarms when two candidates share a key; compare on the field too.
  - Commit trailers copied from earlier commits can carry model identifiers the repo forbids; check the message, not only the diff.

### How to Apply Elsewhere
1. Make the question queue a pure function of (state, answers-by-id, candidates); never let it see the user's raw text.
2. Enforce «one question per turn» and «one answer per reply» structurally and test them as properties over random sessions, with mutations that must turn the test red.
3. Before porting old questions, ask of each: does it exist only because the system guessed the user's meaning? If so, delete it in the new path rather than port it.
4. Define rounding by the user's own last digit (half a unit), never by a conventional tolerance; report exact and rounded apart.
5. When removing a duplicate record, carry its unique information onto the survivor and measure the before/after counts on the whole eval set.

## Update 2026-12-23 — measuring the model before switching: a per-field scorer that follows the page's own pipeline, a real-model arm that cannot fail a gate, and id-based links in the contract (Pólya pre-R34 «ml2-s6», step S6)
- **Challenge.** The rebuilt meaning layer moves meaning to a model, and whether the production model fills a 37-field strict schema is unknown. The switch gates need per-field numbers, and above all the count of wrong items that would be APPLIED — not just precision and recall. The real model needs a key the environment does not have, and the test gate must never touch the network. Two contract gaps were also left by the previous step: «this wrong line feeds a result» was decided by comparing numbers, and an exam's outcome had no slot once its duplicate past item was removed.
- **Solution.**
  - Score each output item through the page's own pipeline (the store's verified conversion with every verifier check), so every wrong item gets a fate: dropped by the verifier, caught by a closed question, held (not booked), or let through. «Verified-and-wrong» and, for irreversible fields, «harmful» are the numbers the gates read; malformed outputs book nothing, so their labels count as misses.
  - Two levels of agreement: an anchor (the same referenced id, or overlapping spans after the verifier's normalisation) for precision/recall, and exact fill on top — so «found the right thing» and «filled it right» are reported apart.
  - Self-test the scorer on the labels themselves (100 % everywhere) and on seeded corruptions in disjoint cases whose expected numbers are computed, including one per fate (verifier catch, ask-queue catch, harmful).
  - The arm reuses the page's prompt, schema and retry (no second copy), reads the key only from the environment into a header (or a dummy for a proxy to replace), scrubs every printed or stored text, probes schema acceptance with one synthetic request first, and treats «no key» and an unreachable host as a clean, explicit non-run. It is rate-limited, resumable (transport failures are not recorded, so the next run retries them) and stratified by field; its test injects fetch and a virtual clock.
  - Replace a value comparison with an id in the contract (`results[].calc_id`), keep the old comparison only for outputs of the old shape behind a named flag marked for removal, and confirm on the whole eval set that the decisions do not change (27/27, the same list).
  - Give a removed duplicate's unique information a slot on the surviving record (`deadline_done.outcome`), verified like every span.
- **Pitfalls met.**
  - The model API validated the key before the schema: a «no key» run says nothing about schema acceptance — report that as unmeasured, not as accepted.
  - Node's built-in fetch ignores HTTPS_PROXY unless `NODE_USE_ENV_PROXY=1` is set at startup; the script re-runs itself once with it.
  - A scorer that takes pre-parsed records silently skips raw ones; normalise every record inside the scoring function, not only in the file reader.
  - API error messages printed as JSON escape quotes; print the message itself verbatim, then the full object.
  - A coach-facing renderer that re-reads raw text will not show what the store holds; check where each prompt block reads from before a family switch turns the old reader off.

### How to Apply Elsewhere
1. Score model extractions through the same verifier/store path production uses, and report per field where each wrong item ends up; gate on «applied and wrong», not only on P/R.
2. Self-test the scorer with perfect inputs and seeded corruptions whose expected numbers you compute.
3. Keep real-model runs out of the test gate: inject the transport in tests, read keys only from the environment, scrub outputs, and make «no key» an explicit, successful non-run.
4. Prefer ids over value matching in model contracts; keep any legacy matcher only for the old shape, behind a flag marked for removal, and measure that decisions are unchanged.
5. Before switching an old reader off, trace every consumer (including the prompt) to the record store it must read instead.
## Update 2026-12-23 — running the new meaning layer in the shadow of the old one: read-only projections, per-turn deltas, a determinism floor (Pólya pre-R34 «ml2-s3», step S3)

**Context.** The extractor, verifier and event store existed but nothing called them. Step S3 had to run them on every real turn and compare their result with what the old engine wrote, without changing anything she sees.

**What worked.**
- Hang the shadow on hooks the page already calls (a prompt hook that returns nothing, an after-turn hook) instead of wrapping page functions; with the flag off both return at once.
- Keep the shadow store in memory, per session, and let the harness carry it across page reloads (export before navigation, import after). Writing it into her session would have changed her records.
- Compare per TURN, not cumulatively: project each side into facts with a side-local identity (for the turn delta) and a cross-engine key (for the match), take the delta of the projection between the start and the end of the turn, and log only key differences (only_old / only_ml2 / changed) with both provenances.
- Write down what each side projects (`cover`), so an ml2-only entry for a fact the old side never records is not read as a regression.
- Recorded outputs are matched by her message text, and the message id is rebased: ids shift by one when a replay inserts a line.
- A missing or malformed output is `ExtractFailed`: nothing booked, the id listed as unread next turn, one log entry.

**Pitfalls.**
- "Byte-identical with the flag on" needs the floor first: two flag-OFF replays of the same run already differed in short time-derived ids the harness normalizer did not cover. Add an off/off control and normalize only those ids, never content.
- Records sorted by raw key, then normalized, change order when two ids normalize alike; normalize first, then sort.
- Trapping storage writes by assigning `localStorage.setItem` stores an item named «setItem»; patch `Storage.prototype` instead.
- An exposed harness transport is called once per extraction; cache its promise so the extractor's retry gets the same answer.

### How to Apply Elsewhere
1. Run a replacement engine in shadow behind an off flag, on existing hooks, with an injectable transport and no network by default.
2. Never persist shadow state into user records; let the test harness carry it.
3. Diff per turn on projected facts with explicit identities and match keys, and log provenance for both sides.
4. Publish a coverage table with the diff so asymmetric projections are not mistaken for regressions.
5. Prove "no visible change" against a measured determinism floor (an off/off control), normalizing only nondeterministic ids.

## Update 2026-12-23 — before switching a reader off: make the record derive what rests on it, and give the coach a block rendered from the store behind an off flag (Pólya pre-R34 «ml2-stprep», ST-switch prep)
- **Challenge.** Two gaps stood between the event store and switching the staleness family on. (1) Her stated result named the calc it is the value of (`results[].calc_id`), but the store kept no edge from that result to the calc, so correcting an input of the calc left her result fresh. (2) The coach's prompt saw her arithmetic only through the old re-reader of the current message; a ✗ stored on an earlier line never reached it, and switching the old reader off would have left the coach blind.
- **Solution.**
  - Give the record that cites another record a derivation edge at the moment it is booked (`derive {inputs:[calc_id], result}`), and let staleness keep being plain reachability over those edges. Nothing compares digits; a datum that merely shares the result's digits stales nothing.
  - Prove it with properties on random graphs whose results are booked through the same verified conversion production uses: a result is stale exactly when its calc is, the stale set equals an independent oracle, taking back every correction leaves nothing stale, one take-back equals replay-without.
  - Measure the relabel cost on the whole eval set by folding every case with the old and the new store side by side; here it was zero, and that is reported as zero rather than padded.
  - Render the coach block from the store, not from her raw text: her own span (never the internal expression with placeholders) and her result, a verdict per line (✓ exact / ≈ correct rounding / ✗ / ⟳ stale, with the result built on the line), and the page's value only in a coach-only part under the existing «do not reveal the correct number» rule. Cap it at the size the page already keeps on the table, and drop the oldest correct lines first, so a ✗ or a stale line is the last to go.
  - Put the block behind the family's off flag with the flag check as its first statement; prove «off ⇒ unchanged» by replaying frozen runs on the base build and the new build and comparing every prompt token by token: the only allowed difference is the wall-clock part of a record id (same prefix), and two replays of the base build must show the same noise.
- **Pitfalls met.**
  - A base build made from an archive of only the app folder was missing a file the build reads from elsewhere in the repo, so its prompts differed for a reason unrelated to the change. Build the base from the whole tree at the base commit.
  - A property «taking back the applied corrections restores the log without them» is false: a correction refused as a no-op can apply once an earlier one is gone. Take back every correction, or compare with replay-without of the same log.
  - The test harness reads the page path once per process; compare two builds by replaying the base side in a child process.
  - Record ids carry Math.random digits and the replay's wall-clock millisecond, so «byte-identical across two replays» is impossible even for one build. Seed Math.random in both, then allow only id tokens to differ — never mask more than that.
  - Lines of a prompt block that carry a question mark or a «ask» verb can be picked up by the turn's one-question filter; a context block must hold neither.

### How to Apply Elsewhere
1. When a contract adds a reference from one record to another, add the derivation edge in the store at booking time, and test staleness and undo over it with random graphs and an independent oracle.
2. Measure label changes from a store change by folding the whole eval set with the old and the new store; list every change, or state that there is none.
3. Before a family switch turns an old reader off, give each consumer (the prompt included) a renderer that reads the store, behind the same off flag, and prove «flag off ⇒ unchanged output» against the base build, allowing only nondeterministic id tokens (measured as the base-vs-base noise).
4. Keep the true value in a coach-only part under the existing no-reveal rule; never show internal expressions or ids.
## Update 2026-12-23 — recording the model side and replaying the new path: the first honest measurement of where two meaning engines disagree (Pólya pre-R34 «ml2-s5», step S5)

**Context.** The shadow engine (S3) could only run on hand-made or empty extractor outputs. S5 recorded an extractor output for every turn of 14 round-33 replays (198 turns), written from the extractor's own prompt only, and replayed them through the real page so each turn's old-engine records and new-path records could be diffed and classified.

**What worked.**
- **One record per turn, written by the page whatever the transport.** The record holds the context exactly as sent, the raw tries, the output, the events, the drops, the asks and the question asked. The same file feeds the replay, the scorer and a later real-model run.
- **Author compactly, store fully.** Each turn's output was written as only its non-empty fields. A tool filled the explicit empties from the schema itself, then the page's own validator checked every record. Errors were caught on the first pass: a missing `#` in one id pattern made the only correct reference to an earlier problem invalid, and the verifier rejected open calcs as inputs.
- **Iterate on the replay's prompts, not on the code.** Contexts depend on earlier outputs, so capture went in passes: write from pass-1 prompts, replay, read the drop reasons and the pass-2 prompts, fix the references, repeat until the drops were zero. Time-based page ids get placeholders (`@P1`) in the authored file and are rebased per replay. A recorded output is mapped to the replay's ids by list, text and message text.
- **Seed the new store from the old records ("one id space").** Without the seed, the context lists only ids the new path made itself, so a recorded output could never name an existing plan or deadline.
- **Classify every difference by a named rule that reads records, never the user's words.** Pair only records that are really the same: a shared number pairs corrections, but stale marks never pair, because the two engines mark different lines. Write no blanket rule for "only the old engine did it". Those entries are read one by one and given a rule or a manual entry with its reason.
- **Keep harm apart from class.** Of 449 differences, 249 were intended and 198 side effects, 0 unexplained. The class list alone would hide the three gaps in the new path and the two misses in the recorded outputs. Those carry a `harm` tag and block their family's switch.

**Pitfalls.**
- A diff projection can miss the very thing that matters. False ✗ verdicts on her correct lines (a value corrected in the same message; an implicit scale word like «۶۰۰» after «۳ میلیون و ۱۰۰») never showed in the diff, because the projection did not include ✓/✗. Count them from the store separately.
- "Refused as no-op" is not harmless. A range fix and an hour-only fix were dropped silently, because the store compared only a single value or the day.
- A quiet hold (uncertain, nothing booked) needs a route to booking. When her next message resolves it, the original words are in the previous message, and spans must be in the current one.
- Two flag-off dumps were only equal after normalizing short time-derived ids, and only with the known nondeterministic turns excluded by name. The test proves both directions: equal with the normalizer, different without it.
- Rebuilding the page while a replay is running changes the page under it. Build first, then replay.

### How to Apply Elsewhere
1. Have the system under test write one complete per-turn record (input context as sent, raw tries, output, derived events, rejects) on every path, so recordings, replays and scoring share one file.
2. Author model-side evidence from the model's prompt only, label it as non-model data, fill the empties from the schema, and validate with the production validator.
3. Seed the new engine's store from the old engine's records before comparing, so both sides speak one id space.
4. Classify every diff entry with a named, record-based rule. Leave no blanket rule for one-sided differences, keep a manual table with reasons, and require 0 unexplained.
5. Tag harm separately from class, and measure the verdicts your diff projection does not cover from the store itself.

## Update 2026-12-23 — closing measured gaps without lowering the bar: compare the whole value, keep a hold's own words, check in writing order (Pólya pre-R34 «ml2-gaps»)

**Context.** The first replay of the new meaning path (S5) found eight gaps, three of them harmful (a fix silently refused as «no-op», a held plan never booked) and six false ✗ on her correct lines that the diff did not even show. Each was ruled; this update records what made the fixes hold.

**What worked.**
- **Compare the whole value, never a projection of it.** A range is its pair; a time is day + hour. "No-op" is decided on the full value, so a fix that changes any component is applied with a row.
- **A hold keeps its own provenance.** An uncertain item is booked as a `Hold` with its own message and span; the later message that completes it names it by id. Each span is checked against ITS OWN message, so the two-message plan needs no fuzzy match.
- **Judge a line on the values she had when she wrote it.** Same-message corrections that precede the line (span position) apply first; one written after it makes the line stale, not wrong. The event log itself carries the writing order.
- **An implicit scale is grammar, not vocabulary.** The scale her operands carry (the last written group of «۳ میلیون و ۱۰۰») gives a bare result its extra readings; only an EXACT match counts, and the stored value is that reading. An operand without her written span carries nothing.
- **Project the verdict before you claim it is fixed.** Adding ✓/✗ to the diff exposed the old engine's ✗ too (it had been hidden by hook order: the old engine writes during prompt building, before the shadow's turn snapshot) and one more false ✗ the earlier measurement could not see.
- **Stamp recorded derived data with the code that derived it.** A merge that changed the store made a recording "differ" for no page reason; a content stamp (`evv`) and a refresh that recomputes only the derived events turn that into a named, one-command fix.

**Pitfalls.**
- Fixing a reading rule can create false ✓; prove "no new false ✓" over the whole recorded set (list every line whose verdict changed), not on the cases you fixed.
- "Take-back = replay without the correction" re-judges lines written while the correction stood. Exact restore and a correct verdict pull apart there; decide which the verdict rests on.
- A replay classifier that loads the store code from the working tree classifies a base run with the NEW rules. Reclassify base runs with the base code.

### How to Apply Elsewhere
1. When a store refuses a change as a no-op, compare the full value (all components), and list the refusals in the measurement.
2. Give every held or deferred item its own id, source and span; complete it by id later, checking each span against its own source.
3. Order derived checks by the user's writing order, not by field order in the extractor's output.
4. Put verdicts (✓/✗) in the diff projection on both sides before declaring false verdicts gone; check the hook order of the snapshot.
5. Stamp recorded derived data with a content hash of the code that derived it, and provide a refresh that recomputes only that data.

## Update 2026-12-23 — judge a derived line on the inputs it was written on, and make "digits" follow the same grammar as "words" (Pólya pre-R34 «ml2-gaps2»)

**Problem.** Two rulings closed the last open items of the measured gaps. (Q1) An exact-restore take-back ("fold the log without the correction") re-judged a calc line written while the correction stood: «۱۱ / ۵ = ۲٫۲ میلیارد» (right on the 5 heirs she had then) became ✗ when she took back «۵ نفریم». (Q2) The numeral grammar treated «۳۰۰» (step 1) differently from «سیصد» (step 100), so «نصفش ۱ میلیون و ۳۰۰» for 2 520 000 / 2 was ✗ in both engines, and a copula on a scale word («۱۲ میلیارده») was not a numeral.

**Solution.**
- Store the inputs' values at write time ON the derivation (`derive.vals`, one per input, the value at the line's place in her writing). The fold judges the line on them; a value now that differs from the value then is one more staleness clause (same record, then vs now — never a digit relation between records). The stale mark names no event, so the exact-restore property still holds: fold(log + undo) = fold(log − correction).
- The step of a digit integer is the step of the number word of the same value (place of the last non-zero digit). The rounding rule (half a unit) is unchanged; only "which digit is her last" became one definition for digits and words.
- A suffix class the unit table already has (copula, adjective) also applies to scale words — no new list.
- Measured old vs new code over the recorded set and the eval set: exactly the two intended lines changed; no drop, ask or other verdict moved.

**Pitfalls.**
- "Exact restore" and "a stable verdict" only conflict when the verdict is recomputed from current values. Keep the verdict's inputs with the event and both hold.
- A stale mark that names the take-back event breaks the exact-restore property (the log without the correction has no such event). Mark the change by value (then ⇒ now), at the line's own time.
- Unifying digits and words is right, but unify them on the STRICT side. Giving «۷۰» the step of «هفتاد» (10) turned 8 × 9 = 70 into a correct rounding — a false ✓ that would pass a real error silently; the ruling reverted it: a bare whole number is exact to the unit (both notations), and trailing zeros count only under a scale word (written or carried) or with the user's own sign of approximation. Surface such consequences as open questions instead of absorbing them into a changed test.
- A recorded-set refresh that rewrites only the events leaves derived notes (`skipped`) stale; refresh every derived field of the same function, and refuse to write the ones that change what the page did (drops, asks) — those need a re-capture.

### How to Apply Elsewhere
1. When a derived record can outlive changes to its inputs, store the input values it was computed on with it; judge it on those, and call it stale when they differ from now.
2. Keep "undo = replay without" exact: no mark in the replayed state may reference the undo itself.
3. Give equivalent notations (digits / words, with or without a suffix) one grammar, on the strict side; a looser rounding step needs evidence the user gave (a scale word, a carried scale, a sign of approximation). Test both sides.
4. Before claiming "no new false positive", diff every verdict of the whole recorded and labelled sets between the old and the new code.

## Update 2026-12-24 — growing a recorded set from a later round: write only what the prompt shows (Pólya «ml2rec35»)

**Context.** The ML2 recorded set (14 runs, 198 turns) was too small to judge a family switch. Twenty failed runs of the next tour round (465 turns, half deep) were added, again with every extractor output written from that turn's prompt only, then replayed and classified.

**What worked.**
- **Code-blind means prompt-bounded.** The author must not use what they remember from earlier turns. The prompt shows the last two messages and a window of the last 16 calculations, so a correction of an older message can only name the record id, never the older message's text. A recomputation of a line that has left the window cannot say which line it replaces. First drafts that quoted older messages were rejected by the verifier. That rejection was correct, because a real model could not have written them either.
- **Generate long runs from a small spec.** For 35–42-turn runs, the message texts came from the capture by index, and a helper built each item from short constructors. A span checker ran before every capture. This removed every retyping error.
- **Placeholders only for ids the replay rebases.** Problem ids get `@P1`. Other time-based page ids (forecasts and deadlines seeded into a later session) change on every replay, so an authored file must not name them. Where her message needs one, that is a finding, not a workaround.
- **Read every rule-less entry by hand.** 25 of 1200 entries had no classifier rule. Each one was given a manual class with its reason. Two classifier rules turned out to be blind: one compared fix text instead of value, and one missed the question asked in the same turn. They were recorded, not patched in passing.

**Pitfalls.**
- Field-level uncertainty is expensive. One ambiguous forecast or deadline blocks a clear one in the same message. Mark uncertainty only when two readings really remain.
- A schema rule that says "do both" can double-book. Here that was a restated datum plus its retract. Measure what the store actually holds, not what the events say.
- Units and scales do not travel with a bare corrected number: «۱۶۰ هزار» corrected to «۱۷۰» is stored as 170. A text-equal correction is not a value-equal correction.

### How to Apply Elsewhere
1. When you author model-side evidence, limit yourself to the exact prompt window the production model sees, including its message and record windows.
2. Generate long authored files from compact specs, with texts taken from the capture, and run a substring check before every replay.
3. Never hard-code ids that the replay regenerates. Rebase them, or treat their absence as a finding.
4. Hand-classify every entry that no rule explains, and write down any blind spot of the classifier you find instead of quietly fixing it.

## Update 2026-12-24 — closing stored-value gaps and scoring meaning, not characters (Pólya «ml2-b1»)

**Context.** The first real-model run (120 cases) and the recorded round-34 turns showed four ways a verified report still stored a wrong value, and a scorer that called a span wrong for a final full stop.

**What worked.**
- **A fix inherits what its target carries.** A bare corrected number of a datum written with a scale word reads under that scale, but only when her words show it (the old number restated bare); otherwise nothing is stored and one closed question goes out. "Never store the bare reading" is the testable rule.
- **Grow the grammar, not a word list.** A compound unit is two table units joined by one closed-class word, with the exact ratio of products (3600 / 1000, not 3.6 rounded); a mixed number is a whole, the joiner, a count and an ordinal. Both only ADD readings, and the table-literal budget stayed the same.
- **One correction, one owner.** When the model reports the same fix twice (a replacing datum and a retract), let one item own the effect and the other keep only the link — that removes both the lost unit and the no-op refusal.
- **Measure the whole set old against new.** Over 986 labels and 663 recorded turns exactly six things changed, all of them the named gaps. That is the evidence that nothing else moved.
- **Score meaning spans, keep the old rule beside it.** Two spans are equal when they differ only by end punctuation and boundary particles; numbers, negations and frames are never stripped. Report both numbers side by side so the change of the yardstick is visible.
- **Read every harmful item and sort it.** Of 121 harmful items, 81 were span extents with the same effect, 22 were labels the model arguably beat (a day stated in her words, a parameter-only goal change by an existing ruling), and 18 were real errors. The count of real errors, not the raw harmful count, is what a switch gate needs.

**Pitfalls.**
- A run directory may hold several sessions with the same turn numbers; a case id without the session silently skipped 14 turns and scored the wrong context until it was found.
- Token usage recorded per accepted call under-counts retries; say so next to the number.
- Translating an eval message into English is still copying it. Prompt examples must be invented from scratch.

### How to Apply Elsewhere
1. When a correction changes a value, carry over its target's scale and unit, and ask when the user's words do not settle it. Never store the bare reading.
2. Extend a closed grammar by rules over the tables you already have, and only add readings. Re-measure the whole recorded set old against new before you merge.
3. Give each reported effect exactly one owner item.
4. Score spans by meaning-preserving equivalence, keep the strict rule available, and publish both numbers.
5. Hand-read every harmful item and classify it as span-boundary, disputed label or real error before you draw any conclusion.

## Update 2026-12-24 — rules that veto the model's pick, and a contract change measured honestly (Pólya «ml2-b2»)

**Context.** After the first full real-model run, 18 + 15 real meaning errors remained in irreversible fields: a «yes» meant for the coach bound to an old page question, a verdict on «about 50» settled by «53», one of two look-alike call plans closed, a take-back of a final answer filed as a text edit. The coordinator ruled: verifier first, prompt line second, each red-first; and move every report item to its own problem id (contract x6) before any switch.

**What worked.**
- **Veto rules from structure, never a pick.** Each new rule only refuses the model's choice when the record shows it is unsupported: an answer binds only to the question shown right before her message (the queue's own open/parked state); a close is held when her words fit another open record at least as well (word sets over her span, no list); a text edit of a message the store holds as her final answer is refused. None of them chooses for her.
- **Let the model state what the page cannot read, then check it by containment.** «About» is a word the page must not interpret with a lexicon. The model copies the forecast's own sign of approximation, and the verifier checks that it is inside the forecast's text. A numeric fallback without that sign was tried and rejected because it held three correct labels.
- **Check a rule against the labels before you trust it.** Running every label through the new verifier as if it were the output showed three false holds in the first draft (two closes in one message, a shared particle, a restated confidence) before any model run.
- **Score an old run under a new contract by its own changelog.** A mechanical upgrade of old outputs lets the new verifier be measured alone, on the same labels, apart from the new prompt.
- **Decide «same effect» by the fold, not by fields.** For corrections, folding the label's item and the model's item against the same store showed real differences that a field comparison hid (an answer reopened without its solved state) and showed equal effects that looked different (an explicit derivation equal to the line's own).

**Pitfalls.**
- A required field on an empty object makes models write an empty string. 19% of first attempts failed on `problem_ref: ""` until the pattern admitted it. Look at first-attempt errors after any schema change, not only at the final validity.
- A rule tested on a toy case can fire on a function word. Count only words of three letters or more, and let two forms of one stem meet.
- Rebuilding the page while a capture is running mixes two versions. Stop the capture, rebuild, and capture again.

### How to Apply Elsewhere
1. Write each correctness rule as a veto that holds or asks, never as a choice made for the user.
2. When a judgement needs a word the checker must not interpret, have the model quote it and verify the quote by containment.
3. Before running a model, run the labels through the new checker and read every new drop or hold.
4. Upgrade old outputs mechanically to the new contract, so the checker's effect and the prompt's effect can be measured separately.
5. After a schema change, tally the first-attempt validation errors and fix the contract where the model's natural empty value is refused.

## Update 2026-12-24 — a checker's veto that rebinds, a reopen derived from the store, and two label sets side by side (Pólya «ml2-b3»)

**What happened.** The third builder turned the remaining real meaning errors into vetoes. A «yes» whose quoted words state a day the question did not propose is rebound to that value. A take-back of an answer reopens the solved state because the store says so, not because the model listed a side effect. An independent reviewer relabelled 31 disputed cases; the builder did not adopt them but scored both label sets side by side from a quarantined overlay.

**Pitfalls.**
- A rule can pass its toy test and miss the real message: the calendar grammar did not read «پنجشنبه‌ست» (the fused copula), so the value rule never fired on the case it was written for. Run every new rule on the real outputs before the model run.
- A model run made before a schema errata is not the same experiment as one after it. Re-run instead of re-scoring old outputs.
- A per-item scorer cannot see effects the store derives (a reopen, a refusal that asks one question). Read the harmful items through the fold, or the numbers undercount the fix.
- A compactness bar on the prompt can leave no room for a new line. Then the verifier has to carry the rule alone.

### How to Apply Elsewhere
1. When a closed answer quotes words that carry a typed value, check the type with the page's own grammar and rebind, never guess.
2. Derive state transitions (solved ⇒ open) from the stored records; treat the model's side-effect list as optional.
3. Keep reviewer relabels as a quarantined overlay until the owner adopts them; report both scores.
4. Put each contract ruling that is not yet settled behind its own default-off flag, tested two-sided.

## Update 2026-12-24 — a per-field «uncertain» that swallowed good items, a wrong line on a missing value, and an answer path that applies nothing (Pólya «ml2-b4»)

**What happened.** The fourth builder prepared the forecast family as the pilot switch. Reading the five «unbooked» forecasts one by one showed that two were not the model's fault: one uncertain forecast in a message made the checker hold EVERY forecast of that message, so a clear «80 % sure» next to it was lost. Another was a due the model called «unresolved» while the page's own calendar read exactly one day. On the arithmetic side, most false ✗ came from a calc judged on an input the checker had dropped: the line was judged on a missing value. And a rule worded «the answer to the shown question carries the close» could not be the page's behaviour, because the bound answer only records itself; the store close comes from the direct item.

**Pitfalls.**
- A hold keyed by field is too wide. Key it by the item the uncertainty overlaps.
- «Not judged» is not «wrong». A check that runs on a missing input must say so, or the user is sent to hunt for a slip that does not exist.
- Before you rule that an effect goes «through the answer only», check that the answer path applies that effect. If it does not, the ruling silently drops the effect.
- A share word in a long span can be about something else («one of them said his team halved»). Require the claim itself to have parts.

### How to Apply Elsewhere
1. Scope every «uncertain» hold to the items it overlaps; never let one doubtful item silence the clear ones beside it.
2. Give a check three outcomes — right, wrong, not judged — and show «not judged» whenever an input has no value.
3. Treat a model's «unresolved» as no reading: if the deterministic grammar has exactly one, use it.
4. Trace each closed-answer path to the store before writing a label rule that depends on it.

## Update 2026-12-25 — a dead rule from a missing context field, a verdict taken from a question, and a switch built on the shadow's own step (Pólya «ml2-b5»)

**What happened.** The forecast family's live mini-tour failed on 14 turns. Replaying the recorded turns through the page's own shadow step
showed three kinds of cause. (1) A rule that was correct but never fired: the live context builder left out the forecast's due day, so «after
the due» could never be true (only test contexts, built by hand, had the field). (2) The model settled forecasts from words that are not
outcomes — her question «so it came true, didn't it?», a hedge «I think it failed», a bare «yes!» before the due. (3) The model filed her
second forecast as «narration» and so it vanished. Each got the missing context fact, a flagged prompt line, and a page check that reads
only punctuation, numerals or the calendar. A real-model probe on the same turns with the new context then got 31 of 32 verdicts right.

**Pitfalls.**
- A rule tested only on hand-built contexts can be dead on the live path. Test it on the context the live builder makes.
- «Asked» is a property of the clause, not the sentence: a fact she states before her question is still stated.
- A look-alike bucket (others[]) is not «accounted for». A number no booking field reads is still lost.
- When a replay asks fewer questions than the recording, map the questions by text and drop answers to questions never shown.

### How to Apply Elsewhere
1. Build one function for «apply one model output» and call it from both the live turn and the offline replay.
2. For every rule, assert on the real context builder that each field the rule reads is present.
3. Put each guard where it belongs: missing facts into the context, meaning into the prompt, and only closed-class checks in the page.
4. Before a switch, replay every recorded turn with it on, and probe the real model only on the turns the replay cannot fix.

## Update 2026-12-25 — «the other side already asks» must mean the same question, and one decider means switching the old one off (Pólya «ml2-b6»)

**What happened.** The forecast switch's second live run failed 8 of 12 scenarios. Five root causes were page-side and could be checked
on the recorded turns. (1) The rule «no page question when the coach's reply asks» tested for any question mark, so a coach question about
something else hid a question she needed. (2) A held, two-reading percent got only a notice, not the closed question. (3) Completing a held
forecast took any percent of her fix as her confidence, and kept the reading she had just ruled out as the claim. (4) Her own stated
tolerance was refused as «another number». (5) The coach's old verdict action still settled records beside the new store — two deciders —
and its settles were then treated as her hand verdicts, so the store could never reopen them. Each got its own flag and a red test from
the recorded turn. A real-model probe on the 20 turns whose context changed brought run 2 to 32 of 32 verdicts right, with no question on
a turn where none was allowed and no needed question missing.

**Pitfalls.**
- «Already asked» is about the content of the question. A test for a question mark is a test for punctuation, not for the same question.
- When the model writes a structured value (`fix_value`), take it from there. Re-reading numbers from its span undoes the model's decision.
- A component you replace keeps acting until you switch it off. Its effects can also look like the user's own, which blocks the new owner.
- Fixing an early turn changes the context of every later turn. The recorded outputs after it no longer fit, so probe those turns.

### How to Apply Elsewhere
1. Define «the other side already does X» by a checkable link to the same item: a quote of the user's words or one of the item's numbers.
2. When a structured field and a free span disagree, the field is the model's statement. Use the span only to verify it.
3. Under a switch, gate every old decider, including actions another agent sends. Mark what an old decider wrote so the new owner can still change it.
4. After each fix, list the later turns whose context it changes, and re-run the model on those turns before claiming the result.

## Update 2026-12-25 — check the recorded turn before trusting the diagnosis, and a number has a token behind it (Pólya «ml2-b7»)

**What happened.** The third live run of the forecast switch passed 7 of 12 scenarios and left seven root causes. Five were page rules that
read too much: a tolerance rule that only ran on a model verdict, a hold that also swallowed a late verdict naming its own card, «the coach
already asks» satisfied by any of her numbers, a clause splitter that cut «7.4» and a TeX formula in two, and one verdict word bound to two
forecasts. One diagnosis was wrong: the run report blamed the «coach already asks» check for a missing card, but on the recorded turn the
model had returned no item at all, so the check never ran. Each rule got its own flag and a red test from the recorded turn; the model-side
gap got a prompt line and a real-model probe, which then gave the needed item.

**Pitfalls.**
- A report's root cause is a hypothesis. Re-run the recorded turn and read the actual skip / ask trail before fixing the named rule.
- A number read from text has a token behind it. «74.6 percent» also reads 0.746 and «43 million» also reads 43 000 000; a rule that picks a
  tolerance or an outcome must take each from its own numeral, never two readings of the same one, and a unit word alone is no number.
- A splitter on «.» and «,» cuts decimals and formulas. Treat a mark between digits, and anything inside $…$, as part of the token.
- Broadening a candidate set for one check (all open rows) can loosen another check that uses the same set (a quote of any row). Keep the
  set each rule needs.

### How to Apply Elsewhere
1. Before fixing a reported cause, replay the exact recorded input and confirm that the named rule actually ran and decided the outcome.
2. When a rule needs two numbers from one text (a limit and a value), take them from two different tokens, and test with unit-bearing look-alikes.
3. Tokenise numbers and formulas before splitting text into clauses.
4. When a fix widens what a check looks at, list the other checks that read the same widened set and test each on the recorded look-alikes.

## Update 2026-12-26 — a fix must hold on every sample, and the model must see what it is asked to name (Pólya «ml2-b8»)

**What happened.** The fourth live run passed 9 of 12; the three failures all came from model outputs that differed from run 3 on the SAME
text: an objection read as a fix of the whole message (both verdicts of it reopened, then her «it failed» asked again), a bare «70 percent»
filed as a new forecast whose claim was her algebra step, and a share percent filed as a «guess», which silenced the two-readings check.
The page fixes were small; the hard one was the objection. The page reads no outcome words, and the model could not name the disputed
forecast because settled forecasts were not in its context — its first instinct was to put «failed» into a number field, which validation
rejected. Listing the settled forecasts in the context (behind the flag) let the model give her new verdict by id on 3 / 3 samples; the
page then reopens only that verdict and books hers. Probing look-alikes found one older rule (a late verdict closing its card) that
depended on how wide the model's span was; it now reads her sentence.

**Pitfalls.**
- A model answer that fails validation and is retried can lose the meaning («failed» in a number field ⇒ ""). Read the first try when a
  meaning goes missing.
- The model cannot reference what the context does not list. If the page needs the model to point at a record, the record must be in view.
- One recorded sample hides variance: the same message gave an item, a guess, an uncertain item or nothing across samples. Test the page
  rule against every shape the model produced, not just the one that failed.
- Making a quiet path ask can also make the model's own uncertain items ask; mark the page's own question apart from the model's.

### How to Apply Elsewhere
1. For every model-dependent fix, sample the model at least three times on the failing input and on its look-alikes; require all to pass.
2. When the model must name an existing record, put that record (with its id and its source) in the context, behind a flag.
3. Keep a rule that decides which records an edit touches narrow: the record the edit's own words point to, never every record of the source.
4. Compare the retries of a structured call, not only the final accepted answer.


## Update 2026-12-26 — «her word is her verdict» needs a floor: the record she already gave (Pólya «ml2-b9»)

**What happened.** After the page learned to book a person's new verdict when she objects to an old one, a look-alike showed the cost:
«I don't accept that verdict; it came true — one box was broken, otherwise 22 would have been enough», while she had said «23 boxes went»
for the forecast «22 boxes suffice». Booking it would inflate her calibration. The fix keeps the meaning with the model (it reads her new
verdict) and gives the page only a numeric check it can do without a word list: the row remembers the outcome numbers of the clauses that
settled it; a flip that brings no new outcome number (the model's own reading of her fix) is held — the old verdict stays, the row is
marked disputed, the person sees why and keeps the final say on her own ledger page.

**Pitfalls.**
- Number readers also read number words («one of the boxes» ⇒ 1): «does her objection give a new number?» must come from the model's
  structured reading of her fix (fix value, the words it replaces), not from every number in her message.
- Rows written before a new rule have no recorded numbers; treat them as before, never guess.
- A manual override on a page the store writes through must be marked as manual, or the next sync overwrites it.

### How to Apply Elsewhere
1. When a user may overturn a recorded judgement, check the overturn against the evidence already on record, and hold (not reject) a
   contradiction: keep the old value, mark it disputed, show why, leave the final change to the user's own hand.
2. Record the evidence when the judgement is made (e.g. the numbers it rested on), not when it is disputed.
3. Decide «is there new evidence?» from the model's structured reading of the edit, not from surface tokens of the message.

## Update 2026-12-26 — a question the page asks must remember what it is about, and a hold is never silent (Pólya «ml2-b10»)

**What happened.** The page asked «hit or miss?» about her result against an approximate forecast; the script then resent the same message,
which parked the card; her next message («it came true; order and first digit are enough for me») was both her answer to that card and a
direct verdict on the same forecast. The page held both, silently, because the card was «not the question shown right before» — a rule
written to stop words that fit a parked card from settling ANOTHER forecast. The card did not record which forecast it was about, so the
page could not tell «the same forecast» from «another one».

**Pitfalls.**
- A clarifying question built from an ambiguous reading must carry the target it was built for (here: the forecast), or every later rule
  that has to decide «is this the same thing?» falls back to the strictest hold.
- «Shown right before» is a proxy for «nothing changed since»: a resend of the same message (or a message that booked nothing) changes
  nothing; make the proxy explicit instead of letting a duplicate message park the question.
- A hold that tells the user nothing is indistinguishable from a lost input: whenever a stated judgement is held, say so in one line.
- Showing more of the user's own clause beats rewriting the recorded claim: widening the stored claim would also pull in hedge words.

### How to Apply Elsewhere
1. Attach the target id to every clarifying question when it is created (from a check the app can verify), never only its text.
2. Accept a late answer when the question is the only open one, nothing changed since it was asked, and the answer and the direct statement
   agree on the question's own target; keep holding when the target differs.
3. Every held user statement gets one plain line: held, and why.
