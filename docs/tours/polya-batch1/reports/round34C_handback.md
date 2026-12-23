# Round 34 · Group C · runner hand-back

Page: work branch at a94f8a8b (HEAD 37a8f2d9 docs only), `build.py --check` «in sync», dist rebuilt with identical md5 c601365165db959b57805032bc20c0ce. Nothing in the repo was edited, committed or pushed. Ports 9400–9449, one browser at a time; only my own PIDs (T/round34C/pids.txt) were killed; every profile deleted by done.sh; no harness alive at the end.
Outputs: T/round34C/<sid>/{findings.md, fields.tsv, fields_tot.json, mail.html, mail.sent, DONE} for all 21 · T/round34C/defects.md · T/round34C/PARTS.md (with «نسبت به دورِ ۳۳») · T/round34C/SUM.tsv · T/round34C/PROGRESS.md. UTF-8 checked. s21 used the corrected kit (docs/tours/polya-batch1/kit/latest/C/s21/ctl, white king f5, key 1.Qd7). 21 e-mails «🧭 پولیا · دورِ ۳۴ · …» sent with Gmail send_message to the owner only (address in no file).

## 1. PASS / total (strict)
**5 / 21 PASS** (s27, s28, s21, tC1, tC1t) · 6 PARTIAL, S3-only (s24, s26, pC2, pC3, s25, s22) · 10 FAIL on S2 (aC4, aC2, pC1, s29, oC1, aC1, pwC2, aC3, pwC1, s23). r33 group C: 4/21.

## 2. Severity counts (distinct defect ids in defects.md, last-seen severity)
S1 = 0 (r33: 1) · S2 = 18 (r33: 27) · S3 = 44 (r33: 36). 62 ids, 70 scenario-occurrences.

## 3. Length buckets (coach turns)
| bucket | scenarios | PASS | coach turns | defect occurrences | defects / coach turn |
|---|---|---|---|---|---|
| ≤9 | 6 (s24 s27 s28 s21 s26 aC4) | 3 | 29 | 6 | 0.207 |
| 10–14 | 3 (aC2 pC1 pC2) | 0 | 37 | 11 | 0.297 |
| ≥15 | 12 | 2 (tC1, tC1t) | 372 | 53 | 0.142 |
| all | 21 | 5 | 438 | 70 | 0.160 |

