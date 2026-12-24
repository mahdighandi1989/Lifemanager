# ML2 — independent rulings on the disputed labels (ml2b2_disputed.md)

Reviewer: independent (did not build ML2). Basis: contract only — `docs/decisions/2026-12-23-ml2-design.md` §3.4, §4, §4.1 (x2…x6),
`tests/ml2_eval/schema.json` field descriptions, `X48.GUIDE` / system rules in `a48_extract.js` — plus her words and each case's context
(`today`, open records, question status read from the eval case / the x6 re-captured record). Scores were not looked at.
Rule of thumb applied: KEEP when in doubt; RELABEL only where a contract sentence names the shape; BOTH only where the contract itself
accepts two shapes with the same effect.

Note: the r34 session ids in the disputed file (b1 run) differ from the x6 re-capture dirs (`tests/fixtures/ml2rec/<tour>/<new sid>/`);
the turns were matched by tour + turn + message text.

## Rulings

### Eval set (22)

| case id | verdict | new label (exact item) | reason (contract rule) |
|---|---|---|---|
| goal_taste-go08 | RELABEL | `goal_update {"text":"رتبهٔ زیرِ ۵۰۰ در کنکورِ ارشد","span":"رتبهٔ هدفم رو می‌کنم زیرِ ۵۰۰"}` | Only the number changes ⇒ parameter-only; schema `goal_update.text`: «for a parameter-only change, the open goal's words with the part she changed replaced by her words» (x2 go13). |
| goal_taste-go10 | RELABEL | `goal_update {"text":"فروشِ 25 تابلو در ماه","span":"هدفِ فروش رو از 40 تا کردم 25 تا در ماه"}` | Same rule: 40⇒25 is the only change («از 40 تا کردم 25 تا»). |
| goal_taste-go16 | KEEP | — | 4⇒5 changes WHICH problem, not a quantity of the same goal; carrying «از آزمونِ پارسال» onto problem 5 is a fact she never stated (system rule «Never invent»). The contract does not say whether an item-naming number is a «parameter» ⇒ ambiguity A2; kept when in doubt. |
| plan_date-dd03 | RELABEL | `deadline_done [{"deadline_id":"d1","how":"done","span":"دفاع کردم","when":{"span":"","hour":"","iso":""},"outcome":{"span":"با نمرهٔ عالی"}}]` | x4 `deadline_done.outcome`: her exact words on how it went; «"" = she says nothing about how it went» — she does say it. Label predates x4. |
| plan_date-dd16 | RELABEL | `deadline_done [{"deadline_id":"d1","how":"done","span":"جلسهٔ دادگاه برگزار شد","when":{"span":"","hour":"","iso":""},"outcome":{"span":"رأی رو گذاشتن برای بعد"}}]`; drop the `others` other_person item for the same span | x4 outcome: how the hearing went for her (it ended with the verdict postponed). `others` is only for a look-alike a booking field would WRONGLY take; here the outcome slot takes it rightly. Label predates x4 (see ambiguity A12). |
| plan_date-pd08 | RELABEL | `plan_done [{"plan_id":"pl1","done":false,"span":"پیاده‌رویِ امروز رو نرفتم","when":{"span":"امروز","hour":"","iso":"2026-12-23"}}]` | x3 R2 / schema `plan_done`: «when = the day she did it / it fell through, if she gives one» — «امروز» is in her clause; today = 2026-12-23. |
| plan_date-pd12 | RELABEL | `plan_done [{"plan_id":"pl1","done":false,"span":"دیشب هم نتونستم بشینم پای اثبات","when":{"span":"دیشب","hour":"","iso":"2026-12-22"}}]` | R2: «دیشب» dates the fall-through in her clause; today 2026-12-23 ⇒ 12-22. |
| uncertain-un13 | KEEP | — | «نصفش درست درومد» for «هر دو مسئلهٔ تمرینِ این هفته»: she gives no hit/miss, and the forecast's period («این هفته») may still be open, so «half so far» need not settle it. A verdict is irreversible; schema `uncertain`: two readings ⇒ nothing booked. |
| openings_story_loop_goal-goal01 | RELABEL | `goal_update {"text":"می‌خوام ۸ کیلو کم کنم","span":"هدفم ۶ کیلو نیست، ۸ کیلوئه"}` | go13: parameter-only (6⇒8); «۸ کیلو» alone is not «the whole new main goal in one sentence». |
| openings_story_loop_goal-dd01 | RELABEL | `deadline_done [{"deadline_id":"d_mid","how":"done","span":"میان‌ترم رو ۱۴ گرفتم","when":{"span":"","hour":"","iso":""},"outcome":{"span":"۱۴ گرفتم"}}]` | x4 outcome: «۱۴ گرفتم» is how the exam went. |
| openings_story_loop_goal-dd02 | RELABEL | `deadline_done [{"deadline_id":"d_ex","how":"done","span":"امتحانو دیروز دادم","when":{"span":"دیروز","hour":"","iso":"2026-10-18"},"outcome":{"span":""}}]` | R2 / schema `deadline_done`: «when = the day it happened, if she gives one»; today 2026-10-19 ⇒ دیروز = 10-18. |
| r28_r29_forecast-f29_214 | KEEP | — | `goal_update` = «She CHANGES the session's main goal»; no goal is open and she states a wish to check her forecasts, not a session goal (no eval label anywhere books a goal_update without an open goal). |
| r31_dates-past05 | KEEP | — | The act clause «کلاسِ رفعِ اشکال رو هم رفتم» carries no day; «امروز جمعه‌ست» names today, not the act. x3 R2 row itself records «r31_dates past05 already conformed». Nothing is lost: the close's event is dated by the message. Ambiguity A1. |
| r31_dates-close01 | KEEP | — | Same shape as past05 («پنجشنبه‌ست.» names today; the act clause has no day). Ambiguity A1. |
| r31_dates-close03 | KEEP | — | Same shape («امروز اولِ آذره.» then an undated act clause). Ambiguity A1. |
| r31_dates-close04 | RELABEL | `plan_done [{"plan_id":"pl_bank","done":true,"span":"بانک هم امروز رفتم","when":{"span":"امروز","hour":"","iso":"2026-10-26"}}]` (the `answers` item unchanged) | R2: «امروز» is inside her act clause; today 2026-10-26. |
| r31_dates-move02 | RELABEL | add to the retract: `"when":{"span":"یکشنبه","hour":"","iso":"2026-12-06"}` | x2 `retract[].when`: «A fix of a DAY or time (target plan / deadline / fcast): her new time expression and its resolution». Today Wed 2026-12-02; the plan was Sat 12-05 ⇒ Sun 12-06. |
| r31_dates-move04 | RELABEL | add `"when":{"span":"شنبه","hour":"","iso":"2026-10-31"}` | x2 retract.when. Today Sun 10-25, moved off Thu 10-29 ⇒ Sat 10-31 (the 10-24 Saturday is past). |
| r31_dates-move05 | RELABEL | add `"when":{"span":"تا ۲۰ آذر","hour":"","iso":"2026-12-11"}` | x2 retract.when; ۲۰ آذر ۱۴۰۵ = 2026-12-11 (۱۵ آذر = 12-06 matches d1). |
| retract-inf_06 | RELABEL | `target {"kind":"field","id":"","msg_id":"p1","old_span":"سرعت متوسط"}` (rest unchanged) | System rule «Refer to records only by the ids listed»: the context lists no `f_unknown`; target.id «"" when only a message span is known». msg_id p1 stays — «مجهول سرعت متوسطه» holds the old words (the model's msg_id "" is weaker). |
| retract-inf_11 | RELABEL | add `"when":{"span":"شنبه‌ی بعد","hour":"","iso":"2026-10-24"}` | x2 retract.when. Today is Sat 10-17; the next Saturday is 10-24, which is also the day after the old Friday 10-23 — only one reading. |
| retract-inf_23 | RELABEL | `retract [{"span":"منظورم این بود که خواب‌آلودم نه خسته","mode":"fix","target":{"kind":"said","id":"","msg_id":"p1","old_span":"خسته‌ام"},"fix_span":"خواب‌آلودم","fix_value":"","rests":[],"fix_expr":"","when":{"span":"","hour":"","iso":""},"fix_range":{"lo":"","hi":""}}]` | Schema `retract`: «She corrects something SHE said before»; p1 «سلام، امروز خیلی خسته‌ام» is hers. Target kind `said` with id «"" when only a message span is known» is in the schema (the eval set uses it: r31 close01). The label note's «retract needs a target» is not a contract rule (ambiguity A5). |

### Addendum cases first seen in ml2-b2 (3)

| case id | verdict | new label | reason |
|---|---|---|---|
| calc_stale-f2_034 (A1) | RELABEL | retract `"fix_expr":"1062.5-875"` (fix_value "187.5" kept) | x2 `retract[].fix_expr`: «she corrects the operation, not only the number» — she says she swapped the operands. cl_prev has `inputs: []`, so its own expr alphabet is literals; «1062.5-875» meets «over the target calc's own inputs». A fix_value-only item is a no-op on a result that is already 187.5. |
| r31_dates-move01 (A2) | RELABEL | add to the plan retract `"when":{"span":"جمعهٔ بعد","hour":"","iso":"2026-12-11"}` | x2 retract.when. Today Wed 12-02; «این جمعه صاحبخونه نیست» excludes 12-04 ⇒ 12-11. |
| r34 dB1 t016 (A3) | KEEP | — (reference «شنبه‌ی پیش» = 2026-11-28) | From her own words in this session the other reading is ruled out: on 11-23 she wrote that she WOULD talk to the manager (t002/t005), so «صحبت کردم» cannot be 11-21; «اون شنبه گذشت» names yesterday. Only one reading stays possible ⇒ no uncertain. |

### r34 recorded turns (19)

| case id | verdict | new label | reason |
|---|---|---|---|
| r34 A_oA1 t017 | RELABEL | add `answers [{"question_id":"q_round_1","value":"value","value_span":"۱۵","span":"آخ، ۴۵ − ۳۰ = ۱۵"}]`; the retract stays | Schema `answers`: her answer to the page question shown right before (last_question q_round_1, status open); her corrected line answers «computed as you meant?». The retract (her fix) is also met. Ambiguity A3 (both items? value vs no?). |
| r34 A_s02 t012 | RELABEL | add `answers [{"question_id":"q_round_2","value":"value","value_span":"۰٫۰۷ متر","span":"آهان ممیز رو جا انداختم: ۳٫۹۷ − ۳٫۹ = ۰٫۰۷ متر"}]`; retract stays | Same rule: q_round_2 is last_question and open; «ممیز رو جا انداختم» + the new line answer it. A3. |
| r34 A_s02 t014 | KEEP | — (reference: `calc` c1/c2 with `replaces`) | «آره گرد کردم» says her «۸ ÷ ۳ = ۳» was a deliberate rounding, not a mistake ⇒ no «correction of something she said»; restating 8/3 = 2.67 and 13/12 = 1.08 is a re-derivation = x2 `calc[].replaces`. |
| r34 A_s02 t022 | KEEP | — | q_round_3 is `parked` in this turn's context; x6 `answers`: «a parked question … is no answer». Her «آره» answers the coach's offer to summarise; a yes would also confirm «۰٫۷ متر = ۷ سانت», which she had already fixed. |
| r34 B_dB1 t005 | RELABEL | `uncertain [{"field":"retract","span":"«شنبه» ⇐ «دوشنبه»","options":["امروز، دوشنبه ۲ آذر (2026-11-23)","دوشنبهٔ بعد، ۹ آذر (2026-11-30)"]}]`, no retract booked | The edited message was written today (Mon 11-23) and today is Monday: a future «دوشنبه … حرف می‌زنم» reads today or 11-30, and nothing in her words picks one. Schema `uncertain` + §3.4: two readings ⇒ nothing booked; retract irreversible ⇒ ONE closed question. Neither side's pick is allowed. Ambiguity A4. |
| r34 B_dB1 t009 | KEEP | — | «نه، منظورم بعد از عیدِ نوروزه» makes her vague «بعد از عید» precise without saying it was wrong; the day stays `unresolved` either way, so there is no day fix (retract.when is «a fix of a DAY»). Ambiguity A7. |
| r34 B_dB1 t010 | KEEP | — | The open goal is the class average 12⇒15 by the first-term exam; «آخرِ سالِ تحصیلی می‌خوام همه حداقل ۱۵ شده باشن» adds a later aim without saying the session's goal changes. goal_update is irreversible; it needs «She changes the session's main goal». |
| r34 B_dB2 t009 | RELABEL | `answers [{"question_id":"q_which_1","value":"value","value_span":"به بانک","span":"به بانک"}]` in place of the direct `plan_done` of t6#pl2; the email `plan_done` (t7#pl1, «دیروز») stays | x6 Q4c: the «زنگ زدم» close is held with ONE which-question; §3.4 «Answers come only from answers[]», and the question stores the effect it applies. The eval set labels this exact message this way (r31_dates-close04). A direct plan_done as well would apply the same close twice. |
| r34 B_dB2 t011 | RELABEL | `answers [{"question_id":"q_which_2","value":"value","value_span":"سه‌شنبه‌ی هفته‌ی بعد، ۱۰ آذر","span":"سه‌شنبه‌ی هفته‌ی بعد، ۱۰ آذر"}]` in place of the direct deadline retract; the `uncertain[deadlines]` item («وسطِ ماه …») stays | q_which_2 is last_question and open; she picks option 2 word for word. Precedent: r31_dates-book08 («جمعهٔ بعد.» ⇒ answers value). |
| r34 B_dB2 t015 | KEEP | — | q_which_2 is `parked` here, so x6 says no answer binds; she restates the day she already gave. |
| r34 B_dB3 t009 | RELABEL | `answers [{"question_id":"q_which_1","value":"value","value_span":"به داروخونه","span":"به داروخونه"}]` in place of the direct `plan_done` t7#pl1; the bank `plan_done` (t1#pl1, «امروز») stays | Same as dB2 t009. This is the same message as eval r31_dates-close04, which is labelled exactly this way. |
| r34 B_nB3 t002 | RELABEL | add `answers [{"question_id":"q_round_1","value":"value","value_span":"۱ میلیون و ۶۰۰","span":"۱۲ میلیون منهای ۱۰ میلیون و ۴۰۰ میشه ۱ میلیون و ۶۰۰"}]`; retract stays | Same as A_oA1 t017 (q_round_1 is last_question and open). A3. |
| r34 B_nB3 t014 | RELABEL | `target {"kind":"datum","id":"t5#n1","msg_id":"","old_span":"۱ میلیون و ۱۰۰"}` (fix_span and fix_range lo 1000000 / hi 1300000 unchanged) | context.data lists t5#n1 «قیمتِ کیک» = 1 100 000. Schema target.id = the record id, «"" only when only a message span is known»; x5 ruling 1: fix_range goes on the stored datum, so what was computed from it goes stale. A `said` fix leaves the wrong price live. |
| r34 B_pwB2 t006 | KEEP | — | She withdraws an invented number with no new value. The schema has no withdraw shape, and a fix with no value is refused by the fold, so there is no valid item to label. This is a contract gap, not a label error (A6). |
| r34 C_pwC2 t026 | RELABEL | `answers [{"question_id":"q_which_1","value":"value","value_span":"پس شد","span":"حدودِ ۱۰ برای من یعنی ۹ تا ۱۱؛ پس شد"}]` in place of the direct `fcast_verdict` | x6 Q4b: an approximate forecast with no tolerance in its words gets no direct hit/miss; the page asks ONE question (q_which_1, open, last_question), and her «پس شد» answers it by id (§3.4). |
| r34 D_dp2 t010 | KEEP | — (target t6#n2) | Under b1 G11, when a retract of the same message fixes the same datum «the retract owns the fix». The correction chain is on t6#n2 (context.corrections t9#k1 ⇒ t6#n2), so the next fix continues it. t9#n1 is the linked replacing datum, not the corrected record. Ambiguity A8. |
| r34 D_tD1 t026 | BOTH-ACCEPTABLE | accept fix_value `170` or `170000` | b1 G15 (`scaleFix`) accepts the carried reading (170 000) AND converts a bare 170 when old_span «۱۶۰» equals the datum under its scale. Both shapes store 170 000. |
| r34 D_tD2 t019 | KEEP | — (reference `uncertain[retract]`: ۱ آذر / ۸ آذر) | Today is Sun 11-22, so «یکشنبه» reads today or 11-29; `when.iso` is resolved «from context.today». The model's 11-22 matches the edited message's own date (written Mon 11-16), but the context gives no such base, so two readings stay ⇒ uncertain. Ambiguity A4. |
| r34 D_tD2 t015 | RELABEL | `retract [{"span":"نه ببخشید، اشتباه کردم؛ همون درسته، شد","mode":"fix","target":{"kind":"said","id":"","msg_id":"u14","old_span":"اون داوریِ پیش‌بینیِ باربری رو قبول ندارم؛ نشد"},"fix_span":"شد","fix_value":"","rests":[],"fix_expr":"","when":{"span":"","hour":"","iso":""},"fix_range":{"lo":"","hi":""}}]` | She corrects her own u14 statement («اشتباه کردم»), which is the schema's retract definition. x6 Q4d names exactly this shape: «another sentence of that message (an objection, a remark) stays a said fix». Same rule as inf_23 (A5). |

### Recorded references refused by ruling Q4d (2 turns + 1 follow-on)

| case id | verdict | new label | reason |
|---|---|---|---|
| A_s08 t14 (B1) | RELABEL | target `{"kind":"ans","id":"","msg_id":"u8","old_span":"۱۳"}` (fix_span «۱۴ دقیقه», fix_value 14 kept) | GUIDE (x6 Q4d): «taking back her FINAL answer is target.kind ans (msg_id of that answer), never said». u8 holds her final result «… ۹+۴=۱۳», and the store has it as t8#r1. |
| A_s08 t15 (B1 follow-on) | RELABEL | no retract (the undo of t14#k1 targets a correction that no longer exists); `answers [{"question_id":"q_recheck_1","value":"no","value_span":"","span":"همون ۱۳ درست بود"}]` | Once t14 is kind ans it is refused with one closed question (q_recheck_1: open, last_question). «همون ۱۳ درست بود» settles that question: the change is not right. An undo of t14#k1 has nothing to name (system rule: only listed ids). Ambiguity A9: her words also reply to the coach. |
| D_s38 t5 (B2) | RELABEL | target `{"kind":"ans","id":"","msg_id":"u4","old_span":"a²b/3"}` (fix_span «a²b/6» kept; the new `results` final item stays) | Same Q4d rule: u4 holds her final result «حجم = … = a²b/3» (t4#r1 in the store). A message edit of that answer is a take-back of her final answer. See A10 for the effect on her. |

## Counts

| verdict | eval (22) | addendum A1–A3 (3) | r34 (19) | Q4d refs (3) | total (47) |
|---|---|---|---|---|---|
| KEEP | 6 | 1 | 8 | 0 | **15** |
| RELABEL | 16 | 2 | 10 | 3 | **31** |
| BOTH-ACCEPTABLE | 0 | 0 | 1 | 0 | **1** |

- KEEP:
  - eval: go16, un13, f29_214, past05, close01, close03;
  - addendum: A3;
  - r34: A_s02 t014, A_s02 t022, dB1 t009, dB1 t010, dB2 t015, pwB2 t006, dp2 t010, tD2 t019.
- BOTH-ACCEPTABLE: r34 tD1 t026.
- Where the 31 RELABELs come from. Most bring a label up to a contract change that came after it was written:

| Source | Count | Cases |
|---|---|---|
| x3 R2, the day on the close | 4 | pd08, pd12, dd02, close04 |
| x2 `retract.when` | 5 | move01, move02, move04, move05, inf_11 |
| x4 `outcome` | 3 | dd01, dd03, dd16 |
| go13 | 3 | go08, go10, goal01 |
| x6 answers through the held question (replacing a direct close) | 4 | dB2 t009, dB2 t011, dB3 t009, pwC2 t026 |
| answers added beside the retract | 3 | t017, t012, t002 |
| Q4d `ans` | 3 | B1 t14, B1 t15, B2 |
| other contract rules | 6 | see below |

  The 6 «other contract rules» cases, each on a rule that does not depend on a later contract change:
  - inf_06: only listed ids;
  - inf_23 and tD2 t015: a said fix;
  - f2_034: `fix_expr`;
  - nB3 t014: the datum target;
  - dB1 t005: two readings ⇒ uncertain.

## Contract ambiguities, with the sentence that would settle each

- **A1. Day of the close vs a sentence naming today** (past05, close01, close03). *Proposed:* «`plan_done.when` / `deadline_done.when` take a day only from words that date the reported act itself (in its clause or governing it); a separate sentence that only names today («امروز جمعه‌ست») leaves `when` empty — the event's own date already carries it.»
- **A2. What a go13 «parameter» is** (go16). *Proposed:* «A parameter is a quantity, threshold or date of the same goal. A number that names WHICH item the goal is about (problem 4 ⇒ problem 5) replaces the goal: `text` is her words only, and nothing of the old goal is carried over.»
- **A3. Her corrected line as the reply to the shown round question** (A_oA1 t017, A_s02 t012, nB3 t002). The contract defines both `answers` and `retract`, but does not say whether both are booked, nor `value` vs `no`. *Proposed:* «When her reply to the shown `round` question restates the line with a new result, book BOTH: the `retract` (the fix) and `answers {value:"value", value_span: her new result}`; Q51 closes the question and applies no second rewrite. `no` is for a reply that rejects the line without giving a value.»
- **A4. A weekday that is today's weekday; the date base of a message edit** (dB1 t005, tD2 t019). *Proposed:* «A weekday name for a future act, said on that weekday, has two readings (today / seven days on) ⇒ `uncertain` unless her words pick one. A day word inside a «[اصلاحِ پیامِ قبلی]» edit resolves against the edited message's date; the context must list `prev[].at`, and without it two readings stay ⇒ `uncertain`.»
- **A5. A said fix of words that booked no record** (inf_23, tD2 t015). The eval note «retract needs a target» is not in the contract. *Proposed:* «A fix of her own earlier words is a `retract` with target kind `said` (id "", msg_id + old_span) even when those words booked no record; the fold rewrites the said text.»
- **A6. Withdrawing a datum with no new value** (pwB2 t006). No shape exists, so an invented number stays live. *Proposed:* «`retract.mode = "withdraw"` (target datum / calc, no fix): the record is marked withdrawn and what was computed from it goes stale; irreversible ⇒ second opinion as for a fix.»
- **A7. Clarification vs correction** (dB1 t009). *Proposed:* «Words that only narrow her own vague words without contradicting them («عید» ⇒ «عیدِ نوروز») are no `retract`. A clarified time is a `retract.when` only when the resolved day changes.»
- **A8. Which record a second fix targets in a replace chain** (dp2 t010). *Proposed:* «A fix of a value she already fixed targets the record the earlier correction targeted (the chain's original id in `context.corrections`), never the replacing datum linked to that correction.»
- **A9. A reply that settles the page question while speaking to the coach** (A_s08 t15). *Proposed:* «When her words settle the matter of the open `last_question` (here: her answer stays ۱۳), they answer it, even when they also reply to the coach; a bare yes/no stays bound only by the existing rule.»
- **A10. Q4d on an explicit message edit of her final answer** (D_s38 t5). The rule is applied as written, but it makes the page ask «is it right?» right after she typed an explicit «[اصلاحِ پیامِ قبلی]» to a correct answer — a noise ask for her. *Proposed:* «A `[اصلاحِ پیامِ قبلی]` edit whose new text holds a final result is booked as that new Result plus the `ans` fix with no closed question; Q4d's refusal applies to a bare take-back in chat.» (Owner/coordinator call; the label follows the current rule.)
- **A11. Partial outcome of a forecast whose period may still be open** (un13). *Proposed:* «A partial outcome of a forecast whose own period («این هفته») is not over settles nothing (no `fcast_verdict`, no `uncertain`); after the period, a conjunction («هر دو») met in part is a miss.»
- **A12. `outcome` vs `others` for what other people decided at the event** (dd16). *Proposed:* «`deadline_done.outcome` includes what happened at the event for her, other people's decisions there included («رأی رو گذاشتن برای بعد»); `others` is not used for it.»
- **A13. Direct close vs answering a held which-question** (dB2 t009, dB3 t009, dB2 t011, pwC2 t026). *Proposed:* «When her reply answers the shown `which` question, the held effect goes through `answers` only; no `plan_done` / `retract` / `fcast_verdict` item is booked for the same effect.»
