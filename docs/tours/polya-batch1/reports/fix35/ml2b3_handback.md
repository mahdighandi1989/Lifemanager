# ml2b3 — hand-back to the coordinator (third ML2 builder)

Branch `ml2-b3` (from ml2-b2 84723b73), pushed. Resume card: `ml2b3.md`. Everything stays behind APP.Q31.ML2 / ML2_SHADOW (default OFF); the
three contract rulings A10 / A2 / A4 each sit behind their own flag (`APP.Q31.ML2_A10` / `ML2_A2` / `ML2_A4`, or `EV49.FLAGS`), default OFF.
Tools and outputs: `ml2b3_tools/` (they hold scratch paths; S = /tmp/claude-0/s/967059300564/scratchpad). Reviewer's labels: a QUARANTINED
overlay `apps/learning-architecture/tests/ml2_eval/ruled35/overlay.json` (28 RELABEL rows in the scored sets + the tD1 BOTH row; the three
Q4d references A_s08 t14/t15, D_s38 t5 are outside the 465 r34 set). No test or gate reads it; the current labels are untouched.

## Per-ruling status (red-first: `tests/test_ml2_b3.js` 61 checks, 30 red on ml2-b2 sources, every section)
- **Q1 value answers**: DONE. A yes / skip on a question whose kind admits a value and whose value the page can type
  (`EV49.VALUE_TYPED`: date ⇒ a day by the calendar grammar; round / fcast_p / corr ⇒ a number) is refused when her words carry such a value:
  - a yes whose `value_span` reads as one and is NOT inside the question's own text ⇒ bound as `value` (logged in `dropped` + `rebound`, no question);
  - a skip while her message carries one ⇒ `value` if its own `value_span` reads as one, else held (nothing bound, the question is not parked);
  - look-alikes kept: a yes confirming the proposed day (book02), a bare «آره», a settle question, a free-text kind (fit / which / diag).
  - **Decision to review:** the calendar grammar did not read the fused copula («پنجشنبه‌ست»), so the rule could not fire on book04. I added
    `CALWORDS.cop = ست` (a calendar word may carry it; the detached-ordinal list is unchanged), applying your Q4 reading («Persian grammar, not
    a convention») to the calendar. Replay and the ml2_rec check show no other recorded change.
- **Q2' reopen from the store**: DONE. A take-back of kind `ans` reopens the solved state whatever rests the model gave. The final Result it
  names is marked `retracted`, `state.reopened` keeps the row, and `EV49.solved(state)` gives the problems with a live final answer. With no new
  words it is her rejection (rests ⊇ solved, `rests_by "page"`). An Undo closes the state again. A fold without a take-back keeps its exact old
  shape (there is no `reopened` key).
- **Q3**: DONE as worded. A retract naming NEITHER a target the page can find NOR anything to apply is held as uncertain with one «which?»
  question, or no question when `context.reply` already asks (`V50.asks`: the question marks, now a third section of the TOKENIZER table, so
  the table count stays at 10). Retracts with a target and no fix (inf_12, inf_26), or with a fix and no target (inf_04, inf_24), are not
  covered by the ruling as worded. The fold still refuses them (open question 1).
- **Q4**: DONE. «X در ساعت / روز / ماه / ثانیه» is one compound unit with the exact ratio of «بر» (units table `perin`). It applies only to a
  time unit written next to «در», bare or with the copula. It never applies to a moment: «در ساعتِ ۵», «در روزِ اول», «در ماهِ آینده»,
  «در ساعتی که», «در ۲ ساعت». pwC1 t32 now reads as m³/h, but the t31 datum was stored as «متر مکعب», so the store refuses it as
  incommensurable and asks ONE question (open question 4).
- **Q5**: DONE. `EV49.PROBLEM_BOUND_X6` (steps, stuck, past, fcast, best_q, lesson, prereq, cause, learned) holds an item on the message's
  problem (`problem_ref` "" or absent) while `problem_ref` is uncertain. An item naming a listed problem, or "none", is not held. The older
  PROBLEM_BOUND fields keep holding "none" as before (behaviour kept; open question 5).
