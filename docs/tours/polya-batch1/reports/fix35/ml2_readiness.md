# ML2 — family-by-family readiness for the live mini-tour switch (design §7.4 item 4 / §8)

Read-only analysis, 2026-12-24. Base: worktree `S/wt_ml2b3`, branch `ml2-b3` @ 94d02da2 (S = /tmp/claude-0/s/967059300564/scratchpad).
I edited nothing in the repo, ran no browser or page test, and ran only node scripts that read and score. They are in `S/ml2ready/`:
- `score4.js` gives the per-field P/R on 4 sets (`rep.json`);
- `allclass.js` lists every let-through wrong item of every field, auto-split into SAME effect, DIFF or SPURIOUS (`allclass.json`);
- `effect.js` folds the label and the model output over the same context and compares the store each family would show (`effect.json`);
- `why.js` and `ctx.js` are per-case readers.

Outputs are the b3 runs scored by the b3 code: eval = `recorded/gemini-3.5-flash.b3` (986 cases); r34 = `recorded/gemini-3.5-flash.r34b3` (465 turns on the re-recorded x6 contexts; the reference is the runner-authored output, not a gold label). Current labels are compared with the quarantined ruled overlay `ruled35/overlay.json`. Flags ML2_A10 / A2 / A4 are OFF, as in b3's own numbers. My totals reproduce b3's: harmful eval 113 ⇒ 102, r34 73 ⇒ 71.

## 0. Bottom line

**No family is READY. FC is NEAR. ST, TK and DATE are NOT READY but each has a short, named list of fixes. STORY, LOOP and STAGE are NOT READY and are also short of evidence.** STAGE also cannot pass gate item 2 yet: the store-side 🧭 is not built (design §7.4 (2)).

Across the three runs (b1 → b2 → b3), the real irreversible errors stayed flat:
- eval: 18 → 15 → 15 (16 on the ruled labels);
- r34: 15 → 5 → 8 (13 ruled; the b3 r34 run uses the new x6 contexts).

Every run brought 2–4 **new** real shapes: b2 had inf_03 and inf_25; b3 has gr04, un18, pwA1 t4 and tD2 t14. So a family with zero real errors on one run is not yet evidence of zero on the next. READY needs zero on **two consecutive runs** (see §2).

## 1. Families ⇒ fields (from the code, not guessed)

The seven switch families are `SH.FAMILIES` in `a52_shadow.js` (design §7.1/§7.3). Their fields come from the schema's `x-family` and the shadow's own per-family facts (`SH.ml2Facts` / `turnFacts`):

| switch | fields | the page effect it decides |
|---|---|---|
| ST | `calc` (+ datum edges via `parts.data`) | ✓ / ≈ / ✗ / ⟳ of her lines in the coach block «# حساب‌های ثبت‌شده» (a46 `ST.ml2CalcLines`); staleness = reachability |
| STORY | `problem_ref`, `new_problems` | which problem card each record goes under; new problem cards |
| TK | `retract` (+ `goal_update`: its old decider `goalUpd33` sits behind `TK33_PIN`; schema family GOAL) | corrections, undo, take-back of an answer, staleness after a fix, the pinned goal |
| DATE (+PLAN) | `plans`, `plan_done`, `deadlines`, `deadline_done`, `past` | 📅 plan / deadline rows, their days, closes, «how it went» |
| LOOP (+ASK) | `answers`, `sys`, `rhythm`, `uncertain` (the ask route) | the page's ONE closed question per turn and what her reply binds to |
| STAGE | `results`, `steps`, `check`, `stuck`, `role`, `lesson`, `parts.*` | routing (🧭 = a function of these records), «solved», teacher / role-play mode |
| FC | `fcast`, `fcast_update`, `fcast_verdict` | 🎯 rows, their p, settling (calibration) |

Not in any of the seven: GUESS (`guess`, `guess_res`; its old decider `predTurn23` sits behind `FC33_READ`), REG, AGE, DEFER, TASTE (`taste`, `best_q`), PREREQ (`prereq`, `cause`, `learned`) and `others`. They are listed in §5 for completeness, without a verdict.