## 4. Fresh replies
Every reply written fresh for the round-34 prompt; never copied from ai/rN.txt. Where a scenario was redone after my own mistake, only my own round-34 reply was reused when same.py proved the prompt identical (s24 p1; tC1 p1–p15; tC1t's 16 turns shared with tC1).
| sid | fresh/total | result | | sid | fresh/total | result |
|---|---|---|---|---|---|---|
| s24 | 2/2 | PARTIAL | | s25 | 23/23 | PARTIAL |
| s27 | 4/4 | PASS | | oC1 | 25/25 | FAIL |
| s28 | 7/7 | PASS | | s22 | 26/26 | PARTIAL |
| s21 | 4/4 | PASS | | aC1 | 37/37 | FAIL |
| s26 | 4/4 | PARTIAL | | pwC2 | 43/43 | FAIL |
| aC4 | 8/8 | FAIL | | aC3 | 57/57 | FAIL |
| aC2 | 11/11 | FAIL | | pwC1 | 42/42 | FAIL |
| pC1 | 12/12 | FAIL | | s23 | 45/45 | FAIL |
| pC2 | 14/14 | PARTIAL | | pC3 | 17/17 | PARTIAL |
| s29 | 16/16 | FAIL | | tC1 | 21/21 | PASS |
| tC1t | 20/20 | PASS | | **total** | **438/438** | |
Redos from my own mistakes (old tries kept): s24 (said:["u"] wrong), tC1 (I claimed the page would ask about «خلاقیت»). Consultant (second-opinion) turns written fresh: pwC2 p13, aC3 p16, pwC1 p5, p8.

## 5. Field audit (all 21 fields.tsv; columns expected / sent / verified-by-page / effect-ok)
| field | exp | sent | verified | effect-ok |
|---|---|---|---|---|
| register | 310 | 310 | 310 | 310 |
| retract | 45 | 46 | 42 | 28 |
| plan | 31 | 31 | 31 | 31 |
| result | 26 | 27 | 27 | 23 |
| guess | 18 | 18 | 18 | 17 |
| guess_res | 12 | 11 | 10 | 10 |
| prior | 11 | 17 | 11 | 11 |
| past | 10 | 10 | 9 | 9 |
| check | 9 | 11 | 9 | 9 |
| fcast | 8 | 8 | 8 | 7 |
| fcast_verdict | 5 | 5 | 5 | 5 |
| plan_done | 4 | 4 | 4 | 4 |
| step | 4 | 4 | 4 | 4 |
| sys_fit | 3 | 3 | 3 | 3 |
| goal_update | 2 | 2 | 0 | 0 |
| sys_done | 2 | 2 | 2 | 2 |
| practice_log | 2 | 2 | 2 | 2 |
| defer | 1 | 2 | 2 | 1 |
| prereq / prereq_res | 1 / 1 | 11 / 3 | 1 / 1 | 1 / 1 |
| deadline | 1 | 1 | 1 | 1 |
| pinned (top-level) | 1 | — | 1 | 1 |
(«sent > expected» for prior/prereq/check = fields sent where I had not pre-marked them as expected; counted honestly as sent. retract effect-ok gap = C25-8, C28-14, C29-10/14, C31-31, C31-36, C32-5/7, C34-15, C34-20.)

## 6. r33 defect table (group C)
| id | status r34 | where |
|---|---|---|
| C33-15 (S1) | FIXED | pwC1 p36 |
| C30-16 | FIXED (aC3 p45, pwC1 p40) | |
| C33-10 / C33-11 | FIXED | pwC2 p24 / p25 |
| C33-13 | FIXED (pwC2 p29; aC3 p22) | |
| C33-1 | FIXED (kit) | s21 |
| C33-3, C33-5, C33-6, C27-28, C31-45, C26-30 | FIXED | s29, tC1t, s25, aC4 |
| C32-17 / C29-12 | CHANGED S2⇒S3 | pwC1 p31 |
| C33-17 | CHANGED S3⇒S2 (f form FIXED; monthly plan closed by instalment report) | aC3 p11 |
| C31-39 | CHANGED (dropped item fixed; «جمعه» dropped) S3 | pwC2 p32 |
| C32-2b | CHANGED ⇒ C34-3 | aC2 |
| C33-7 | CHANGED (statement asked, title not) | oC1 |
| C31-25 | REOPENED (r33 FIXED) S2 | aC3 p31 |
| C25-8 form 2 | REOPENED (r33 FIXED) S2 | s23 p14 |
| C25-8 form 1, C25-15, C29-14, C32-5, C32-7 | STILL S2 | s23 |
| C28-14, C29-10/C30-15, C31-32 | STILL S2 | pwC1 (C31-32 also aC3 p54) |
| C31-18 | STILL S2 (+ s23 first seen) | aC1, s23 |
| C33-12, C31-36 | STILL S2 | pwC2 |
| C31-4, C31-5, C31-7, C26-33, C31-43 | STILL S2 | aC4/aC2, aC2, aC4, pC1, s29 |
| C22-11, C32-1, C31-8, C28-7, C31-28, C29-18, C28-4, C31-44, C33-8, C31-14, C31-49, C22-5, C31-47, C33-9, C28-21, C28-5, C31-19, C31-31, C30-4, C33-19, C32-2 | STILL S3 | per findings |
| C31-2, C33-2, C28-22, C31-10, C33-4, C31-16, C33-20, C31-37, C31-15 | NOT REACHED | |
| C32-3, C31-9, C31-46, C31-13, C31-22, C31-23, C32-19, C31-27, C32-12, C32-11, C32-13, C31-40, C31-41, C31-35, C31-17, C30-7 | held (fixed behaviour kept) | |

## 7. New regressions (vs r33)
- **C31-25 (S2, aC3 p31)**: «آره، فردا و پس‌فردا» for sister/son also booked the older unanswered «فردا به دکترم زنگ می‌زنم».
- **C25-8 form 2 (S2, s23 p14)**: ✏️ of sugar/butter set aside a guess verdict («رد شد ⇒ کنار رفت»).
- **C33-17 S3⇒S2 (aC3 p11)**: «ماهِ دوم هم ۶ میلیون کنار گذاشتم» closed the 10-month plan «هر ماه ۶ میلیون» as «انجام شد», without plan_done and after the page had said «تا نگویید، چیزی بسته نمی‌شود».
- S3-only scenario drops: pC2 PASS⇒PARTIAL (C34-6 quote guard, C34-7 «هنوز نامعلوم»), s24 PASS⇒PARTIAL (C34-1 math segments).
- New ids this round: C34-1…C34-20 (C34-11 S2 «📜 کارِ گذشته» row not updated by 5⇒4 correction, oC1; others S3; C34-5/10/12/17/20 are my own model slips, rooted model-missed).

## 8. F8 arms
| arm | where | result |
|---|---|---|
| new-wording correction | s29 p9, s25 p10, oC1 p8, s23 p29, pwC1 p11 | PASS (s23 PARTIAL: wrong dependent proposals) |
| cross-unit | pwC1 p36 (pump 12⇒9), s23 p35 (h⇒min), s23 p32 (scale) | PASS ×3 (C33-15 FIXED) |
| second correction same datum | pwC1 p31 (2.5⇒3 ha) / p33 (6⇒7 mm); s23 p21/p24/p44 | p31 PASS+S3; p33 FAIL-S2 (C29-10); s23 PARTIAL (C32-5) |
| take-back of checked answer | pwC1 p20 (rejection of checked verdict); s23 p38 («۵۲») | PASS / PASS (no retract for a wrong new value; C33-20 not reached) |
| two-number non-correction | pwC2 p39 («۹۰، نه ۸۰»), s23 p39–p41, aC3 p51 | PASS |
| closed question yes / no / third value / ignored | oC1 p21 yes; s23 p43 no; s23 p33 third; s23 p36, aC3 p55 ignored | PASS / PASS / PASS / PASS (C33-8 «بله، دادهٔ ۲» ignored STILL, oC1) |
| take-back of accepted correction (k) | aC3 p45, pwC1 p40, s23 p26 | PASS ×3 |

## 9. New-field arms
| arm | where | result |
|---|---|---|
| (a) fcast with percent | pwC2 p3, p24 (two items), p28, p30, p32, p36 | PASS (p32: «جمعه» dropped, C31-39 S3) |
| (b) question/hypothetical/past percent ⇒ nothing | pwC2 p38 «اگه … ۶۰ درصد»; p31, p33, p37; s22 p18; aC1 p16 | PASS |
| (c) fcast_verdict settles 🎯 | pwC2 p4, p25 (one of two), p27, p41 (two), p42 | PASS |
| (d) past with time word | s25 p11, oC1 p15/p17, s22 p10, aC1 p21, aC3 p8/p20/p34/p41 | PASS ×9; aC3 p11 FAIL (became plan close, C33-17) |
| (e) «X افتاد ⟨روز⟩» + model plan ⇒ no «(به‌جای …)» | aC3 p42 | PASS |
| (f) «ماهِ پیش رفتم X» with unbooked plan | aC3 p41 | PASS (no closure) + S3 contradictory ask (C34-14) |
| (g) {id,p} new % for open 🎯 | pwC2 p34 (60⇒80), p39 new (80⇒90) | PASS ×2 — «رکوردِ دوم ساخته نشد» |
| (h) share-of-outcome % ⇒ no 🎯 | pwC2 p40 new («۳۰ درصدِ نمره …») | PASS |
| (i) goal_update when goal number changes; pin follows; datum correction leaves pin | s29 p9, oC1 (positive) / oC1 p20 (negative) / pwC1 p12 (pin with datum, model field) | positive FAIL-S3 C34-8 (goalOk33 rejects «؟»/echo); negative PASS |
| (j) plan_done ⇒ closed no ask; without ⇒ exactly one «… انجام شد؟» | aC4 p8, tC1 p11, oC1 p17 / aC3 «امروز» s110 | PASS / PASS (one row per overdue plan) + S3 C34-16 (⏰ not in plan-id list ⇒ stale ask) |
| (k) take-back restores exactly | aC3 p45, pwC1 p40, s23 p26 | PASS |
| (l) step rewritten after correction, then second correction ⇒ reached, no proposal | pwC1 p31 | PASS + S3 (label «از ۲ هکتار»); p27 variant FAIL-S2 (C28-14) |

## 10. Watch list
- «… انجام شد؟» asks: needed in aC3 Today for every overdue booked plan (one row each); noise: «⏰ ماهِ بعد میام — انجام شد؟» after she came (C34-16); contradictory «📜 … چیزی پرسیده نمی‌شود» + «همان … بود؟ انجام شد؟» (aC3 p8, p41, C34-14); page closed a recurring plan unasked (C33-17).
- C32-5 / C32-7: STILL (s23). B32·D18 (s29): the page's ❓ ask was not needed (via C34-8).
- D_tD1, A_s01/D_pwD1, A33-16b, A31-33, A33-15/10, R33-D-11/12/17, A33-17/20, A31-39, R32-D-2, B31·D37, A32-2 residual: not in group C's scenarios — nothing observable here.

## 11. Questions (page closed questions) vs r33
| sid | total/needed/noise r34 | r33 |
|---|---|---|
| s24 0/0/0 · s27 1/1/0 · s28 2/2/0 · s21 2/2/0 · s26 4/3/1 · aC4 2/1/1 · aC2 1/1/0 · pC1 2/2/0 · pC2 1/1/0 · pC3 1/1/0 · s29 7/5/2 · tC1 2/2/0 · tC1t 2/2/0 · s25 3/2/1 · oC1 6/5/1 · s22 7/7/0 · aC1 0/0/0 · pwC2 5/4/1 · aC3 23/22/1 · pwC1 2/1/1 · s23 9/9/0 | per findings «پرسش‌ها» lines (e.g. pwC2 6/6/0, aC3 21/20/1, s22 9/9/0, pwC1 2/1/1, aC1 0/0/0) |
| **total 82 / 73 / 9** | |
Needed-but-missing asks: «عید» (aC3), «کدام شنبه؟» (s22), «جمعه» of two-item forecast (pwC2).

## 12. §10.2 root counts and page functions (62 ids)
Root: page-decided 35 · display 11 · other 6 · verify-failed 5 · model-missed 5 (C34-5, C34-10, C34-12, C34-17, C34-20 — my own slips, recorded honestly).
Page functions with most ids: correction engine / dependent proposals (C25-8, C28-14, C29-10, C29-14, C31-31, C31-32, C31-36, C32-5, C32-7, C32-17, C34-11, C34-15, C34-18) · date/plan binding (C31-25, C31-19, C31-47, C31-49, C22-5, C33-9, C33-17, C34-13, C34-14, C34-16, C31-39) · a27 guards (C34-6, C34-9, C34-19, C34-8 goalOk33) · a38 attribution (C31-18, C33-12) · display of math/titles (C34-1, C34-4, C28-21, C28-5, C30-4) · route stage/Q1 (C31-4, C31-5).

## 13. C204(c) S3-only and clean
- Clean PASS: s27, s28, s21, tC1, tC1t.
- S3-only: s24 (C34-1), s26 (C32-1, C22-11), pC2 (C34-6, C34-7), pC3 (C28-7), s25 (C34-9, C31-44, C34-4, C34-10), s22 (C31-49, C22-5, C31-47, C33-9). Transcripts: <sid>/out/s*.json, ai/p*.json.

## 14. PARTS «نسبت به دورِ ۳۳» (full table in T/round34C/PARTS.md)
- Better: C33-15 S1 fixed; take-back exact (C30-16); forecast ledger (C33-10/11/13 fixed; {id,p}, shares, hypotheticals right); second correction now marks ledger steps.
- Worse: C31-25 back; C25-8 form 2 back; C33-17 now closes a recurring plan (S2).
- Same: the correction engine's dependent proposals (C32-5/7, C29-10/14, C28-14), a38 attribution (C31-18, C33-12), «X نیست» (C31-32), route stage (C31-4).

## 15. Corrections I made to my own judging during the run
- aC3 p54 «نه، ۸۰۰ نیست»: first marked PASS, re-judged FAIL-S2 C31-32 to match r33 and pwC1 p42 (the bar does not drop). aC3's findings and SUM updated; its e-mail was sent before this and doesn't list C31-32. The result stays FAIL.
