# Independent review of the meaning layer (before round 34) — 2026-12-23

> **خلاصهٔ فارسی (هماهنگ‌کننده):** اصلِ §10.2 (مدل معنا را می‌گوید، صفحه فقط می‌سنجد) درست است ولی اجرایش همگرا نیست: سناریوهای بلند (≥ ۱۵ نوبتِ مربی) هیچ‌کدام قبول نشدند، سه خانوادهٔ اصلاح‌شده در دورِ ۳۳ فقط بخشی از خطاها هستند (سودِ واقع‌بینانه ۲ تا ۶ قبولی)، قاعده‌های معنایی در صفحه از ۱۱۵۸ به ۲۸۴۸ رسیده و تورها مدلِ واقعیِ تولید (gemini-2.5-flash) را نمی‌آزمایند چون دونده خودش جوابِ مربی را می‌نویسد. تصمیم‌ها پایینِ همین فایل.
>
> Reviewer: independent subagent (read-only), on merge33 (fcast33+take33) and stale33 head ed094879. Evidence scripts: scratch `review34/`.

# LLA meaning layer: independent architecture review (round 33 → 34)

Reviewer: an independent agent that wrote no fixes. This review only read files. Evidence comes from:
- the round-33 hand-backs and `T/round33{A,B,C,D}/defects.md`;
- FIX33 and the fcast33 and take33 hand-backs;
- the stale33 report and branch (`wt_stale33`, head ed094879, not merged yet);
- the pre-merged code in `wt_merge33` (f4318b29).

The per-scenario family tags are my own hand-tagging of every defect row. The script is `review34/fam.py`.

## Executive summary

The §10.2 principle is right: the model states meaning and the page verifies. The way it is being carried out is not converging.

- **Long scenarios never pass.** Round 33 failed 92 of 112 scenarios. 40 of those 92 failed on S3 defects only. No scenario with 15 or more coach turns passed: 0 of 46. Short ones did: 16 of 38 scenarios with at most 9 turns passed. The data fit an independent per-turn defect rate of about 15%. Long scenarios can only pass if that rate falls about tenfold. Removing one family per cycle cannot do that.
- **The three fixer families are a minority of the failures.** forecasts (FC), staleness (ST) and take-backs (TK) appear in 46 of the 92 failed scenarios. Only 5 scenarios fail on those three families alone, and only if all three were fixed completely. Another 7 would also need the coach to make no field slips.
- **stale33 did not reach its root.** It narrowed the digit-matching tiers but kept tier ج. It left about 12 of its own ids open, including the two that block s07 and oA1. So I expect about **2–6 PASS** from the fixers, plus whatever the 9 INCOMPLETE re-runs recover. Round 34 can plausibly clear 20, but that would come from short scenarios and re-runs, not from the deep ones.
- **The meaning layer keeps growing.** The seven meaning files held 1,158 Persian regex literals on 2026-10-25. They now hold 2,848. The principle was written down on 2026-10-16.
- **Old paths are kept, never removed.** There are 44 `APP.Q31` flags now, and 51 once stale33 merges. Every flag keeps its old path in place.
- **The new verifiers judge meaning too.** For example, `PR.fcast33` matches words with `sameW` and applies a "nearest percent" rule.
- **The tours do not test the real model.** The runner (Opus) writes every coach reply and has been told to use the new fields. Production runs `gemini-2.5-flash`. Even the runner missed required fields in 24 of the 92 failed scenarios.

**My conclusion:** run round 34 as planned, but start designing the one-time rebuild now, whatever round 34 shows. The rebuild adds a separate, schema-bound extraction call, an event log in which every record carries its provenance and its derivation, and a verifier that judges no meaning. The old engine stays behind flags.

---

## 1. Round-33 FAIL reasons by family

Each failed scenario is tagged with the family of every blocking row. One S3 row is enough to fail a scenario.