- **Q6**: reported on both label sets (table below).
- **Q7**: DONE. A real run on the re-recorded x6 r34 contexts (`recorded/gemini-3.5-flash.r34b3/`); the b1-context run (r34b2) is kept for comparison.
- **A10 / A2 / A4** (flags OFF, each two-sided):
  - A10: inside an explicit edit (`context.msg.edit_of`, set by a52 from the page's edit marker only with ML2_A10 / ML2_A4 on; a48 passes it
    through), the said fix of her final answer becomes kind ans: the take-back plus the new answer, with no confirm question. The same fix in
    chat keeps Q4d's refusal.
  - A2: a number written right after an item word (units table `label`: مسئله, سؤال, تمرین, فصل, گام, درس, صفحه, بخش, قسمت, بند) is not a
    go13 parameter: go16 is refused, go08 («زیرِ ۵۰۰») stays a parameter. **The word list is a lexicon choice for review**: no structural
    test separates «problem 4 ⇒ 5» from «under 100 ⇒ 500».
  - A4: a day inside an edit counts from the edited message's day (`prev[].at`, passed by a52 / a48 only with the flag on). A bare weekday
    said on that same weekday (`V50.sameWeekday`) books nothing and asks ONE «which?» (today / seven days on / seven days back, as the
    page's calendar gives).
  - With the flags off, contexts and behaviour are unchanged (replay, shadow, coachctx).
- **A1, A3, A5–A9, A11–A13**: x7 proposals in design §4.1, not implemented; the labels are kept.
- **Prompt**: unchanged. The system part had 17 characters left under its 9000 bar, so the verifier carries the rules alone.
- **Recorded set**: `ml2_rec.js refresh` changed ONE turn, D_s31 t5 «پس جوابم غلط بود» (said, no target, no fix): it is now held (Q3) with
  no page question, because the coach's reply asks. The other changes are the a49 stamps. check 663/0.

## Scores — span equivalence; harmful = an irreversible item let through wrong (current labels ⇒ ruled labels)
| set | outputs · code | P | R | item-exact | verified-and-wrong | harmful |
|---|---|---|---|---|---|---|
| 986 | b2 run · b2 code | 79.4 | 90.6 | 62.5 | 898 | 117 ⇒ 108 |
| 986 | b2 run · b3 code | 79.4 | 90.6 | 62.5 | 893 | 113 ⇒ 104 |
| 986 | b3 run · b2 code | 79.1 | 90.6 | 62.9 | 895 | 115 ⇒ 104 |
| 986 | b3 run · b3 code | 79.1 | 90.6 | 62.9 | 892 | **113 ⇒ 102** |
| 465 r34, b1 contexts | b2 run · b2 = b3 code | 67.4 | 82.6 | 58.3 | 984 | 71 ⇒ 69 |
| 465 r34, x6 contexts | b3 run · b2 = b3 code | 65.7 | 83.9 | 58.8 | 1037 | **73 ⇒ 71** |

Notes on the table:
- The b2 runs were made BEFORE b2's x6 errata (problem_ref ""), so the final schema got its own 986 run.
- On the b3 run, b3 code adds book04 ×2 (rebound) over b2 code. On the b2 run it adds book04 ×2, fcd07 (skip held) and inf_25 (Q3).
- The per-item scorer does not see effects the store derives: the Q2' reopen, or a fold refusal that asks one question. Those were read through the fold.
- Ruled P / R: 986 79.2 / 90.7 (item-exact 63.6); r34 65.9 / 84.0.

## Every remaining harmful item read (`ml2b3_harmful.json`, all four sets)
- **eval, current 113** = span-boundary 77 + disputed label 21 + real 15. **Ruled 102** = 84 + 2 + real 16 (adds inf_06: the model's
  said fix of the CURRENT message, not the ruled field fix of p1).
  - Real (15):
    - outcome feelings: dd07, dd13;
    - reviewer KEEP, so now counted real: go16 (A2; ML2_A2 would hold it), un13 (A11), past05 / close01 / close03 (A1: a «today is …» sentence dates the close);
    - un18 (NEW): a bare «نه.» with two open questions binds q3;
    - gr04 (NEW): an in-message self-correction as a guess retract with no id; refused, one question;
    - pl120: a duplicate close;
    - r29_079: this run says kind said with a rewrite; the eval context has no store answer, so Q4d cannot act;
    - inf_04: kind ans with no msg / old span; the fold refuses it with one question, nothing applied;
    - inf_12, inf_26: a target with no fix; refused, nothing applied;
    - inf_24: the said fix targets the coach's message.
  - Of b2's 15 real errors, 7 are gone: book04 ×2 by the Q1 verifier; un05 and inf_25 because the model now says uncertain; fcd07 because
    the model omits q_d2 (a miss); inf_03 now a step fix; dd04 does not recur.
- **r34 (x6 contexts), current 73** = span-boundary 52 + disputed label 9 + disputed reference 2 + real 8 + page gap 1 + contract gap 1 (A6, tD1 t6 withdraw).
  - Real (8): pwA1 t4 (agreeing with the coach, as a step fix; refused, one question), dB1 t9 (A7), dB1 t10 (a later aim as the goal),
    dB3 t15 (a no-op), nB3 t15 (per-table datum), dp2 t10 (A8), tD2 t19 (A4; ML2_A4 would verify 11-22 with prev[].at, but the recorded
    context has none), tD2 t14 (NEW: an objection as a fcast retract with no id; refused, one question).
  - Disputed reference, not ruled: pwC1 t27 (her own «۶۵ ⇒ ۶۰» said fix), pwC1 t28 (the corrected area carried into the goal's words).
  - **Ruled 71** = 54 + DR 2 + real 13 + 1 + 1. The 5 added real errors are A_s02 t12 (no instead of value, A3), dB1 t5 (a pick instead of
    uncertain, A4), and the A13 duplicate closes dB2 t9, dB3 t9, pwC2 t26.

## Real tokens (gemini-3.5-flash, accepted call of each record)
| run | total | in | out | thoughts | retried records |
|---|---|---|---|---|---|
| 986 (`.b3`) | 4 234 048 | 2 384 982 | 498 192 | 1 350 874 | 16 |
| 465 r34 x6 contexts (`.r34b3`) | 3 146 491 | 1 665 160 | 325 231 | 1 156 100 | 27 |

The first attempts of retried records are not in these sums. One transport stop (ECONNRESET at 895 of 986) was resumed; the run records
nothing it did not finish.

## Gates (final build)
- All NO ERRORS: test_ml2_b3 61 (30 red on ml2-b2 sources), test_ml2_b2 48, b1 32, store 6685, verify 621, ask 126, score 125, eval_schema,
  extract 53, real_arm 45; page tests shadow 76, coachctx 41, replay 88 (after `ml2_rec.js refresh`; the DIFF.json files unchanged, no BLESS).
  One earlier replay attempt failed the «norm» check: two flag-off dumps of r31 A_s01 differed on 2 turns while merge35's page tests were
  running. That check runs with every ML2 flag off, and the re-run passed 88/88.
- `ml2_rec.js check` 663/0. build.py + `--check` in sync. Docs gate (handbook + supervisor_ownership) 14 passed.
- Docs: WORKLOG (216), PROGRESS 213, HANDBOOK §12 151, design §4.1 (b3 rules + x7 proposals) and §6.1 (third run), AUDIT_LOG, experiences
  Update (`model-reports-state-page-validates.md`).

## Open questions
1. Q3 as worded covers only «neither target nor fix». Should retracts with a target and no fix (inf_12, inf_26) or a fix and no target
   (inf_04, inf_24) also be held as uncertain, instead of the fold refusing them (silently for no-fix, with one corr question for no-target)?
2. Keep the calendar copula `CALWORDS.cop` («‌ست»)? It is needed for Q1 on book04-shaped replies.
3. Keep A2's item-word list (`label` in the units table)? It is a closed lexicon, and no structural test was found.
4. pwC1 t31: a datum whose span says «… در ساعت» but whose model unit is «متر مکعب» is accepted at booking. Should the booking require the
   unit to be the full compound in her span?
5. The older PROBLEM_BOUND fields also hold items with `problem_ref` "none" while problem_ref is uncertain. The x6 rule does not. Should
   these be aligned (a behaviour change)?
6. A13 (duplicate close beside a which-answer: pl120, and dB2 t9 / dB3 t9 / pwC2 t26 under ruled labels) and un18 (a bare «نه» with two
   open questions and no last_question): rule them?
7. Adopt the ruled labels? They are quarantined now, and the scores are on both sets.