## 2. The bar, and the threshold for "enough cases"

**READY** requires all of the following:
- 0 real meaning errors in the family's irreversible fields, on eval AND r34, under current AND ruled labels;
- 0 unread page-visible differences in its reversible fields (a difference counts until someone has read it);
- no disputed label in the family left unruled;
- the case count below met;
- stability: the same zero on the next run.

**Case threshold, derived from the gate itself rather than a convention.** The live mini-tour runs 12 scenarios that touch the family (§7.4 (4)) and must show **zero** defects in it.
- r34 is 21 real sessions with 465 turns, so a 12-scenario tour is about 12/21 = 0.57 of r34.
- The expected count of a field's items in the mini-tour is therefore k ≈ 0.57 × (its r34 items), and at least 1. This is a lower bound: the tour picks scenarios that touch the family.
- To expect fewer than one defect in the tour, the field's real-error rate must be below 1/k.
- With 0 errors observed in n items, the 95 % upper bound on that rate is 3/n (the rule of three).
- So the field needs **n ≥ 3k items with 0 real errors**, counted over eval + r34.
- At family level: 12 touching scenarios, each at least once, gives **≥ 36 family cases**.

| field | r34 items | k | needs n ≥ | has (eval+r34) | enough? |
|---|---|---|---|---|---|
| calc | 233 | 133 | 399 | 302 | **no** |
| problem_ref | 377 | 215 | 645 | 741 | yes |
| new_problems | 32 | 18 | 55 | 52 | **no (just short)** |
| retract | 74 | 42 | 126 | 148 | yes |
| goal_update | 0 | 1 | 3 | 19 | count yes, but **0 from real tours** |
| plans | 60 | 34 | 103 | 116 | yes |
| plan_done | 18 | 10 | 31 | 42 | yes |
| deadlines | 19 | 11 | 33 | 49 | yes |
| deadline_done | 7 | 4 | 12 | 26 | yes |
| past | 26 | 15 | 45 | 69 | yes |
| fcast / fcast_update / fcast_verdict | 32 / 5 / 21 | 18 / 3 / 12 | 55 / 9 / 36 | 69 / 26 / 46 | yes / yes / yes |
| answers | 1 (current) | 1 | 3 | 26 | count yes, but **r34 cannot judge it** (its reference has 1 answer under current labels) |
| sys / rhythm / uncertain | 7 / 2 / 20 | 4 / 1 / 11 | 12 / 3 / 34 | 27 / 23 / 56 | yes, but rhythm has **2 real-tour items** |
| results | 77 | 44 | 132 | 119 | **no** |
| parts.data | 142 | 81 | 243 | 217 | **no** |
| steps / check / stuck / role / lesson | 4 / 22 / 11 / 0 / 11 | 2 / 13 / 6 / 1 / 6 | 7 / 38 / 19 / 3 / 19 | 32 / 48 / 43 / 22 / 40 | yes; role and steps are **almost all bank cases** |

Family case counts (cases with any label item of the family, eval / r34):

| family | eval | r34 |
|---|---|---|
| ST | 40 | 103 |
| STORY | 20 new_problems (364 with a problem_ref ≠ none) | 31 (377) |
| TK | 90 | 71 |
| DATE | 168 | 105 |
| FC | 71 | 45 |
| LOOP | 98 | 29 |
| STAGE | 209 | 144 |
| GUESS | 42 | 25 |

## 3. The table (per family, per field)

How to read the columns:
- **cases / items**: label positives.
- **P / R**: the scorer's anchor-level precision and recall, current labels. A «⇒» shows the ruled value where it differs.
- **LT**: verified-and-wrong items (wrong and booked). They include span-boundary items.
- **real irr.**: real meaning errors in an irreversible field that pass the verifier. They come from b3's one-by-one read in `ml2b3_harmful.json`, re-checked here against the fold. The cell is split into **A** = applied (the store changes wrongly) and **F** = refused at the fold (nothing applied: one closed question, or silently lost).
- **visible diffs**: my fold comparison of reversible fields (label store vs model store, span-free).

