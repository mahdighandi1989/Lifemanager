# date37 — defect inventory (rounds 31–36): date / plan / recurring / deadline reader

Sources: `T/round3{1..6}{A,B,C,D}/defects.md` (also `findings/round3X/`), the round 31–36 hand-backs, `reports/fix36/date36_handback.md`. Collected by keyword filter (date|plan|deadline|recurr|every|روزش گذشت|موعد|تاریخ|درست است؟|…) over every defects.md (273 lines) and then read and classified by hand; lines of other families (stale engine, take-back, 📜 rows, 🎯 confidence, goal_update, mind card) were dropped. One instance = one (round, scenario, turn group) in which a runner logged the defect (STILL/CHANGED re-logs count; FIXED/NOT REPRODUCED do not).

## Counts per round

| sub-family | r31 | r32 | r33 | r34 | r35 | r36 | all |
|---|---|---|---|---|---|---|---|
| bind (answer binding — which open date ask her words answer) | 5 | 2 | 3 | 4 | 5 | 6 | 25 |
| done («همان … بود؟ انجام شد؟» / past ⇒ plan close) | 3 | 3 | 3 | 6 | 3 | 1 | 19 |
| deadline (deadline / deadline_done) | 0 | 2 | 0 | 1 | 0 | 2 | 5 |
| life (open-plans lifetime) | 5 | 0 | 0 | 0 | 1 | 3 | 9 |
| rec (recurring plans (every / next occurrence / roll)) | 0 | 0 | 1 | 2 | 2 | 11 | 16 |
| fcdue (🎯 due day (date ask of a forecast)) | 3 | 2 | 4 | 5 | 1 | 0 | 15 |
| intake (date ask intake (what is a plan to ask)) | 4 | 4 | 6 | 7 | 10 | 6 | 37 |
| edit (✏️ / correction of a day) | 1 | 0 | 4 | 5 | 5 | 5 | 20 |
| super (superseded rows in «امروز») | 0 | 1 | 2 | 2 | 2 | 2 | 9 |
| label (row / ask text and labels) | 1 | 2 | 1 | 3 | 6 | 4 | 17 |
| other (other family) | 0 | 0 | 0 | 1 | 1 | 0 | 2 |
| **all** | **22** | **16** | **24** | **36** | **36** | **40** | **174** |

Distinct ids: 88. The round-36 count (40) is the base line the targets are measured against on the replay suite (`tests/test_tour1_r37_date37.js`).

## Instances (id · sev · round:scenario turn · what she needed · page function · sub-family)

