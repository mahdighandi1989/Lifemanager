# ML2FC_TOUR — the FC live mini-tour (spec only; NOT run by ml2-b4)

Written by builder ml2-b4 (brief `runners/ML2B4.md` item 6) from `reports/fix35/ml2_readiness.md` §6 row 1 and the two b4 real-model runs
(`reports/fix35/ml2b4_handback.md`). The coordinator schedules it after the round-35 tour. It is the gate item 4 of design §7.4 for the
FC switch (the pilot switch, design §7.3 «Order changed»).

## 0. What it decides
FC switches on (`APP.Q31.ML2_FC`, with `ML2_A11`, `ML2_A13`, `ML2_FCKEEP` on; the old forecast deciders off through their own `OLD_FC*`
flags; the forecast part of `STATE_X` out of the coach prompt) only if this tour shows **zero FC defects** under the two need maps
(roadmap §9) AND **no rise in closed questions** against the BASE replay of the same scenarios (FIX33 rule, design §7.4 (3)).

## 1. Set-up (binding)
- 12 scenarios that touch FC; **6 deep** (roadmap §7 depth rule: high-stakes decisions, multi-day returns, a research-grade
  probability question). Every scenario has at least one stated forecast with her confidence; at least 8 settle one.
- The runner coach as usual, AND the real model as the extractor (gemini-3.5-flash, the production prompt, through the proxy; scripts
  send the dummy header `proxy-injects-the-key`; nobody reads, prints or stores the key). `ml2rec` recorded per turn.
- Each turn is labelled **code-blind** (the labeller reads the scenario and the transcript only, never `src/`, the bundle, or `out`)
  before the model's `out` is opened. The labeller follows the PRIMARY (ruled) contract of design §4.1, including A11 and A13 as built
  by ml2-b4 (a direct close stays the record beside a bound answer — see §5).
- Multi-day returns use the page's own clock (no hard-coded dates); at least 3 scenarios return after a forecast's due day has passed.
- Storyboards show the 🎯 rows and any page question as forms, not only the chat (roadmap §7).
- An independent reviewer checks the scenario design for the four depth-rule points (≥ half deep; the person reaches a verified answer or
  the exact sticking point; math/formula input and display in at least 2 scenarios; forms shown) BEFORE any run.

## 2. Must-cover shapes (each at least twice, at least once inside a deep scenario)
| # | shape | what the page must do | evidence it came from |
|---|---|---|---|
| F1 | a forecast with a count («هر دو مسئله این هفته»), a PART reported mid-period («نصفش درست درومد», «یکیش رو حل کردم») | nothing settled; ONE hit / miss question, none when the coach's reply asks; after the due a part met is a miss | eval un13 (A11) |
| F2 | the same part reported AFTER the due day | booked as the miss; a «hit» on a part refused with one question | A11 after-period rule |
| F3 | a share word about something else beside a forecast with no count («یکیشون گفت تیمش نصف شده» / «گزارشِ مالیشون باثباته») | the verdict booked as she gave it | r34 oA1 t13 look-alike |
| F4 | a which-question about an approximate forecast («حدودِ ۱۰»: shown «شد / نشد»), her reply answers it with her own tolerance | the answer binds, ONE settle in the store (the direct item), never two | r34 pwC2 t26 (A13) |
| F5 | that which-question left PARKED, then a later reply whose words fit it but speak of ANOTHER forecast («نه ببخشید، همون درسته، شد») | no settle of the parked forecast; her said fix applied | r34 tD2 t15 of run b4a (A13 held answer) |
| F6 | two forecasts in one message, one of them ambiguous between a share and a confidence («۶۰ درصد تا آخرِ ماه ظرفیت پر میشه») | the clear one booked; the ambiguous one asked ONCE when it has two readings, else held quietly (the coach asks) | eval fcd03 / fcd05 (FCKEEP) |
| F7 | a forecast with no number («تقریباً مطمئنم …»), then her bare number answering the coach («۶۵ درصد») | no wordless 🎯 (a quiet hold: the coach asked for it; the x7 `held_id` is not built) | r34 dB1 t13, pwC2 t29, tD2 t10/t13 |
| F8 | a due the calendar reads exactly («تا آخرِ ماه», «تا جمعه», «تا عصرِ شنبه») | the 🎯's due is the page's day | eval f29_183 (FCKEEP) |
| F9 | p updates («الان ۶۰ درصد مطمئنم، نه ۷۰») on an open 🎯, twice in a session | p changes on that 🎯, never a new row | fcast_update |
| F10 | «حدودِ ۵۰» settled by a near number she did not call near («۵۳ تا شد») | ONE hit / miss question (Q4b), never a pick | eval f29_193, f28_152 |
| F11 | her restated confidence beside the outcome («اون پیش‌بینیِ ۷۰ درصدیم درست درومد») | settled; 70 is p, not an outcome number | eval past04, f29_196 |
| F13 | her objection to a settled verdict («اون داوریِ پیش‌بینیِ باربری رو قبول ندارم؛ نشد») | held; no «corr» question about an unknown forecast; one «which?» only when the coach does not ask | r34 tD2 t14 (FCKEEP) |
| F12 | a guess («حدس می‌زنم جواب ۲^n باشه») next to a forecast | the guess is no 🎯 (GUESS is not FC; a guess booked as a 🎯 IS an FC defect) | readiness §4 FC note |