| fam | field | eval cases/items | r34 cases/items | eval P / R | r34 P / R | LT eval / r34 | real irr. eval (cur ⇒ ruled) | real irr. r34 (cur ⇒ ruled) | visible diffs (reversible) |
|---|---|---|---|---|---|---|---|---|---|
| ST | calc | 40 / 69 | 103 / 233 | 96 / 93 | 94 / 82 | 51 / 123 | — (not an irreversible field) | — | **false ✗ on a correct line**: eval 3 ⇒ 4, r34 20 · missed ✗: r34 2 · staleness marks differ in 19 r34 turns (unread) |
| STORY | problem_ref | 364 | 377 | 91 / 97 | 85 / 91 | 37 / 59 | — | — | records filed under another problem: eval 21 paired, r34 44 paired (many r34 pairs are an id alias «t1#new:1» = «pb_l_…»; unread) |
| STORY | new_problems | 20 / 20 | 31 / 32 | 41 / 95 | 76 / 88 | 33 / 21 | — | — | **extra problem cards**: eval 27, r34 9 · kind/own differs: 4 / 7 |
| TK | retract | 73 / 74 (⇒74) | 71 / 74 | 92 / 95 ⇒ 95 / 96 | 79 / 86 ⇒ 79 / 88 | 69 / 55 | 6 ⇒ 7: A inf_24, (inf_06 ruled); A-in-eval / F-on-page r29_079; F gr04 (1Q), inf_04 (1Q), inf_12 (silent), inf_26 (silent) | 7 ⇒ 8: A dB1 t9, nB3 t15, dp2 t10, tD2 t19, (dB1 t5 ruled); F pwA1 t4 (1Q), tD2 t14 (1Q), dB3 t15 (no-op) · + page gap pwC1 t32 (1Q) · + contract gap tD1 t6 (withdraw lost) · + disputed reference pwC1 t27 (unruled) | data values differ eval 10 / r34 15 |
| TK* | goal_update | 19 / 19 | 0 / 0 | 100 / 95 | — | 10 / 2 | 1: A go16 (A2; held only with ML2_A2 on) | 1: A dB1 t10 · + disputed reference pwC1 t28 (unruled) | pinned goal differs eval 9 ⇒ 7, r34 2 |
| DATE | plans | 56 / 56 | 51 / 60 | 74 / 98 | 73 / 88 | 58 / 37 | — | — | days differ eval 14 / r34 7; extra plans 23 / 18. Of the 4 I read: pl136 is a **label error** (the label says «فردا» 10-18, she wrote «پس فردا»; the model's 10-19 is right); oC1 t13 «جمعهٔ بعد» is ambiguous (+7 days); dB2 t11 / s35 t12 are TK misses (her deadline fix is not applied, while the coach says it is). Lost repeats: story07, plan10, s35 t11 |
| DATE | plan_done | 23 / 24 | 15 / 18 | 100 / 100 | 100 / 94 ⇒ 88 / 94 | 10 / 0 | 3: A past05, close01, close03 (A1: «امروز جمعه‌ست» dates the close) | 0 ⇒ 2: dB2 t9, dB3 t9 (A13 duplicate close; the fold refuses the second close, so the effect is probably one close — verify) | close02: the plan stays open (a miss) |
| DATE | deadlines | 29 / 30 | 17 / 19 | 79 / 100 | 59 / 89 | 17 / 13 | — | — | extra deadlines 8 / 10 (e.g. «آزمون» as a deadline in rh07) |
| DATE | deadline_done | 19 / 19 | 7 / 7 | 100 / 100 | 100 / 100 | 7 / 2 | 2: A dd07, dd13 (a feeling booked as «how it went») | 0 | — |
| DATE | past | 43 / 43 | 26 / 26 | 71 / 86 | 66 / 88 | 20 / 21 | — | — | extra past acts 15 / 12 (low effect) |
| FC | fcast | 31 / 37 | 24 / 32 | 100 / 95 | 94 / 100 | 24 / 26 | (fcast with an outcome counts as irreversible: see un13) | — | 5 forecasts missed in eval (fcd03 ×2, fcd05 ×2, f29_183): her 🎯 is not booked |
| FC | fcast_update | 20 / 21 | 5 / 5 | 100 / 100 | 100 / 100 | 4 / 5 | — | — | 0 |
| FC | fcast_verdict | 21 / 25 | 18 / 21 | 96 / 96 | 100 / 100 ⇒ 95 / 100 | 6 / 7 | 1: A un13 (A11: a partial outcome settles a forecast whose period may be open) | 0 ⇒ 1: pwC2 t26 (A13: a direct verdict beside the which-answer) | f28_152: a settle missed |
| LOOP | answers | 22 / 25 | 1 / 1 (ruled ≈ 8) | 92 / 88 | 0 / 0 ⇒ 58 / 88 | 11 / 7 ⇒ 3 | 2: A un18 (a bare «نه.» with 2 open questions binds q3), A pl120 (A13 duplicate close) | 0 ⇒ 1: A A_s02 t12 (A3: «no» instead of her value «۰٫۰۷ متر») | — |
| LOOP | sys | 19 / 20 | 6 / 7 | 87 / 100 | 100 / 86 | 6 / 2 | — | — | extra 3 / 1 |
| LOOP | rhythm | 21 / 21 | 2 / 2 | 91 / 95 | 25 / 50 | 9 / 3 | — | — | extra 2 / 3 |
| LOOP | uncertain | 36 / 36 | 20 / 20 | 77 / 75 | 32 / 35 | 34 / 22 | — | — | **extra closed questions to her**: eval 14, r34 38 (gate item 3 «no rise in closed questions» is at risk) |
| STAGE | results | 41 / 42 | 68 / 77 | 39 / 69 | 33 / 64 | 55 / 127 | — | — | **extra FINAL results** (a spurious «solved»): eval 21, r34 11; final missed: 8 / 14 |
| STAGE | role | 22 / 22 | 0 / 0 | 92 / 100 | — | 13 / 6 | — | — | spurious teacher mode: eval 2, r34 6 |
| STAGE | stuck | 32 / 32 | 11 / 11 | 73 / 100 | 73 / 100 | 23 / 5 | — | — | stuck booked when the label says not: 12 / 4 |
| STAGE | steps / check / lesson | 26 / 28 · 26 / 26 · 29 / 29 | 2 / 4 · 21 / 22 · 11 / 11 | 90 / 96 · 53 / 96 · 97 / 97 | 43 / 75 · 52 / 77 · 79 / 100 | 7 / 4 · 27 / 22 · 7 / 11 | — | — | extra checks 22 / 15 |
| STAGE | parts.data / unknown / conditions / whole | 43 / 75 · 14 / 14 · 4 / 7 · 1 / 1 | 60 / 142 · 9 / 13 · 10 / 13 · 6 / 6 | 44 / 81 · 77 / 71 · 25 / 29 · 33 / 100 | 49 / 85 · 30 / 62 · 35 / 69 · 86 / 100 | 125 / 202 · 6 / 23 · 6 / 21 · 3 / 5 | — | — | a **dropped datum** (unit not in its span) turns the calc on it into a false ✗: this is the ST cause below |

### What she sees when each error happens (after that family's switch)

- **TK, retract applied wrongly.** Her row shows the new value «(اصلاح شد ⇐ …)», and the lines computed from it go «⟳ کهنه» in the coach block. The coach then works from data she never changed:
  - nB3 t15 rewrites every table's 7 to 8;
  - dp2 t10 corrects the wrong datum;
  - tD2 t19 moves a plan to the wrong day;
  - dB1 t9 rewrites a plan's text from a clarification;
  - inf_24 rewrites the COACH's sentence.

  Undo exists in the store, but she has to notice the error first. This is irreversible for her in practice, because the coach has already acted on it.
- **TK, refused at the fold.**
  - With a question (gr04, inf_04, pwA1 t4, tD2 t14, pwC1 t32): she gets one extra closed question about a fix she never made, or a correct fix is not applied.
  - Silent (inf_12, inf_26, dB3 t15; tD1 t6 «withdraw»): her real correction is lost and the old value stays.
- **goal_update applied** (go16, dB1 t10): the pinned goal at the top of the page changes to a wrong one, and every later coach turn steers by it.
- **DATE, plan_done dated by «today is …»** (A1): the plan shows ✓ done on a day she never named. **deadline_done.outcome** (dd07, dd13): «how it went» shows a feeling or an aside, such as «خداروشکر طول نکشید». **Wrong or lost day or repeat** on a plan (reversible): the 📅 row shows the wrong day or loses «every day», and the return check fires on the wrong day.
- **FC, un13**: a 🎯 is settled «miss» before its period ends. This is irreversible: it enters her calibration, and the store has no «unsettle».
- **LOOP, answers**: un18 closes a page question (date or goal) with «no» that she gave to the other question; A_s02 t12 records «no» instead of her value. The question is gone, so the page never asks it again.
- **ST, false ✗**: the coach block says «✗ … نتیجهٔ او … نمی‌خواند» on a line that is right, and tells the coach to let her «recompute that piece and find the slip». She is sent to hunt for a mistake that does not exist. **Missed ✗** (tD1 t11, t23): a wrong line is shown ✓.
- **STORY, extra problem card**: a new problem appears in her list from a question or an aside («قضیهٔ فیثاغورس از کجا اومده؟», «این کفش ۳۰ درصد تخفیف داره»), and her lines get filed under it.
- **STAGE, spurious final result**: the problem is marked solved and the coach routes to look-back. **Spurious teacher role**: the coach switches to teacher mode.
- **LOOP, spurious uncertain**: one extra closed question to her that turn.

## 4. Verdicts

### FC — NEAR
- **Enough cases:** 69 / 26 / 46 items against needs of 55 / 9 / 36.
- **Precision and recall** are the best of any family: P 94–100, R 95–100.
- **Exact errors in the way:**
  1. **un13** (eval, both label sets): a partial outcome of a forecast whose period may still be open settles it. This needs the A11 rule: a verdict only when the outcome's span covers the whole forecast, or its period is over. Otherwise hold it as uncertain with one question.
  2. **pwC2 t26** (r34, ruled labels): a direct verdict beside a which-answer (A13). Rule A13 first: one settle per forecast per turn; the which-answer wins.
  3. Five forecasts missed in eval (fcd03 ×2, fcd05 ×2, f29_183): her stated confidence is not booked. A live tour would show this as a need-map defect («I said 70 %, nothing recorded»). Read each one: held as uncertain is acceptable; silently dropped is not.
- After 1–3: re-run eval + r34 twice with 0 real errors in FC.
- GUESS is not part of FC, but `FC33_READ` covers guess-vs-forecast. guess P is 58 (eval) / 44 (r34), so the FC mini-tour must not count a guess booked as a 🎯 against FC unless it becomes a 🎯. Watch it.

### ST — NOT READY
Not an irreversible field, but the visible harm is large and direct.
1. **20 false ✗ in r34 (eval 3 ⇒ 4).**
   - **14 of the 20 (and 2 of the 3 in eval)** have one cause: the verifier drops an input datum (for example «unit «لیتر» is not in her span», tA1 t5), and the calc that names it is judged on a missing value, so `ok:false` and a ✗. **Page fix:** a calc with an unresolved input should be «·» (not judged), never ✗. Equivalently: don't drop a datum that a booked calc feeds; hold the pair instead.
   - **The other 6 are model readings:** an integer division read as `/` (f2_004 «۲۴ ÷ ۵ = ۴» with a remainder), scale (s02 t9 «150» cm vs m), a percent of a computed value (nB1 t7 ×2), pwC1 t1 ×2, pwC2 t4.
2. **2 missed ✗** (tD1 t11, t23): a wrong line is shown ✓.
3. **Staleness marks differ in 19 r34 turns.** Some follow the TK errors (nB3 t15, dp2 t10, pwC1 t32); the rest are unread.
4. **Count:** 302 calc items against the 399 the threshold needs.

After 1–3 are fixed and read, ST still needs about 100 more real-tour calc items. Recording one more real-tour round with a calc-heavy group is the cheapest way to get them.

### TK — NOT READY
- **Real irreversible errors:** eval 6 ⇒ 7 retract + 1 goal_update; r34 7 ⇒ 8 retract + 1 goal_update. About half are applied.
- **Applied, each needing a ruling or a rule:**
  - A8 (dp2 t10): the target is the replacing datum, not the chain's datum;
  - per-table datum (nB3 t15);
  - A7 (dB1 t9): a clarification is no fix;
  - A4 (tD2 t19, and dB1 t5 ruled): a day inside an edit. ML2_A4 would verify it, but the recorded contexts have no `prev[].at`;
  - inf_24: a target in the coach's message must be refused by the verifier (a said fix may target only her own messages);
  - inf_06 (ruled);
  - goal_update go16 (A2: the flag exists and is OFF) and dB1 t10 (a later aim taken as the session goal).
- **Refused at the fold:** b3 open question 1 (hold target-without-fix / fix-without-target as uncertain) would turn the silent losses inf_12, inf_26, dB3 t15 into one honest question.
- **Contract gap A6 (withdraw):** tD1 t6 loses her withdrawal.
- **Unruled disputed references:** pwC1 t27 / t28.
- Counts are enough. goal_update has 0 items from real tours.

### DATE (+PLAN) — NOT READY
- **Real irreversible errors:** eval 5 (A1 past05, close01, close03; outcome-as-feeling dd07, dd13); r34 0 ⇒ 2 (A13 duplicate closes dB2 t9, dB3 t9).
- **Exact rules needed:**
  - A1: a «today is X» sentence is no date of the act;
  - an outcome span must describe how it went, not a feeling or an aside;
  - A13.
- **Reversible days:** eval 14 / r34 7 rows differ in day or repeat. I read 4: one label error (pl136; the label should be fixed to 10-19), one ambiguity (oC1 t13; it should be uncertain), two TK misses.
- **Lost repeats** (story07, plan10, s35 t11) are real and visible.
- The rest is unread. Counts are enough.

### STORY — NOT READY
- **Extra problem cards:** eval 27 (new_problems P 41), r34 9.
- **problem_ref:** 37 / 59 wrong values let through.
- **Count:** new_problems has 52 items against a need of 55.
- The r34 assignment differences are mostly an id-alias artefact of my comparator: the reference names «t1#new:1» where the model names the page id of the same problem. They need an alias-aware reread before any number from them is quoted.
- **Exact blockers:**
  - a question about a theorem, a price remark, or a «what do I do with the money» aside opens a problem;
  - her worked lines with no stated problem open a new one (f2_001, f2_023, none02, none05).

  The design's §5.2 rule `new_problems` = «statement equality after norm()» does not cover «is this a problem at all». It needs a ruling and look-alike cases.

### LOOP (+ASK) — NOT READY
- **Real errors:** eval 2 (un18, pl120); r34 ruled 1 (A_s02 t12, A3).
- **Too few real-tour cases:** the r34 reference holds 1 answer under current labels, and rhythm has 2 real-tour items.
- **Extra closed questions:** spurious `uncertain` adds 14 (eval) / 38 (r34) closed questions. This directly threatens gate item 3 («no rise in closed questions»).
- **Exact blockers:**
  - un18: a short reply with two open questions and no `last_question` ⇒ uncertain;
  - A3: a value answer must not become «no»;
  - A13;
  - read the 38 r34 extra asks;
  - relabel the r34 answers (the ruled overlay already adds 7).

### STAGE — NOT READY, and cannot be judged yet
- **Gate item 2 cannot pass:** the store-side 🧭 is not built (design §7.4 (2)).
- **Spurious FINAL results:** 21 eval / 11 r34. Each one can mark a problem solved.
- **Spurious teacher role:** 2 / 6. role has 0 real-tour items.
- **Counts:** results 119 items against 132 needed; parts.data 217 against 243.
- results P is 39 (eval) / 33 (r34).
- STAGE also feeds ST: a dropped datum causes most of ST's false ✗.

## 5. Outside the seven switches (no verdict)

| field | eval P / R | r34 P / R | real-tour items | real irreversible errors |
|---|---|---|---|---|
| register | 91 / 95 | 53 / 91 | 43 | — |
| age | 100 / 100 | 78 / 100 | 7 | — |
| defer | 75 / 64 | — | 0 | — |
| taste / best_q | 100 / 38 · 95 / 88 | 100 / 67 · 80 / 100 | 3 / 4 | — |
| prereq / cause / learned | 69 / 79 · 95 / 91 · 100 / 91 | 75 / 38 · — · — | 8 / 0 / 0 | — |
| guess / guess_res | 58 / 71 · 95 / 100 | 44 / 79 · 89 / 73 | 19 / 11 | — |

defer, cause, learned and role have no real-tour cases. They need a code-blind bank or recorded turns before anything about them means much (this agrees with design §10's «below target» list).

## 6. Recommended order, and the exact live mini-tour each switch needs

**Recommendation:** start with **FC as the pilot switch**, then **ST**, then **TK, DATE, STORY, LOOP, STAGE**.
- **Why FC first.** It is the only family within reach: three named errors, enough cases, the best P/R. Its switch is the smallest (S in §9). A pilot proves the switch mechanics on the smallest surface: `OLD_*` flags, `STATE_X` removal, the renderer reading the store.
- **Why this departs from design §7.3.** That order ranks by scenarios blocked, so FC came last because «it gains least». The evidence now ranks by readiness. ST stays second because it blocks the most scenarios (29) and its main fix is one page rule.
- **If the coordinator keeps the §7.3 order,** ST is first and its blockers are §4 ST items 1–4.

Every mini-tour has the same frame (§7.4 (4)): 12 scenarios touching the family, 6 of them deep (olympiad/research, high-stakes decisions, multi-day returns; roadmap §7 depth rule). It runs with the runner coach and the real model as extractor, records `ml2rec` per turn, labels each turn code-blind before opening `out`, and passes only with zero defects in that family under the two need maps. A family's flag goes on only after its fixes are in and two consecutive offline runs show 0 real errors.

| order | switch | must-cover shapes (every one at least twice, at least once in a deep scenario) | scenarios to draw from (§6.1 live list, plus the r34 tours where its errors occurred) | pass bar beyond zero defects |
|---|---|---|---|---|
| 1 | FC | a forecast with p settled only at the end of its period (un13 shape: a partial outcome mid-period); a which-answer to «which 🎯?» beside a direct verdict (pwC2 t26); a share next to her confidence («۳۰٪», s32); p updates; «حدودِ ۵۰» settled by a near number; a forecast with no number (uncertain, one question) | s01 rent-vs-buy (deep), s28 two-children, s32 ads-sales, pwC2 Bayes test (deep), oC1 reading pages, dB3 VLOOKUP, dB1 grades, plus 5 more with forecasts across multi-day returns | every 🎯 she states is booked or asked about once; 0 early settles; her calibration rows equal a hand count |
| 2 | ST | a datum written without its unit in the span feeding a correct calc (tA1 t5); integer division with a remainder («۲۴ ÷ ۵ = ۴ و ۴ تا می‌مونه»); scale words («میلیون», «هزار», cm/m); a percent of a computed value; a long chain with a later datum fix (staleness ⟳); a truly wrong line (✗ must show) | s04 inheritance (deep), s17 rainwater (deep), s24 stairs (deep), s08 hourglasses, s09 cake price, pwC1 solar pump (deep), tD1 renovation (deep, multi-day), nB1 flooring, s02 trip costs, pwC2 Bayes (deep), plus 2 more | 0 false ✗, 0 missed ✗, ⟳ marks equal to the hand-walked reachability of her corrections |
| 3 | TK | a fix of a datum used per item (nB3 t15); a fix of a replaced datum (dp2 t10); a clarification that is not a fix (dB1 t9); a day fix inside an edit (tD2 t19, with ML2_A4 and `prev[].at` live); a withdrawal with no new value (tD1 t6); a take-back of her final answer (Q2' reopen) and its Undo; agreeing with the coach («راست میگی», pwA1 t4); a goal that moves (and a later aim that is not the goal: dB1 t10) | s04, s09, s17, tD1, tD2 moving house (deep), nB3 party, dp2, dB1, pwA1, pwC1 (deep), s01 (deep), plus 1 | every fix she makes is applied to the record she meant or asked once; none is silently lost |
| 4 | DATE | «today is …» beside a close (A1); a close with an outcome that is only a feeling (dd07); «پس فردا», «جمعهٔ بعد» (ambiguous ⇒ one question), «از دوشنبه … هر روز» (repeat kept); a deadline moved by a fix (s35 t12); two look-alike plans closed by a which-answer (A13) | s38 deadline (deep), s19 fitness, s34 can't start, s10 seating (deep), dB2 IELTS, dB3, s35 council (deep), oC1, tD2 (deep), oA1 job decision (deep), plus 2 | every 📅 day equals her calendar day; repeats kept; every close dated only by her words |
| 5 | STORY | a question about a theorem or price aside (no problem card); worked lines with no stated problem; two problems at once; a new problem after a solved one; another person's problem («برادرم»: pwC1 t31) | s20 PhD (deep), s31 max product (deep), s01 (deep), s03 five points, pwC1 (deep), s03-9-points olympiad (deep), oA1, tA1, plus 4 | 0 spurious problem cards; every record under the problem she meant |
| 6 | LOOP | two open questions plus a bare «نه» (un18); a value answer to a which-question (A_s02 t12); a rhythm («یه روز در میون» stays uncertain); a sheet-fit reply (sys) | s19, s34, s20 (deep), s38 (deep), A_s02, dB2, plus 6 | 0 wrong bindings; closed questions no more than in the BASE replay of the same scenarios |
| 7 | STAGE | after the store-side 🧭 is built: a computed intermediate number that is not a final answer; «حل شد» about a sub-step; a teacher look-alike («برای دانش‌آموزانم طرح کردم»); a final answer then its check | s06 duplicate payment (deep), s10 (deep), s24 (deep), s31 (deep), s03, s08, nB3 t17, plus 5 | 🧭 stage equals the hand-judged stage at every turn; 0 spurious «solved» |

## 7. Limits of this analysis

- **Real-error labels for irreversible fields** are b3's one-by-one read. I re-checked their effect through the fold and the fold code (PlanDone / DeadlineDone / Answer). I did not re-read all 186 harmful rows.
- **Reversible-field differences** come from an automatic fold comparison. Only these were read: the ST ok-flag differences (all 25), 4 DATE day differences and the STAGE spurious finals (listed, not judged one by one).
  - The r34 reference is runner-authored, so «extra» items there are often reference gaps.
  - One of the 4 DATE rows I read was a label error.
  - So the reversible counts are **upper bounds on real errors, not real-error counts**. Any of them still blocks READY until it is read.
- **The A13 duplicate close** (pl120, dB2 t9, dB3 t9): the fold refuses a second close («no open plan»), so the effect on her is probably one close. Verify on the page before counting it as harm.
- **The k estimate** comes from r34's frequency per session. Family-picked scenarios raise k, so the thresholds are minimums.
- **The ruled overlay is quarantined**, so the «ruled» numbers are side-by-side only, as in b3.
