---
title: "One clock, one scheduler — making spaced/longitudinal features testable over simulated days"
tags: ["scheduling", "spaced-repetition", "testing", "playwright", "clock", "reminders"]
topic_canonical: "one-clock-one-scheduler-for-multi-day-tests"
source:
  type: "claude-code-task"
  origin: "claude-code"
  imported_at: "2026-10-17T12:00:00Z"
created_at: "2026-10-17T12:00:00Z"
updated_at: "2026-12-20T09:00:00Z"
merged_from: []
---

# One clock, one scheduler for multi-day features

## 🎯 چالش / Challenge
A client-side app grew a dozen features that each "come back in N days" (flashcards, review cycles, follow-ups, reminders). Each kept its own
copy of the interval table and its own `new Date()`. Results: the code drifted from the method it implements (a 3-day step where the method
says 6), reminders went stale after the user acted, a "retired" flag was read but never settable, and nothing could be tested over weeks
without real waiting. Patching only the app's `today()` in tests produced mixed state (records still stamped with the real clock).

## 💡 راه‌حل / Solution
1. **One clock:** `app.now()` (+ `nowMs`, `nowISO`) that every "now" goes through — the date helper, record timestamps, private module
   helpers, throttles. With no offset it is exactly `new Date()` (behaviour unchanged).
2. **Two ways to move time:** (a) the test browser's global fake clock (Playwright `page.clock.install` / `setSystemTime` + reload) — moves
   `Date`, timers and every helper together; (b) an in-page day offset for human-style runners, enabled only in an explicit dev mode, persisted
   across reloads, accumulating, visibly flagged, and tagging records created under it so they never enter the real user's views.
3. **One scheduler registry:** every dated thing registers a *source* (`list(day) → entries`) with a unique key `kind:id[:track]`; the
   registry gives `all/due/next`, "today" lines, and reminder sync (send once per key+due, cancel when the entry disappears).
   Old schedulers are wrapped as sources instead of rewritten; their duplicated constants are routed to one copy and quarantined.
4. **Policies quoted from the method's own text:** each interval policy stores the exact sentence it implements; a test asserts the quote
   exists in the source text, so code and method cannot drift silently. Methods without a stated interval get no policy (never the generic ladder).
5. **Reminder capture stub** replacing the host's `remind()` so tests assert payloads without sending anything.

## 🧪 نمونه کد (Anonymized)
```js
var CLK = app.clock = { off: 0 };
app.now = function () { var d = new Date(); if (CLK.off) d.setDate(d.getDate() + CLK.off); return d; };
app.today = function () { var d = app.now(); return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); };
sched.register({ kind: "fcast", today: true, remind: true, types: ["fcast"],
  list: () => store.all("fcast", x => x.due && !x.outcome).map(x => ({ id: x.id, due: x.due, txt: x.q })) });
// test: install fake clock → act → flush → setSystemTime(+n days) → reload → assert today lines + captured payloads
```

## ⚠️ نکات حیاتی / Pitfalls
- Never fake time by patching only `today()`; created/updated stamps stay real and comparisons mix clocks. Provide a check that detects it.
- After a backward jump, in-memory throttles are stale — always reload; flag "stale" when time goes backwards without reload.
- A fake host object for capturing reminders can flip the app into "host mode" if installed before data load; install it after load.
- Overdue reminders: keep the original due date. Bumping it to "today" re-arms the server reminder every day the app is opened.
- Timezone: compute local days (not UTC slices) and test the midnight edge with a timezone-pinned browser context.

## 🔁 چطور در جای دیگر اعمال کنیم / How to Apply Elsewhere
- [ ] Grep for `new Date()` / `Date.now()` used as calendar time; route them through one `now()`.
- [ ] Add a dev-only offset (URL + persisted), a visible flag, and tagging of records created under it.
- [ ] Create a registry with unique keys; wrap existing schedulers as sources before rewriting anything.
- [ ] Store the method's own sentence with each interval policy and test that it appears in the method text.
- [ ] Stub the reminder transport in tests; assert one payload per (key, due) and a cancel on close.
- [ ] Write multi-day tests: fake clock → act → flush → jump → reload → assert, including late returns, pauses and timezone edges.

## 🔗 References
- مرتبط: two-sided-needs-judging-for-scenario-tours

