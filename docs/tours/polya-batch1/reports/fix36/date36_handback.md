# date36 — hand-back (round-36 fixer: date and plan readers, recurring plans)

Branch `fix36-date36` (pushed), base aaf3d561. Head: see the last commit of the branch (this file is part of it).
Proof: `apps/learning-architecture/tests/test_tour1_r36_date36.js` on `tests/fixtures/r35_tour/` (packed with `tests/r35_pack.js`, the same file take36 wrote).
Red on the base build (aaf3d561): every id check red (8 named failures) + 4 exceptions where the look-alike uses a new API; look-alikes that use old APIs green. Green on head; every flag two-sided.

## Per id
| Id | Status | Root (page path that decided) ⇒ now | Flag | Proof |
|---|---|---|---|---|
| **B35·D2** nB1 p11 (S2, regression) | FIXED | a47 `ARB.provide("prior")` counted the verdict ledger as the previous turn's question while `turns ≤ 1` — the ledger of p9 had had p10 as its reply turn, so at p11 «آره.» saw two «last» kinds ⇒ «کدام؟» ⇒ a41 reader booked nothing. Not the a41 `R.generic && !other.length` branch (that one books once the arbiter gives the date). r34 differed only by model variance (its p10 `prior` fixed step 2, so the ledger had no open decision). Now: «previous turn» = ledger built/updated after her previous message, or no reply turn yet (`turns < 1`). | DT36_PRL | `B_nB1` (books «نصبِ سرامیک — ۳۰ آبان»; the second dated plan still gets its own question); look-alike `B_nB1_prior_last` (at p10 the same ledger IS last) |
| **B33·D21** oB1 p26 (S3, reopened) | FIXED | a41 `PR.dateAnswer` `exNo` took any bare «ثبت نکن» as «تاریخ نه» for the newest date question, also one that had already «بی‌جواب ماند». Now a bare «ثبت نکن» answers a date question only when that question was put in the page's previous turn (`first`) and the arbiter did not read it as ambiguous; an unanswered one closes only with the page line's own words («تاریخ نه»). | DT36_NOR | `B_oB1` (dinner question stays in «امروز»); look-alike: «تاریخ نه.» still closes it |
| **C35-9** aC3 p42 (S3, regression) | FIXED | a41 `doneFromHer28` `unseen35`: any older gone31 («روزش گذشت») row of a plan the model saw by id let the page suggest it — the «شنبه می‌رم بانک» row was many messages old. Now the exception is only a row asked right before her message (the seen35 sense). Also: a past report whose last possible day (`pastDay28`/`relPast31` of the model's verified `past`) is before the candidate's own day (booked day, or earliest asked day) is not that candidate (`PR.afterPast36`) — here the asked day options were inside «ماهِ پیش», so the seen-rule is what fixed it. | DT36_SEEN, DT36_PAST | `C_aC3` p42; look-alike `afterPast36` after/same/before |
| **C35-5** s22 p25 (S3, regression) | FIXED | a41 `PR.datePend` ✏️ re-read skipped every `free` item, including the gone31 row of the edited plan (its day 5 Aban had passed; in r35 the model's p17 plan.when made the day pass before the ✏️). Now the gone31 row of the plan whose source message was edited is re-read like any asked item ⇒ «این روز (۲۵ مهر ۱۴۰۵) گذشته — کدام روز؟». | DT36_EDG | `C_s22` (old «۵ آبان» row replaced; the other gone31 row untouched) |
| **C33-17 residual** aC3 p11 | FIXED (replay) | the new-session «ماهِ دوم هم ۶ میلیون … همان «از اولِ آبان هر ماه …» بود؟ انجام شد؟» came from the same old-gone31 exception (the model saw pl1 by id) ⇒ gone with DT36_SEEN. For a recurring plan (`every`) an occurrence report is never a done-suggestion (closing has no effect; the model's plan_done logs the occurrence). | DT36_SEEN, DT36_REC | replay diff C_aC3 p11; `C_aC3_REC` (sugg) |
| **R35-REC** (gap sheet #101) | FIXED page side; live proof needs the next tour | new model field `coach_state.plan.every {unit: day\|week\|month, n, quote}` in the «# گزارشِ وضع» contract (a27 STATE_X). Page verifies (`PR.every36`): quote in her message, a recurrence word, unit/n = what the word says. Accepted ⇒ one plan with `q.every`; a passed day rolls to the next occurrence with no ask (`roll36`, history `q.occ`) in `plansDue`/`plansDueR18`/«امروز»; plan_done of one occurrence logs it and keeps the plan open at the next (`occDone36`); plan.same of a recurring plan ⇒ no second row, no second day question (`same36` filters the own-day reader for that sentence); an asked day of a recurring plan that passed rolls the same question to the next occurrence (`rollItem36`) instead of «روزش گذشت — انجام شد؟»; «امروز» and the model's plan list show «🔁 هر ماه» and the next occurrence. Nothing extra is asked. | DT36_REC | `C_aC3_REC` (verify ± look-alikes, next occurrence, one row, roll without «انجام شد؟», same ⇒ no row, plan_done ⇒ open at next, no done-suggestion) |
| A33-26 (s01 second rent row) | OPEN until live | the recorded replies carry no `every`; with `every` + `same` the second mention makes no row (unit-proven above) | — | — |
| **A35-8** s01 p17 | FIXED | a41 `herLater` (runs before the date reader) made a «↩ خواسته‌ای که گذاشتی برای بعد» promise from «باشه، جمعه پیگیری کن», the same answer that booked «تا جمعه امضاش می‌کنم» on Friday. Now: a promise made by this message whose day equals the day a plan was booked to in this same turn (plan day before/after the date reader — record, not words) is closed as that plan (`PR.later36`, `doneBy: booked36`; not deleted). | DT36_LATER | `A_s01` (one record; Today without «↩»); look-alike: a later-wish with no plan booked on its day stays |
| D31-27 oD1 p17 | OPEN — assigned to fcast (rulings36 §date36-1) | «تا پس‌فردا انجامش میدم» is a plan sentence beside the forecast sentence; giving the 🎯 that day is meaning. Needs a model field (e.g. `fcast[].when` = her own day words, verified in her message) — not added in this cycle (fcast contract, and no recorded reply could prove it). | — | — |
| D31-36 tD4 | NOT-MINE | in round35D tD4 the id D31-36 is the 🎯 confidence ask («تقریباً مطمئنم» ⇒ only the coach asked the %): fcast family. The watch «past plans drop off the open list after one unanswered ask» (tD4 p29/p49) was not investigated in this cycle. | — | — |

## Flags (all default off; `APP.Q31`, presettable via `window.__llaQ31`; REMOVAL_CANDIDATES «Round-36 date36»)
DT36_PRL · DT36_NOR · DT36_PAST · DT36_SEEN (also honours bind35's BD35_R3) · DT36_EDG · DT36_LATER · DT36_REC.

## Replay (7 r35 runs, 909 turns; BASE = base build, NEW = head; same harness) — 189 changed turns
| Run | Changed | Class |
|---|---|---|
| B_nB1 | p11→ (26 turns) | intended — B35·D2 booked; the rest is the cumulative message list (same turn) |
| B_oB1 | p26→ (28) | intended — B33·D21 no close; the dinner question stays in «امروز» |
| C_aC3 | p11→ (85) | intended — C33-17 residual noise ask gone (p11), C35-9 ask gone (p42); cumulative lists |
| C_s22 | p25→ (7) | intended — C35-5 «کدام روز؟»; side effect: the next message's «بی‌جواب ماند» line names this newest question instead of «مهلتش تا پنجشنبه‌ست» (that question stays in «امروز», verified in the dump); 2 turns (29, 39) environment (record ids) |
| A_s01 | 37 | intended — A35-8 (no «↩» in «امروز», 371→); environment — dossier/time ordering and record ids (113–261, 314, 366); 312 `every` key on plans (removed in the head commit b81b6d22: the field is set only when verified); 386 a `dueList().slice(21)` eval shifted by the removed «↩» row (the row it showed is still in «امروز») |
| D_tD4 | 4 | environment — 🎯 list order of same-second items (33–35, 52) |
| D_oD1 | 0 | — |
Unexplained: 0.

## Closed questions to her (distinct page question lines, these 7 replays): 97 ⇒ 96
Gone: 3 (nB1 «کدام؟» — wrong; aC3 p11 «… انجام شد؟» — noise; aC3 p42 «… انجام شد؟» — noise). New: 2 in s22 (the needed «۲۵ مهر — کدام روز؟», which the C runner listed as «needed but missing», and its next-turn reminder line). oB1: one wrong close line gone (not a question).

## Gates
- `test_tour1_r36_date36.js`: head NO ERRORS (all 13 blocks); base red as above.
- docs gate 14 passed; `build.py --check` in sync.
- Page tests on the head build: see «Regression runs» below (three date banks red, pre-existing on base, cause bind35).

## Regression runs
Final build (b81b6d22 src): `test_tour1_r36_date36` NO ERRORS (13 blocks); `test_tour1_r35_bind35` NO ERRORS (rerun on final; the first run on the pre-b81b6d22 build had 1 red: «BD35_R3 on» old path — fixed in b81b6d22 by letting DT36_SEEN's rule honour BD35_R3).
Green: r35_take (rc 0), r35_stale35 (12 replays), bind_oracle 373/373, r31_answer 8/8, r32_dates PASS (53 closed questions), r32_corr (17 runs), r33_bigint, r27_dates_bank 51/51.
**Three date banks red — PRE-EXISTING (same red set on the base build aaf3d561, before any date36 change); cause = bind35's round-35 rule BD35_SHOWN/BD35_R3, not date36:**
- `r28_dates_bank` 46/48 (R3 #16, #18, TK33_DONE old-path mode): base red identically; on base with `APP.Q31.BD35_SHOWN` on ⇒ 48/48. The bank's stub coach is shown the plan ids (`coach.plShown35`) but never reports `plan_done`, so bind35 reads "the model saw it and did not close it" and the page no longer closes/suggests.
- `r29_dates_bank` 36/38 (R4 #3, #23): base red identically; base + `BD35_SHOWN` ⇒ 38/38. Same cause.
- `r31_dates` 32/33 («C211 «فرستادم» ⇒ ردیف بسته»): base red identically; base + `BD35_R3` + `BD35_SHOWN` ⇒ 33/33. Here the «روزش گذشت — انجام شد؟» row is only in «امروز», not shown in chat right before her message, so bind35's seen35 R3 rule does not take «فرستادم» as its answer.
- Owner of the fix: bind (the banks' expectations predate bind35; either the banks' stub must send `plan_done`/be treated as unseen, or the ruling on «a row in امروز counts as asked» is needed). Nothing changed by date36 here.
Also green on the final build: r26_today (63/63 runners, 52/52 bank).
Also green on the final build (second pass, rulings36 §date36-4): r32_ask 14/14, r33_stale (16 blocks), r33_take NO ERRORS, r34_disp PASS (22 blocks), r26_today, r33_fcast PASS (38 closed questions).

## Not run
- The other 105 runs of round 35 (only the 7 runs of this family were replayed).
- Live model behaviour with `plan.every` (next tour).

## Open ruling requests
1. D31-27: may the coach contract get `fcast[].when` (her own day words for the forecast's outcome, verified in her message), so a forecast stated beside «تا پس‌فردا …» gets that day instead of «بی موعد»? Without it the page would have to bind the plan sentence's day to the forecast by meaning.
2. Numbers: FIX36 gave date36 WORKLOG 208 / PROGRESS 205 / §12 143; on this branch the next free numbers were 206 / 203 / 141 (the docs gate refuses gaps), used here — renumber at merge.
