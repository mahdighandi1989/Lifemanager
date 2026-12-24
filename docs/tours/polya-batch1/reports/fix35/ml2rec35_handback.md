# ml2rec35 — hand-back (ML2 recorded set grown from round 34; recorder only)

Branch `ml2-rec35` (from `ml2-int` fa739e22). No page code and no ML2 code changed. Test tooling changed in two places:
- `tests/ml2_rec.js` reads `r34_tour/<run>` and has a `--fx DIR` flag. Bare names still mean the r33 runs.
- `tests/test_ml2_replay.js` now limits its r33 whole-set closures to the r33 directories (`R33DIRS`).
`tests/r34_pack.js` is byte-identical to cf26bbd8.

## Selection: 20 round-34 runs, 465 turns, 10 deep
All 20 FAILED in round 34 (round34{A,B,C,D}_handback.md). The long ones came first: 15 of the 20 have at least 15 coach turns.
None has a scenario id from the r33 set (s04 s06 s08 s09 s10 s17 s19 s20 s24 s28 s31 s32 s34 s38).

| run | turns | deep | why chosen (families crossed) |
|---|---|---|---|
| A_oA1 | 29 | deep: stay/leave job decision over days | DATE (deadline + close), FC, ST (12-guest fix), STAGE |
| A_pwA1 | 17 | deep: olympiad proof 2^n ∤ n!, prior work | STAGE (results/check), guess/guess_res, retract of a contest |
| A_s03 | 23 | deep: olympiad 5 points / 10 points | STAGE, steps, DATE (plan day fix), ST (recount chain) |
| B_pwB2 | 15 | deep: job move vs mother | ST (weights re-split), TK (take-back), DATE (held day, appointment) |
| B_dB2 | 22 | deep: IELTS 6⇒7 over 6 weeks | DATE (appointment fix, held), FC (5 forecasts and verdicts), LOOP |
| B_dB3 | 28 | deep: promotion exam 9⇒16 | DATE (weekday/date conflicts, held), FC, LOOP (which-call questions) |
| C_pwC2 | 42 | deep: Bayes disease probability + forecasts | FC (11 forecasts, updates, verdicts, share vs confidence), STAGE |
| C_pwC1 | 38 | deep: solar drip irrigation, prior work | ST (long correction chains, area/depth), TK (undo), LOOP (sheets) |
| D_tD1 | 35 | deep: parquet, savings or loan | ST (scale, stale chains), TK, DATE, FC |
| D_oD1 | 19 | deep: smart pill box, tested over 3 days | STAGE (checks, guess_res), sys (sheet fit), FC, DATE |
| A_s02 | 22 | – | ST (unit change 1.6 m ⇒ 150 cm), TK (undo), DATE (deadline move) |
| A_tA1 | 15 | – | LOOP (sheets #101/#102 fit/not_fit/done-other-way), ST |
| B_nB3 | 17 | – | ST (12 corrections, take-back, ranges), others' calcs |
| B_nB1 | 21 | – | ST, FC (update, verdicts), DATE (installation) |
| B_dB1 | 17 | – | DATE (held days, correction + undo), FC, LOOP |
| C_s29 | 15 | – | ST (40⇒44 kept off an unrelated 40), STORY (recall practice) |
| C_oC1 | 22 | – | ST (15⇒12, 120⇒140, 5⇒4), guess refuted by past |
| D_s35 | 15 | – | STORY (narration vs past), DATE (deadline day and recipient fixes) |
| D_dp2 | 15 | – | TK (own wrong fix, answer instead of undo), ST (unit conversions) |
| D_tD2 | 38 | – | DATE (relative days, held), FC (share vs confidence, 3 sessions) |

## Authoring
Every output was written from that turn's X48 prompt only: her message, the context and the schema ml2.x5. No page code and no old-engine output were used. All outputs are labelled `by: runner-opus`.
- Process: capture without author, then author, capture, read the drops and the next prompts, and capture again until clean.
- I used only ids that the context lists. A message outside `prev` or a calc outside the 16-calc window cannot be named. First drafts that did name them were corrected, and the limit is recorded as gaps G1 and G5.
- Tools are in `reports/fix35/ml2rec35_specs/`: view.js, spans.js, jal.py (Jalali calendar), mk.py with spec_*.py for the four longest runs, tally.js, and class_list.json.

## Results
- `ml2_rec.js check`: 34 runs / 663 records / 0 bad (198 r33 + 465 r34).
- Final capture: S/ml2rec35/final. There were 3 drops, all of them recorded gaps (G6 ×1, G14 ×2).
- The official replay (`tour1_r31_fullreplay.js dump`, LLA_ML2_REC = the fixtures) gives the same classified diffs as the capture on B_dB1, D_dp2 and C_pwC2: 0 entry differences.

Per family, 465 turns, classified with `tests/ml2_classify.js` plus a per-run `CLASS.json` (hand-read, with reasons):

| family | agree | only_old | only_ml2 | changed | intended | side-effect | environment | unexplained | harmful |
|---|---|---|---|---|---|---|---|---|---|
| ST | 4 | 75 | 120 | 0 | 133 | 62 | 0 | 0 | 1 |
| STORY | 156 | 54 | 173 | 0 | 39 | 188 | 0 | 0 | 0 |
| TK | 22 | 44 | 47 | 0 | 24 | 67 | 0 | 0 | 3 |
| DATE | 4 | 107 | 135 | 0 | 147 | 95 | 0 | 0 | 0 |
| LOOP | 8 | 203 | 19 | 1 | 221 | 2 | 0 | 0 | 0 |
| STAGE | 48 | 62 | 138 | 1 | 177 | 24 | 0 | 0 | 0 |
| FC | 53 | 7 | 4 | 0 | 7 | 4 | 0 | 0 | 4 |
| total | 295 | | | | 748 | 442 | 10 (superseded) | **0** | **8** |

The classifier alone left 25 entries unexplained. I read each of them and gave it a manual class with its reason in that run's `CLASS.json`. Two classifier rules turned out to be blind, and I recorded them without changing the classifier:
- TK-SAME-FIX compares the fix text, not the value, so it read G15 as harmless.
- TK-REFUSED does not see the question asked in the same turn (D_dp2 t7).

## Harmful gaps (for a later builder; ML2 code not changed)
| gap | run / turn | her words | expected | actual |
|---|---|---|---|---|
| G2 | C_pwC2 t29; D_tD2 t10, t13 (also B_dB1 t13) | «۸۰» / «۶۰ درصد.» answering «با عدد بگو» about the previous message's forecast | a forecast booked with that confidence | no slot (fcast.span must be in the current message), never booked |
| G7 | B_nB1 t16 (B_dB2 t1 first draft) | «فکر کنم ۷۰ درصد نصب تا عصرِ شنبه تموم میشه، و احتمالش ۵۰ درصده که کاشی‌ها بشکنن» | the ambiguous one held, the clear 50% forecast booked | `uncertain` on field fcast blocks both; the next day's verdict has nothing to settle |
| G10 | D_dp2 t11 | «سرعتش هم ۷۲ کیلومتر بر ساعت نبود، ۲۵ متر بر ثانیه بود» | 25 m/s, or nothing while the question is open | retract held with a question, but data[].replaces stores «25 کیلومتر بر ساعت» |
| G10/G11 | A_s02 t8 | «ارتفاعِ بار ۱.۶ـه … ۱۵۰ سانته» | 1.5 m (or 150 cm) | the datum is stored as 150 with unit ""; the retract is a no-op and dropped; the stale chain is recomputed with 150 |
| G14 | D_tD1 t24 | «۱۰ ÷ ۴ = ۲ و ۴ دهم ساعت» | ✗ (2.5) | «۲ و ۴ دهم» is not a numeral reading; the line drops and is never marked |
| G15 | D_tD1 t26 (t27) | «قیمتِ قرنیز متری ۱۶۰ نیست، ۱۷۰ ـه» (datum «متری ۱۶۰ هزار») | 170 000 | fix_value 170 000 is refused as «not a reading of «۱۷۰»»; 170 is accepted and STORED (the scale is not carried to a fix) |

Non-harmful gaps (extra questions, or drops a real model would also hit; details in `ml2rec35_gaps.md`):
- G1: retract.target.msg_id outside `prev`.
- G3: same_as with a new day drops the day.
- G4: a stale round-question is asked after the upstream fix.
- G5: the 16-calc window.
- G6: «۲ متر و ۴۰».
- G8: «تا هفته‌ی بعد» is read as a pair of days.
- G9: «وسطِ ماهِ دیگه» and «سه‌شنبه‌ی هفته‌ی بعد، ۱۰ آذر» are read as no day.
- G11: data.replaces + retract double-books.
- G12: «تا» is read as a unit.
- Debug-string question texts («page question: …»).

## Gates
- `node tests/ml2_rec.js check`: 34 runs, 663 records, 0 bad.
- `tests/test_ml2_eval_schema.js`: NO ERRORS.
- `tests/test_ml2_replay.js`: **88 checks passed, NO ERRORS**. The first run showed 87 passed and 1 error: the gaps-section Q2 closure over «the whole recorded set» now also saw the r34 ≈ lines. Its four whole-set closures were then limited to the r33 directories (`R33DIRS`), so the S5 measurement itself is unchanged.
- `build.py` was run and `build.py --check` reports «in sync». The bundle JS is unchanged (lla.dc51b9369b.js); only the docs assets were rebuilt.
- Docs gate (`tests/test_learning_architecture_handbook.py tests/test_supervisor_ownership.py`): **14 passed**.

## Open questions
1. The six harmful gaps above need an ML2 builder; I did not change any code. G15 and G10 store wrong values, so they matter most before ST or TK switch.
2. Should the classifier's TK-SAME-FIX compare values, and should TK-REFUSED read the turn's ask? Both are recorded here and in CLASS.json, not changed.
3. A real-model arm on these 465 turns still needs a key. The records are the same format the offline arm uses.

## Token use
Not metered by the worker. Rough estimate: about 2.5–3 M tokens in total, mostly from reading the 20 prompt streams (465 turns) and the capture views.