| Family | Rows | Failed scenarios touched (of 92) | Round-33 fixer? | Nature |
|---|---|---|---|---|
| ST: staleness, recompute proposals, «computed from» labels, copy-asks by number match | 60 | 29 | stale33 (partial) | meaning decided by the page (digit matching) |
| STORY: which record or line belongs to which problem; dossier, focus, naming, «داده» fragments | 39 | 26 | **none** | meaning decided by the page (`sameProblem` a27:2637, token-overlap rules in a45/a38 `storyFollow26`) |
| TK: take-back, correction chain, statement or title rewrites, closing a plan as done | 37 | 23 | take33 | meaning decided by the page |
| DISP: labels, empty no-op rows «(اصلاح شد ⇐ «»)», register guard, ZWNJ, technical text, ISO dates | 32 | 27 | **none** | display; part of it is meaning (the register guard decides «تو/شما» even though `register` is already a model field) |
| MODEL: the runner, acting as coach, did not report or reported wrongly (D's M-ids, A31-23/26, B33·D15/18) | 24 | 24 | n/a | model quality |
| DATE: date asks, rows lingering in «امروز», negation | 21 | 15 | **none** | meaning decided by the page (`PR.herDates` a41:3508) |
| FC: 🎯 booking, settling, due dates, merging | 20 + 4 | 11 | fcast33 | meaning decided by the page, plus model |
| LOOP: matching tools, sheets and routine answers (tB1*, oD1*, tC1*) | 16 | 14 | **none** | meaning decided by the page |
| STAGE: next-question or stage proposal after results (C31-4, A26-9, A23-19, B32·D8) | 13 | 12 | **none** | meaning decided by the page (a44 route) |
| ARITH: «پس ۱۴۰۰…» left unchecked, wrong scope | 9 | 8 | none | missing capability, and some page decisions |
| RUN: INCOMPLETE, because the required arm was not reached (s32–35, oD1e/e2/t/t2/x) | 9 | 9 | n/a | runner, kit or route |
| Other: prior verdict scope 4, practice rhythm 4, form 2, kit C33-1 (illegal chess solution, and the page cannot check move legality), privacy, assistant view, persistence (A33-2, already fixed) | ~15 | ~14 | none | mixed: missing capability, and some page decisions |

**What could flip:**

| Assumption | Scenarios that flip |
|---|---|
| All three families fully fixed | 5 (A s07, A s10, A oA1, B s14, B s16) |
| The same, plus no model slips | 12 (also A s04, B dB1, D dp1, dp2, aD1, tD1, tD2) |
| The same, plus RUN and STORY fixed | 25 |
| The same, plus DISP fixed | 37 |
| The same, plus DATE fixed | 46 |
| The same, plus STAGE and LOOP fixed | 66 |

**What is actually open:** stale33's own report leaves several ids open:
- A31-33 blocks s07;
- A31-39 blocks oA1;
- A33-16 and A33-17 block s04;
- R33-D-11 and R33-D-12 block tD1;
- also C32-5/7, A33-10/15/20 and R32-D-2.

This is in `wt_stale33/.../fix33/stale33.md` and in HANDBOOK row 133. take33 turned B31·D45 into a closed «انجام شد؟» ask. That ask is noise unless the model sends `plan_done`.

**Realistic estimate:**
- from the fixers: s14 is confident; dB1, tD2, s10 and s16 are possible. That makes 2–6.
- from the 9 INCOMPLETE re-runs: 0–5. R33-D-9 (gap.step dropped under kind=fix) is a real page defect in all five oD1 branches.
- **40 scenarios need a family that no fixer touched.**

## 2. Converging, or whack-a-mole?

The evidence says whack-a-mole.

1. **The size of the meaning layer only grows.** These are Persian regex literals in a27, a38, a41, a44, a45, a46 and a47, counted with `review34/rx.py`:

   | Date | Regex literals |
   |---|---|
   | 2026-10-25 | 1,158 |
   | 2026-11-10 | 1,310 |
   | 2026-11-25 | 2,412 |
   | 2026-12-20 | 2,621 |
   | merge33 | 2,848 |

   Those seven files hold 3.9 MB of source. The round-33 fixers added 366 + 73 lines and removed 49. Every "quarantine" keeps the old code and adds a flag check around it.

2. **The flags at their defaults still leave the big deciders on.** Ranked by how many failed round-33 scenarios hit them:
   1. the staleness engine in a38 (`staleCore25` 4864, `pairs25` 4822, `props29` 5390, `numCopy`/`numCopy23` 5969/6065, `copyCands` 6177, `sessCands` 6340): **29 scenarios**. Tier ج, which reads her chain within one message by number relations, is still on. Turning it off broke seven bank entries.
   2. story assignment (`sameProblem` a27:2637 uses an 80% token overlap; a45 story rules; a38 `storyFollow26` 5788): **26 scenarios**.
   3. display and the register guard: **27 scenarios**.
   4. the date reader `PR.herDates` (a41:3508), which leans on `PRED_EXPL`, `HABIT25` and other regexes: **15 scenarios**.
   5. loop and tool matching (a44): **14 scenarios**.
   6. stage and next-question routing (a44): **12 scenarios**.
   7. the answer arbiter `A.ARB.decide` (a47:196). Its `named(t)` per provider is itself a word match for "does this reply name this question". It is behind every closed-ask defect: C33-8, B33·D21, R33-D-8.

   Not one of these is behind a Q31 flag.

3. **The verifiers now decide meaning themselves.** In `PR.fcast33` (a41:2513), when the model sends no id, the 🎯 a text refers to is picked by `sameW` token equality. A "short" text gets a nearest-percent rule. "Share versus confidence" is decided by where the percent sits in her sentence. This is a new deciding layer, written in the same style as the old one.

4. **The patches couple.**
   - `numCopy` serves staleness, copy-asks and take-backs at once. take33 had to add `A.liveStaleWithdraw33` beside stale33's engine.
   - `herDates` vetoes on `PRED_EXPL`, which fcast33 quarantined in another path.
   - 12 legacy tests now run with the flags on through `q31_legacy.json`, so the test matrix is split.

5. **The PASS curve is flat.** r30 18 → r31 13 → r32 25 (inflated) → r33 20. The A, B and C PASS sets of round 32 all held in round 33. They are short scenarios (1–13 turns). Deep scenarios have never passed.

## 3. Risks of the model-only paths, and how to make the model's reports reliable

**Contract size:**
- `STATE_X` (a27:3733–3736) is 3,987 characters of nested Persian prose.
- It holds 15 sub-fields: `plan`, `plan_done`, `goal_update`, `defer`, `taste`, `register`, `guess`, `past`, `fcast` (with `{id,p}`), `check`, `step`, `result`, `guess_res` and `retract` (8 keys). It also has exceptions inside the exceptions.
- It sits inside a prompt of about 78k characters. dB1 p13 had a 20.4k system part and a 58.4k user part, 20 sections, and 26 named action types.

**Is reliable compliance plausible? No.**
- In round 33 the runner (Opus, told to use the fields) still produced 24 rows of fields not reported or reported wrongly, including prereq and chat_solved in 7 D scenarios.
- Production uses the fast tier, `gemini-2.5-flash`.
- The last real-model tour was models21, run on a far smaller contract.
- The replay filter cannot exercise the new paths, because the frozen r31 replies carry no `fcast`, `plan_done` or `goal_update`. That is fcast33's "22 intended" runs.

**Failure modes:**

| Missing field | Effect |
|---|---|
| `fcast` | the 🎯 is silently not booked (B33·D18 shape) |
| `plan_done` | 7 of the 8 new «انجام شد؟» asks are noise |
| `goal_update` | the pin goes stale, or the ask returns |
| `retract.rests` / `key` | a lost copy-ask (D_tD1) |

All of these show up as S3 defects, and every S3 is a FAIL.

**How to make reports reliable while keeping meaning with the model:**

1. **A separate extraction call.**
   - After the coach reply, make a second small call: her last message, her previous two messages, and the open records with their ids. A few kB, not 78k.
   - It returns only state, through a JSON schema (`response_schema` / structured output).
   - The coach reply stops carrying `coach_state`.
   - Coaching quality and extraction accuracy can then be measured and routed separately; the extraction can run on a stronger tier.
2. **Every field is required, with explicit empties** (`"fcast": []`). Absence then means "the model looked and found none", not "forgot". A malformed or missing object ⇒ one retry ⇒ otherwise ask.
3. **Spans, not paraphrases.** Each claim carries an exact substring of her message, or start/end offsets. The verifier checks exact containment after digit and ZWNJ normalization only. Drop `sameW`, nearest-percent and every other fuzzy rule.
4. **Ids, not text, for references.** The page lists open 🎯, plans, data, problems and questions with ids. The model must reference those ids. Story assignment becomes `problem_id` on every record the model reports, which removes the STORY family at its root.
5. **Derivations are reported when values are written.** `calc {expr, inputs:[datum ids], result}`: the page checks the arithmetic and stores the edge. Staleness then becomes graph reachability, with no digit matching anywhere.
6. **Asks are bound to question ids.** The extractor returns `answers:[{question_id, value}]`. ARB stops word-matching.
7. **Disagreement on irreversible effects means ask.** For rewriting her line, closing a plan or settling a 🎯, run the extractor twice (or check a second field), and ask one closed question on any disagreement.
8. **Examples come from the variant banks.** The r24–r33 banks plus her round-30–33 turns become a labelled eval set. Two to four short examples per field go in the extractor prompt. The data, not a convention, sets each field's precision and recall gate per model tier.

## 4. Recommendation, as an ordered plan

### A. Before round 34 (cheap, high yield, no new page meaning)

1. **Merge stale33 and record its status honestly.** List its open ids as open in STATE and do not expect flips from them. Reconcile `A.liveStaleWithdraw33` with stale33's `chain29 back:true` entry point, and keep one of the two.
2. **Display-only fixes, as one rule each, with no meaning involved.** Display touches 27 failed scenarios, and many of those fail on S3 only.
   - never render a no-op correction row («(اصلاح شد ⇐ «»)», «تا ۹۰ ⇐ تا ۹۰»);
   - never show technical text («ثبت نشد: pid …») or a raw ISO date;
   - the register guard reads only the model's `register` field and is turned off at its default (it is a page decision today: B32·D1, A31-3, C31-15).
3. **Fix the kit for C33-1**: s21's key is 1.Qd7.
4. **Add a per-turn field audit to the runner.** For each turn, record "expected fields (from her words) vs sent fields". Then model-missed is measured, not inferred.

### B. Round 34: how to get clean evidence

1. Run all 112 scenarios with a fresh coach, as in round 33. Re-run the 9 INCOMPLETE ones and steer only from her side.
2. **Report three numbers next to PASS. The bar stays the same.**
   - PASS by length bucket (1–5, 6–9, 10–14, 15–24, 25+);
   - defects per coach turn;
   - for each defect, the page function that produced it (file:function).

   These show whether deep scenarios move at all, and which deciders recur.
3. **Add a real-model arm**, which §11 already requires. Use 16 scenarios, at least half of them deep, on the production path (`gemini-2.5-flash`, the lla routes). Measure per field: sent when due, absent when not due, verified. This decides whether the model-only paths are viable in production.
4. Count the closed asks that the new paths create: «انجام شد؟», the goal ask, and «این‌جا هم عوض شود؟».
5. Decide the stop rule on the raw total, as already ruled. Whatever the total, if the 15+-turn buckets stay at 0 PASS, log that as evidence for the rebuild.

### C. If the stop rule triggers: a one-time rebuild of the meaning layer

**Components** (new files, for example `a48_extract.js`, `a49_events.js`, `a50_verify.js`):

1. **Extractor.** A second model call with a JSON schema. It emits typed events, each with a span and ids: `Correction`, `Retract{correction_id}`, `Forecast`, `Verdict{fc_id}`, `Plan`, `PlanDone{plan_id}`, `Past`, `GoalUpdate`, `Calc{inputs, result}`, `ProblemRef{problem_id|new}`, `Answer{question_id}`, `Register`.
2. **Verifier.** Pure functions with no Persian word lexicon beyond normalization. It checks span containment, number parsing, unit dimension, id existence and Calc arithmetic. When a check fails, it sends one closed question to the ask queue.
3. **Event log and record store.** It is append-only. Every record carries its provenance (message id and span) and its derivation edges.
   - staleness = reachability over the `Calc` edges;
   - take-back = undo of the event that `correction_id` names;
   - story = `problem_id`.
4. **Ask queue.** It replaces ARB's word matching: at most one question per turn, keyed by `question_id`, and answered only through `Answer` events.
5. **Renderers.** 📜, 🧭, Today and the ledger are derived only from records, never from her raw text.

**Migration path**, keeping quarantine-not-delete and behaviour-preserving steps:
1. Add `APP.Q31.ML2`, default off. Run ML2 in **shadow mode** next to the old engine and log the per-turn differences.
2. Record extractor outputs once with the live model for the 112 round-30 to round-34 runs, and store them as fixtures. The replay can then finally exercise the new path.
3. Switch the families over one at a time, in the order of the scenarios they block:
   1. derivation and staleness (29);
   2. story (26);
   3. take-back (23);
   4. dates and plans (15);
   5. loop and asks (14);
   6. stage (12);
   7. forecasts (11).

   Each switch flips that family's reader to ML2 and puts the old functions behind their own flags, recorded in REMOVAL_CANDIDATES. Nothing is deleted without the owner.
4. A family switches only when all of these hold:
   - its bank is green;
   - the whole-tour replay diff has 0 unexplained changes;
   - the closed questions to her do not go up;
   - a 12-scenario live mini-tour with both the runner coach and the real model is clean for that family.

**Test strategy:**
1. An extractor eval set built from the variant banks plus round-30–34 turns. It measures precision and recall per field and per tier. It is part of the merge gate and runs offline against recorded outputs.
2. Unit tests for the verifier.
3. Property tests on the event store:
   - any sequence of corrections and take-backs restores state exactly;
   - staleness equals graph reachability;
   - a renderer can never show a no-op row.
4. A replay with recorded extractor outputs.
5. The full live tour (§9 two need maps, unchanged), with the real-model arm.

The current gates stay as they are: bind_oracle, the docs gate, pytest and the npm build.

**Honest verdict.** Round 34 can show whether the three fixes hold. It cannot show convergence. With the per-turn defect rate where it is and about 40 failed scenarios in families nobody is working on, the deep half of the tour stays at about 0 PASS under the current method. The rebuild above is how §10.2 itself says this should be done. It is the only route in the evidence that lowers the per-turn defect rate by the tenfold that deep scenarios need.

---
## Coordinator decisions (2026-12-23) — owner's standing rule: decide open items, never lower the bar
Verified independently before deciding: runner brief RUNNER33.md:26 ("Every coach reply is written fresh") ⇒ the runner is the coach; production default `gemini-2.5-flash` (a1_base.js:305/334); no model key in this environment.
1. **Accepted:** run round 34 as planned (stop rule unchanged: PASS > 20), but it is NOT taken as proof of convergence if gains come only from short scenarios — round 34 reports PASS by length bucket and defects per coach turn.
2. **Accepted, launched now (parallel, ≤ 3 fixers):** `disp34` — display-only family (no-op correction rows, technical text / raw ISO dates shown to her, register guard reads only the model's `register`) + s21 kit key (1.Qd7). Behaviour-preserving, quarantine-not-delete, red-first tests.
3. **Accepted, launched now:** `ml2` — DESIGN of the one-time rebuild (separate strict-schema extraction call, required fields with explicit empties, exact-span quotes, id-referenced records incl. `problem_id`, `calc {inputs,result}` provenance, `question_id` binding, event log, verifier that judges no meaning, shadow mode behind `APP.Q31.ML2`, family-by-family switch gate). Design + per-field eval set from existing variant banks only; no page behaviour change in this cycle. Built after round 34's evidence (or at once if the stop rule triggers).
4. **Accepted:** stale33 merged with its open ids listed as OPEN (no flips expected from them); one of `A.liveStaleWithdraw33` / `chain29 back:true` kept, the other quarantined.
5. **Real-model arm (16 scenarios, half deep, on gemini-2.5-flash):** accepted in principle — it is the only way to know whether the fields arrive in production. Needs a Gemini key the environment does not have ⇒ the one item that needs the owner; until then round 34 adds a per-turn field audit (expected vs sent) on the runner coach.