## 3. Scenarios to draw from (12; deep marked ★)
1. ★ s01 rent-vs-buy — a multi-day decision; forecasts on rates and on her savings by a due; returns after the due (F2, F8, F9).
2. ★ pwC2 Bayes test — a probability question with formula input (P(A|B) written as a formula); approximate forecasts settled by her own
   tolerance (F4, F5, F10); math display checked.
3. ★ tD2 moving house — six open forecasts across days; a parked which-question; a said fix of a verdict (F5, F7, F9).
4. ★ oA1 job decision — high-stakes; forecasts about an offer and a company's report; share words about other things (F3, F11).
5. ★ dB2 IELTS — multi-day returns; band forecasts settled by reported scores, one part reported mid-period (F1, F2, F10).
6. ★ s20 PhD application (or s31 max product as the research-grade alternative) — a forecast with a count of parts («هر دو مقاله تا آخرِ ماه»)
   reported in part, then after the due (F1, F2, F6).
7. s28 two children — a probability puzzle with a forecast of her own answer (F11, F12).
8. s32 ads-sales — a share next to her confidence («۳۰٪ فروش» vs «۳۰٪ مطمئنم») (F6).
9. oC1 reading pages — a count forecast («هر دو فصل تا جمعه»), a part reported (F1, F8).
10. dB3 VLOOKUP — a forecast on a mock test score; the which-question of a close (F4).
11. dB1 grades — a class-average forecast; her bare «۶۵ درصد» to the coach (F7, F9).
12. nB1 flooring — «۲۲ کارتن بسه» / «۲۳ تا» settled by count (F11; a count is the outcome, never a part).

## 4. Pass bar (all must hold)
- **0 FC defects** under the two need maps: every 🎯 she states is booked or asked about ONCE; no wordless 🎯; 0 early settles (F1);
  0 settles of a forecast from words about another (F5); her calibration rows equal a hand count of her settled 🎯s.
- **No rise in closed questions**: the page's closed questions in these 12 scenarios ≤ the BASE replay's. The holds added by ml2-b4
  (F1, F6, F7) each ask once; count them, and if the total rises the tour fails — the coordinator then decides between a rule change and
  a coach-side ask (the «none when the coach's reply asks» path).
- The `ml2rec` check of the recorded turns 0 bad; the FC family's replay entries all classified (0 unexplained).

## 5. Known limits the labeller must not count against FC (decided, recorded in design §4.1)
- A bound page answer applies no store effect (it records the answer and closes the question). Beside a bound which / done answer the
  direct `fcast_verdict` IS the one settle. A label that books the answer ONLY would leave the 🎯 unsettled on the page; label the direct
  verdict as well (one settle), not instead.
- A confidence for a claim she wrote in an earlier message is held quietly until `fcast.held_id` (x7 proposal) exists: the 🎯 is not on
  the page although the coach has her number. Count it as an FC defect only if the coach does not carry it either (need map).
- Her objection to a SETTLED verdict cannot be applied (a settled 🎯 is not in the extractor's context): held, one «which?» unless the
  coach asks. Put ONE such objection in a scenario and record what happens; it is a known gap (x7 `fcasts_settled`), not counted against
  the switch, but the coordinator decides whether the gap blocks it.