| id | sev | instances | what she needed | page function | sub |
|---|---|---|---|---|---|
| B35·D2 | S2 | 35:nB1 p11;36:nB1 p11 | a lone «آره.» to the page's last date ask is booked; no noise «کدام؟» | a47 prior provider «last» (turns<1) + a41 dateAnswer | bind |
| A31-2 | S2 | 31:s01 p22→p23 | a bare «آره» to a date ask answers only that ask (not prior-work steps) | a47 ARB / a45 priorReply | bind |
| R36-D-22 | S2 | 36:aD2 p5→p6 | «آره آخر آبان یادم بنداز» answers only the item asked for آخر آبان; the other items are not re-dated or renamed | a41 dateAnswer C72 «آره + other day» re-date | bind |
| D31-2 | S3 | 31:aD2 p5;33:aD2 s11;34:aD2 p5→p6;35:aD2 p5→p6 | same as R36-D-22 (her yes-with-day re-asked as a new question) | a41 dateAnswer C72 | bind |
| A36-3 | S3 | 36:s03 p17 | no «همان … بود؟ انجام شد؟» when the model saw the plan list and closed nothing; a different task | a41 doneFromHer28 seen36/M36_SHOWN | done |
| B34·D7 | S3 | 34:aB3 p14 | no «همان … بود؟ انجام شد؟» for an ongoing habit | a41 doneFromHer28 | done |
| B34·D12 | S3 | 34:dB1 p14 | «آزمون رو امروز گرفتم» is not matched to another plan's «انجام شد؟» | a41 doneFromHer28 past→plan | done |
| C34-14 | S3 | 34:aC3 p8,p41;35:aC3 p11,p42 | no «📜 … چیزی پرسیده نمی‌شود» + «همان … بود؟» pair | a41 doneFromHer28 | done |
| C35-9 | S3 | 35:aC3 p42 | a past report is not offered a later plan | a41 doneFromHer28 (fixed r36) | done |
| A34-24 | S3 | 34:aA4 p9;34:oA1 p14 | no «انجام شد؟» beside a model plan_done | a41 done ask | done |
| A31-5 | S2 | 31:s01 p53 | «ماهِ پیش … رفتم بانک» does not close a future bank plan | a41 doneFromHer28 | done |
| B31·D45 | S3 | 31:dB1;32:dB1 p14;33:dB1 today;33:dB3 today;34:dB1 post | her «امروز گرفتم» closes the matching plan or asks once; no stale «انجام شد؟» | a41 doneFromHer28 / Today | done |
| B31·D39 | S2 | 32:dB3 p10 | a done insurance is not asked again | a41 Today «انجام شد؟» | done |
| B33·D10 | S3 | 33:pwB2 post | an unconfirmed ask leaves «امروز» after plan_done | a41 lapse27 | done |
| B31·D10 | S3 | 31:s13 post | a date ask leaves «امروز» after she reported it done | a41 lapse27 | done |
| A32-15 | S3 | 32:oA1 end | Today does not ask «انجام شد؟» after she said she answered | a41 Today | done |
| R35-D-25 | S3 | 35:tD4 p14 | «زنگ زدم» with two open calls ⇒ one «کدام؟» | a41 doneFromHer28 | done |
| B36·D1 | S3 | 36:s14 p13;36:dB3 p15 | deadline_done closes the deadline (also an unconfirmed ask) with one line; no «روزش گذشت — انجام شد؟» | a41 deadline_done reader / Today | deadline |
| C32-10 | S2 | 32:s23 p42–p43 | a deadline whose day is in the date ask is not «در حرفش نیست» | a41 deadline verify | deadline |
| C32-13 | S2 | 32:s22 p25 | a deadline is booked only after «درست است؟» | a41 deadline booking | deadline |
| B34·D15 | S3 | 34:dB2 p1 | a dateless deadline is not given another plan's date | a41 deadline date fill | deadline |
| R35-D-17 | S3 | 35:tD2 p35 | a passed deadline gets «موعد رسید — انجام شد؟», not dropped | a41 deadline follow-up | life |
| R36-D-1 | S2 | 36:tD2 p18–p25;36:tD4 p27→p28,p47→p48 | a confirmed plan never leaves the open list after one unanswered «موعد رسید» ask | a41 open-plans lifetime (gone31/lapse) | life |
| D31-22 | S3 | 31:s32 today;31:s35 today;31:tD2 today;31:tD4 today | a day she gave is not lost after an unanswered ask | a41 lapse / Today | life |
| C31-48 | S2 | 31:s22 today | a plan with an unanswered date ask does not vanish | a41 lapse | life |
| R36-D-43 | S3 | 36:tD4 p15,p18 | an unrelated ✏️ does not hide confirmed plans | a41 editBooked27 / open list | life |
| R35-D-11 | S3 | 35:aD2 p5;36:aD2 p5 | a plan «امشب …» (today) gets a row/ask | a41 plan intake (today) | intake |
| R36-D-3 | S2 | 36:xR p2,s5;36:tD4 p8→p9 | «یک روز در میان» is a recurring plan (every 2 days); «سرِ برج»/«هر هفته» get a dated next occurrence; the passed row rolls | a41 every36 / nextOcc36 / roll | rec |
| R36-D-4 | S3 | 36:xR p4→p5 | after plan_done the prompt and «امروز» show the same next occurrence | a41 occDone36 | rec |
| B36·D3 | S2 | 36:aB3 p14 | «هر شش ماه»: plan_done of the due occurrence moves to the next one, never skips one | a41 occDone36 after roll36 | rec |
| B36·D2 | S3 | 36:s19 p19 | a pending ask of «هر دوشنبه» rolls to the next Monday and names the rule | a41 rollItem36 | rec |
| C36-6 | S3 | 36:oC1 p25 | a weekly plan sent with plan.same+when still gets its date (ask or row), not «قولِ بی‌تاریخ» | a27 same36 / a41 same36 filter | rec |
| C36-8 | S3 | 36:aC3 p6,p11,s113 | «از اولِ آبان هر ماه» ⇒ next on the 1st (rule anchor), no extra «۱ دی — درست است؟» row | a41 nextOcc36 anchor | rec |
| R35-REC | S3 | 35:aC3 p6,p14,s113;36:xR p1–p5 (CHANGED) | a recurring plan is one row with the next occurrence | a41 every36 | rec |
| D26-42 | S3 | 33:s37 s46;34:s37 s47 | «هر چند روز یکی» is a rhythm, not «موعدی ندارد» | a41 rhythm / every | rec |
| C33-17 | S2 | 34:aC3 p11;35:aC3 p11 | an instalment report does not close a monthly plan; no «همان … بود؟» | a41 doneFromHer28 / every | rec |
| R36-D-23 | S3 | 36:aD2 p4 | «از این هفته … سه‌شنبه» is weekly; no fragment carved out and asked apart | a41 herDates split / every | rec |
| NS37 | S3 | 36:tD4 p8→p9;36:s34 p10 | the first occurrence of a recurring plan is a date, not «next-session» | a41 nextOcc36 | rec |
| D31-27 | S3 | 31:oD1 p17 | a 🎯 with her deadline is not «بی‌موعد» | a41 predDue / fcast | fcdue |
| B31·D34 | S3 | 31:oB1;32:oB1 p24,p32,p33,p36;33:oB1 p25;34:oB1 p5,p25,p33,p37 | «تا جمعه/این هفته/هفته‌ی بعد» 🎯 gets that due day | a41 predDue | fcdue |
| B32·D3 | S3 | 32:aB3 p9;33:aB3 p9;34:aB3 p9 | «تا اون موقع» = the day she named before | a41 predDue | fcdue |
| B32·D23 | S2 | 32:dB2 c19–c20 | «همون سه‌شنبه ۱۰ آذر» dates only the item it names | a41 dateAnswer | bind |
| D31-20 | S3 | 31:tD2 p16,p36;33:tD4 p39,p40;34:tD4 p21,p39,p40 | each 🎯 of one message gets its due/ask | a41 fcast batch due | fcdue |
| C31-39 | S2 | 33:pwC2 p36;34:pwC2 p32 | each 🎯 of a multi-item message gets its deadline | a41 fcast due | fcdue |
| C34-13 | S3 | 34:pwC2 p30;35:pwC2 p31 | a 🎯 deadline ask uses the matching plan's booked day | a41 predDue ask | fcdue |
| R35-D-27 | S3 | 35:tD4 p42;36:tD4 p41→p42 | «آره، جمعه درسته» does not revive a lapsed ask of another item | a41 dateAnswer usedYes | bind |
| C31-26 | S2 | 31:aC3 p38 | «فردا بانک.» does not answer an older ask without asking | a41 dateAnswer fr32 | bind |
| B32·D11 | S2 | 32:s19 p15/p16 | «درسته» to a date ask does not close the pinned ask | a47 ARB | bind |
| A31-38 | S3 | 31:oA1 p5 | «ثبتش کن» (register the problem) does not book the date ask | a41 dateAnswer/ARB | bind |
| B33·D21 | S3 | 33:oB1 p26;35:oB1 p26 | «اون رو فعلاً ثبت نکن» about another item does not close a date ask (FIXED r36) | a41 dateAnswer exNo | bind |
| B34·D14 | S2 | 34:dB2 p13–post;34:dB3 p15–post;35:dB3 p15-post;36:dB3 p15/post | a date answer + plan.same is recorded; the asked row closes | a41 dateAnswer / plan.same | bind |
| B33·D20 | S3 | 33:dB3 p13;36:dB3 p13 | a resent sentence with an explicit day is not re-asked «کدام یکی؟» | a41 datePend resend | bind |
| R36-D-31 | S3 | 36:tD1 p15→p16 | a date ask is not «بی‌جواب ماند» while the next message answers something else | a41 date ask lifetime | bind |
| A31-1 | S3 | 31:s01 p35,p42 | the unanswered-notice of a «کدام روز؟» row does not say «تاریخ درسته» confirms | a41 unL31 | bind |
| A32-7 | S3 | 32:s05 p27;33:s05 p27–p28;34:s05 p27;35:s05 p30;36:s05 p28 | a correction of a past meeting is not a date ask | a41 herDates on a correction | intake |
| A33-3 | S3 | 33:s09 p25;34:s09 p24;35:s09 p25;36:s09 p24 | «امروز ۲۰ آذره» is not a date ask | a41 herDates | intake |
| C31-7 | S2 | 31:aC4 p9;32:aC4 p8;33:aC4 p8;34:aC4 p8;35:aC4 p9 | a past act «امروز … خریدیم» is not a date ask | a41 herDates | intake |
| C33-2 | S3 | 33:aC4 s29 | no 📜 past line + date ask in one turn | a41 herDates / past | intake |
| R32-D-1 | S3 | 32:s38 s41–s45 | a past act «امشب خودم گرفتمش» is not asked | a41 herDates PASTE32 | intake |
| R35-D-3 | S3 | 35:s34 p4;36:s34 p4→p5,p11→p12 | an excuse «فردا صبح کلاس دارم» is not a plan ask, and no «همان کلاس بود؟» | a41 plan candidate extraction | intake |
| B33·D16 | S3 | 33:nB2 p1;34:nB2 p1;35:nB2 p1 | «ماهِ دیگه …» with no model plan is not a «کدام روز؟» ask | a41 herDates | intake |
| B31·D29 | S3 | 31:pwB2 p8;32:pwB2 p8;33:pwB2 p8;34:pwB2 p8;35:pwB2 p8 | «امشب … و فردا …» two acts ⇒ two asks | a41 herDates second act | intake |
| C31-24 | S3 | 31:aC3 p56 | a second act sharing «سرِ برج» gets its ask | a41 herDates | intake |
| C31-19 | S3 | 31:aC3 p14;34:aC3 s37;35:aC3 p14;36:aC3 p14 | «عید» is asked | a41 whenInfo «عید» | intake |
| R35-D-26 | S3 | 35:tD4 p15;36:tD4 p15→p16 | «فردا … آزمایشگاه و پنجشنبه دندون‌پزشکی» ⇒ both get rows/asks | a41 herDates two in one | intake |
| D26-36 | S3 | 34:s32 p10;35:s32 p9 | no technical line «صفحه روز نمی‌سازد» to her | a41 list_add date note | intake |
| A33-27 | S3 | 33:s01 p28;34:s01 p31 | ✏️ «دیروز هم کلید …» (past) is not «کدام روز؟» + «📌 برنامهٔ خودت» | a41 datePend edit | edit |
| B31·D43 | S3 | 33:dB2 p10;34:dB2 p11;35:dB2 p10;36:dB2 | ✏️ to today is not «این روز گذشته» | a41 datePend pastDay28 | edit |
| C33-9 | S3 | 33:s22 s173;35:s22 s173;36:s22 | after ✏️ the old day's rows leave «امروز» | a41 datePend / Today | edit |
| D30-17 | S3 | 33:tD4 امروز | after ✏️ «پنجشنبه ⇐ جمعه» the plan is dated | a41 editBooked27 | edit |
| R36-D-32 | S3 | 36:tD2 p20 | ✏️ to a past day «۲۴ آبان» is flagged | a41 datePend pastDay28 | edit |
| C31-49 | S3 | 34:s22 p8;35:s22 p8;36:s22 | «منظورم شنبه بود» asks «کدام شنبه؟» | a41 retract plan day | edit |
| C31-47 | S2 | 31:s22 p23/p25;34:s22 s142/s167;35:s22 p22,p24;36:s22 | «… تا شنبه‌ست» on an open deadline ask moves that ask; no «چیزی برای عوض کردن نبود» | a41 retract/date ask | edit |
| D31-31 | S3 | 34:s35 p14;35:s35 p15 | «۱۵ ⇐ ۲۰ آبان» on an unconfirmed date moves that ask, no «چیزی ثبت نشده بود» | a27 retract → plan date | edit |
| R34-D-4 | S3 | 34:s35 p11→p12 | after «نه، شنبه نه — یکشنبه» no noise re-ask | a41 dateAnswer neg | bind |
| A33-7 | S3 | 33:s02 p23;34:s02 p23;35:s02 p25;36:s02 post | an old ask leaves «امروز» after the plan moved | a41 Today superseded | super |
| A33-26 | S3 | 33:s01 p54→end;34:s01 p57→end;35:s01 end;36:s01 end | one signing = one row in «امروز»; «سرِ برج» rent not «تأیید نشده» after «همین امروز» | a41 Today superseded / every | super |
| A32-17 | S3 | 32:s01 p56 | no unprompted move ask «۱۲ آذر (به‌جای ۱۷ آذر)» | a41 fell31 | super |
| R35-D-6 | S3 | 35:s34 p5;35:s35 p10;36:s34 p5→p6 | a plan label follows its day change | a41 plan label | label |
| R36-D-10 | S3 | 36:s35 p15→p16 | «مهلتش هم ۱۵ آبانه — چهارشنبه ۲۰ آبان (به‌جای ۱۵ آبان)»: text and day agree | a41 date re-ask label | label |
| R35-D-22 | S3 | 35:tD3 p57→p58 | a ⏰ title is not cut at the day word | a41 plan title split | label |
| C22-5 | S3 | 34:s22 s129;35:s22 s129,s142;36:s22 | a row text is the act, not «مهلتش تا پنجشنبه‌ست» | a41 date reader span | label |
| A26-8 | S3 | 32:s02 p11 | a date-ask quote carries only the act | a41 date ask quote | label |
| C28-22 | S3 | 32:pC3 s30;33:pC3 s30 | no raw ISO date on a step card | display | label |
| B27·D4 | S3 | 31:s19 p10;34:s19 p10 | ✏️ plan text keeps ZWNJ | a41 plan text after ✏️ | label |
| A34-8 | S3 | 34:s09,s02;35:aA4,s09,s02,s03,s04,s10;36:s02,s09,s03,s04,s10,aA4,oA1 | 📜 plan row «موعد» shows the asked/booked day, not «جلسهٔ بعد» | 📜 plan row label (dossier) — HANDED-OVER dossier37 | label |
| C35-1 | S3 | 35:aC4 p7 | 📜 plan due label with model when + unanswered ask is not «جلسهٔ بعد» | 📜 plan row label (dossier) — HANDED-OVER dossier37 | label |
| C34-16 | S3 | 34:aC3 s110;35:aC3 p11,s113 | 10-item plan-id cap | dossier37 (brief) | other |

Hand-overs (not this family, root named): A34-8 and C35-1 (📜 plan row «موعد: جلسهٔ بعد» label — the 📜 row reads `q.when` = next-session while the date ask is still open; the row label is dossier37's; the page record it should show, the open ask's day, is exposed by `APP.D37.dueOf(s, q)`), C34-16 (10-item plan-id cap, dossier37 by the brief).