## Update 2026-10-18
**One act, one owner of its schedule.** A single scheduler is not enough when the *same act* is stored by several features (a practice case, a fixed 1-3-7 cycle
of three separate dated records, a spaced review of the same problem, a reconstruction card, a chat plan and a "small step" card). Each kept its own dates, so a
session logged in one never closed the others: stale "day 1 / day 3" lines stayed on Today for weeks and the owning record said "no due date".
- Pick ONE owner per act (here: the practice case) and make every linked record *derived state*: on every save, recompute the owner's plan and write the linked records from it
  (exactly one visible current step, later steps "held", passed/superseded ones closed with a reason — never deleted).
- Keep the cross-check function (the owner's own due list) independent of de-duplication: mark the owner's entry `dupOf` the visible record instead of dropping it.
- Late success is evidence too: a recall that succeeds *after* its window passed every shorter step and earns the next rung above the interval actually survived;
  only a late *failure* restarts the cycle.
- Two-stage forms: a prediction must become its dated record the moment it is written (draft included), and questions that only make sense after outcomes must be
  hidden until an outcome exists — otherwise records are dated after their own result.
- Link "same act" across features only by content overlap with a one-click confirm (identical text = automatic); never auto-link unrelated items.

## Update 2026-10-18 (round 21)
**Evidence of stability is a run, and "late success" is one success.** A rule that let a late success "pass every shorter step" turned one success after a regression
into "stable". Keep two things separate: the *schedule* may reward a late success with a longer next interval, but the *evidence* counts successes since the last failure,
one per session, until it reaches the method's own step count. Any failure — early, on time or late — restarts the run; never label a failure "early".
- When the method's steps run out without stability (late success, or a different exit criterion), derive the next gap from the system's own ladder — never index past the
  end of the step array (that produced a NaN due).
- A running worksheet whose rows are dated records must be *reopened*, not recreated, by every "continue" button; otherwise outcomes land in empty rows and never reach the record.
- Use one date parser for every due field; a second, weaker parser silently drops local-language dates.
- Identity checks across helper calls: a helper that returns fresh wrapper objects (`{p, s}`) makes `a.x === b.x` always false — compare the underlying record (`a.x.p === b.x.p`).
- "Late" in the daily list must use the same threshold as the judgement of a session (exclusive window end ⇒ expose the last on-time day).


## Update 2026-10-19 (round 23)
**One line per act is a final pass with evidence, not a rule inside each feature.** A daily list assembled by many stacked layers (each feature adds
its own line) cannot dedupe locally — no layer sees the others. Add one last layer that gives every line an *act identity* and merges lines that are the
same act; keep the owner line (the one with the person's answer buttons) and fold the rest under it ("same act: …"), never deleting a record.
- Identity only from evidence: a stored link (plan ⇄ prediction, plan ⇄ case), the same subject for retrieval acts (card, blank sheet, solve review of
  one problem), or — for commitments (plan, follow-up, prediction, promise) — the same due day plus content overlap (text vs text, or text vs the
  other record's *source message*; a looser threshold inside the same session). Merging every line of one problem without evidence is wrong:
  a step, a pause and a promise about one problem are different acts.
- Answering the owner line answers the folded ones that are the same state (a plan done closes its follow-up), but not ones with different
  semantics (a plan done is not its prediction's outcome).
- Give each line a machine id at the source (`dl`, `pids`, `prom`) so the final layer never parses display text.
- Relative words in a quoted commitment ("tomorrow morning I'll call") need the day they were said next to them when the line is shown later.

## Update 2026-11-15
- **A fixed calendar date in a test is a once-a-year time bomb.** A browser test typed the user's own day «25 Aban» and asserted
  "the step shows the user's date and NOT tomorrow's". On 24 Aban the two are the same day, so the assertion contradicted itself and the
  merge gate went red on unchanged code. Fix in the test (not the product): if the fixed date resolves to tomorrow, pick another day
  («27 Aban»).
- **How to apply elsewhere:** when a test asserts that two dates differ, derive at least one from the test's clock (today + k), or
  guard the collision explicitly. Before you trust a "red on unchanged main", ask whether today's date is special for the test.

## Update 2026-11-17
- **Weekday-dependent bugs hide until the suite runs on that weekday.** A date rule written as «the first such weekday after today» is right on
  six days of the week and wrong on the seventh (on a Tuesday, «Wednesday, not Tuesday» became tomorrow instead of the Wednesday of the booked
  Tuesday's week). Two old tests had also hard-coded a calendar date that later slipped into the past.
- **Rule:** any test whose expectation involves a weekday or a relative day runs on all seven weekdays: freeze the page clock per run
  (Playwright `page.clock.install({time})` before `goto`, or `setSystemTime` between runs in one page), and compute every expectation from the
  frozen day in the test, never from the machine's clock. Installing the clock at «now» first keeps the rest of an old suite unchanged.
- **Replacement rule for weekdays:** a weekday that replaces a booked weekday is read from the replaced date — the same weekday nearest to it (the other one if passed); a «calendar week» rule looked right on the motivating example but broke two older verdicts at the week boundary;
  a correction that keeps the same day word is a «what» correction and never moves the date.

## Update 2026-11-17 (round 29, «dates»)
- **One judge must see every store before it calls something ambiguous.** «I called» was checked for ambiguity only among *booked* records, while the
  same acts still waiting in the page's own date question were closed by a second path. Each path saw one candidate, so neither asked «which?». Rule:
  gather candidates from every store that can hold the act (booked plans, booked deadlines, open questions — deduplicated by act), decide once, and
  let no other path close the same thing.
- **Seven-weekday runs catch test sentences, not only code.** A fixed sentence («Tuesday of next week, ⟨written day⟩») is consistent on the bank's own
  weekday only; on others the two readings differ and the right behaviour is to not guess. Build the sentence from the frozen clock and assert the
  no-guess path where the readings disagree.
- **A year-less date that has passed is not «next year» by default.** Use the nearest occurrence (past this year vs. coming next year) — it follows from
  the data, needs no tolerance constant, and keeps «1 Farvardin said in Esfand» in the future.

## Update 2026-11-27
- **The seven-weekday rule has to be applied to OLD tests too, not only to the ones written after the lesson.** A test written one day before the
  rule («Friday I sign the contract» → «yes») stayed on the machine clock; it was green for ten days and closed the merge gate for every routine on
  its first Friday, parking another routine's unrelated work. The product was right: on the named weekday itself it asks «today or next Friday?» and
  does not take «yes» as an answer.
- **Fix pattern:** install the page clock at «now» (other sections unchanged), make the scenario answer the ambiguity explicitly on the colliding
  weekday *and assert the no-guess path there* (question shown, vague «yes» books nothing, explicit day books), then re-run the scenario on the six
  other weekdays in a final forward-only block. Do not just swap the weekday word — that hides the collision instead of testing it.
- **How to apply elsewhere:** after adopting a clock rule, grep the existing suite for weekday words / relative-day helpers (`nextDow`, «tomorrow»)
  that still read the machine clock, and convert them in the same change. Probing all seven days also surfaces product gaps on days nobody ran
  (here: a reminder path without the two-way question that the plan path has) — record them even when the fix is out of scope.

## Update 2026-12-20 (round 31, «dates»: lifecycle tests, and a regression that was a second reader)
- **A pending question needs a state for "its day passed unanswered".** The old machine had ask → booked / withdrawn / lapsed, and
  "lapsed" silently deleted the row (and turned the linked plan into an undated promise). Single-turn corpus tests could never see it;
  only a day sequence did (ask on day 0, nothing on day 1, look at «today» on day 3 before and after a message, day 5, then "done").
  The fix is a sixth state, in place on the same record: an open undated row «its day (X) passed — done? or a new day?» that keeps its
  links, answers to "done" / a new day / "withdraw", and is rendered identically whether or not a message has arrived since.
- **Generate the days from the run's own "today", never from a calendar literal.** The test freezes the page clock at 10:00 of the day
  it runs, loops over seven weekday offsets, and builds every expected date with the page's own calendar (`addDays`, `fdate`, the
  Jalali month-day of `today − 33`). A month-day "already past this year" or "half a year away" is generated, not typed.
- **Bisect on built pages, not on branches.** Each merge commit of the previous round was archived (`git archive … | tar`), built in a
  scratch dir and replayed against the same frozen fixture; one run per page. The regression came from a rule added for a different
  sentence (a colon-framed one-clause ask) that also fired when the whole edited message was re-read on an ✏️ turn — the root was the
  edit path re-reading untouched clauses, not the new rule. Fix the reader that over-reads, keep the rule.
- **A "regression" can be a different input path.** The other one reproduced on the previous round's base too: the model now reported
  the plan with the past date, and the plan path built next year on its own. Show that with the base replay before touching code.
