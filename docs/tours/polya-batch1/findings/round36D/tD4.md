# tD4 — مادربزرگ، کارهای آذر: تاریخ‌ها، پیش‌بینی‌ها، گذشته در برابرِ آینده — دورِ ۳۶ (گروهِ D · تورِ زندهٔ نقطهٔ وارسی)

## خلاصه برای مالک
مادربزرگ و کارهای آذر (اجرای دوم): همهٔ پیش‌بینی‌ها با درصدِ خودش، موعد، به‌روزرسانی با شناسه و داوری‌های «به گفتهٔ خودت» درست (Brier ۰٫۱۰۹ از ۷)؛ «سرِ برج» ماهانه پذیرفته شد؛ برگهٔ «دو نفر روی یک مرورگر» ثبت شد. ولی بیمه، بانک، آرایشگاه، خیاطی و ورزش پس از یک پرسشِ بی‌پاسخ بی‌صدا از فهرستِ باز رفتند؛ پس از ✏️ پرسشِ روزِ آزمایشگاه افتاد؛ یک «آره، جمعه درسته» سه پرسش، از جمله پرسشِ منقضیِ داروخانه، را بست. (اجرای نخست کنار رفت: من درصدها را کسری فرستادم و صفحه هر ده پیش‌بینی را بی‌صدا دور ریخت.)

## اجرا
- r36: پاسخ‌های تازه 50/50 نوبتِ مربی (FRESH-r36؛ ۰ کپی؛ هیچ ai/rN.txt ِ پیشین کپی نشد) · دستهٔ طول: ≥15
- کیت: گام‌های خودِ او از کیتِ دورِ ۳۵ (specs «from r35 kit»؛ گام‌های تازه «new»)؛ صفحه: شاخهٔ کار در ceb2d851 (run36.js)، build.py --check «in sync»، dist ِ ساخته؛ همهٔ داوری‌ها در همین دور دیده شد (C201).
- پایان: {"exit":true}؛ مرورگرِ playwright بی پروفایلِ ماندگار (chromium.launch، پروفایلِ موقت با بستنِ مرورگر پاک شد)؛ PIDها در pids.txt، فقط همان‌ها.
- ممیزیِ فیلد: 70 سطر در fields.tsv — n=38 · silent=1 · y=25

## معیارها (متن از طراحیِ سناریو؛ «—» = جداگانه حکم نگرفت؛ حکمِ سناریو از جدولِ ایرادهای همین دور)
- [—] دو کار با یک «سرِ برج» هر دو پرسیده شوند (D30-12)
- [—] روزِ هفته/تاریخِ ناجور «کدام یکی؟» (D30-13)
- [—] کارِ گذشته «۲۰ آبان رفتم» سطرِ 📜 بی‌پرسش (D30-16)
- [—] «۶٫۵» فارسی در 🎯 (D30-14)
- [—] برنامهٔ گذشته در «امروز» با «انجام شد؟» (D30-15)
- [—] موعدِ بی‌جوابِ 🎯 به‌شکلِ 🎯 نه 📅 (D30-3)
- [—] دو درصد در یک جمله با موعد ⇒ دو 🎯 (p21)
- [—] «شنبه نه، یکشنبه» ⇒ یکشنبه (T37a)
- [—] حال/گذشته با درصد 🎯 نشود (T38b/T38c, p22)
- [—] به‌روز کردنِ ۴۰⇒۶۰٪ همان 🎯 (T38a)
- [—] برنامهٔ کسِ دیگر («کلاسِ خیاطیِ نوه‌م») پرسیده نشود (C194/C19)
- [—] پیش‌بینیِ دوم در یک جمله با خبر ثبت شود و دستیار درست بگوید
- [—] پرسشِ روزِ بی‌جواب «در امروز به‌شکلِ پرسش می‌ماند»
- [—] ✏️ پرسشِ کارِ دیگر را نبرد (D30-17)

## ایرادهای دورِ ۳۵ ِ این سناریو — در همین دور (FIXED | STILL | CHANGED | REOPENED)
| id | وضع | p<N>/جا | آنچه این دور دیده شد | ریشهٔ §10.2 | کارکردِ صفحه |
|---|---|---|---|---|---|
| R35-D-25 | STILL | p13 | «زنگ زدم» با دو تماسِ باز — پرسشِ صفحه نیامد | page-decided | call disambiguation |
| R35-D-26 | STILL | p15→p16 | پس از ✏️ فقط «جمعه دندون‌پزشکی» دوباره پرسیده شد | page-decided | date re-ask after edit |
| R35-D-27 | STILL | p41→p42 | «آره، جمعه درسته» موعدِ «داروخونه فردا بازه» (بی‌جواب‌مانده) را هم ثبت کرد | page-decided | yes binding |
| R35-D-28 | NOT REPRODUCED | — | — | — | verifier |
| D31-36 | NOT RE-SEEN (پسرفتی دیده نشد) | — | — | — | — |
| R35-D-M17 | N/A | — | — | — | — |
| R34-D-10 | FIXED (دوباره دیده شد) | p21, p39, p40 | دو پیش‌بینیِ یک پیام جدا با موعد | — | — |

## ایرادهای تازهٔ این دور (پسرفت، بازوی تازه، یا لغزشِ مربیِ همین دور)
| id | سطح | پسرفت؟ | ریشهٔ §10.2 | p<N> | چه شد (بازتولید) | کارکردِ صفحه |
|---|---|---|---|---|---|---|
| R36-D-1 | S2 | نه (watch ِ دورِ ۳۵) | page-decided | p27→p28, p47→p48 | pl2/pl3/pl7/pl8 (۱۲ ⇒ ۸) و pl13 پس از یک پرسشِ «موعد رسید» بی‌پاسخ حذف شدند | open-plans lifetime |
| R36-D-43 | S3 | نه | page-decided | p15, p18 | پس از ✏️ ِ بی‌ربط، pl2 و سپس pl3 ِ تأییدشده پیش از موعد از فهرستِ باز غایب (هر دو اجرا) | open-plans list |
| R36-D-3 | S3 | بازوی r | page-decided | p8→p9 | «سرِ برج» ⇒ «🔁 هر ماه، بارِ بعد next-session» (قاعده ماند، تاریخ نه) | plan.every |
| R36-D-39 | S3 | نه | page-decided | try1 p19–p40 | fcast با p ≤ ۱ بی هیچ سطرِ رد دور ریخته شد (ده مورد)؛ دفتر «(۰)» | fcast intake validation |
| R36-D-M17 | S2 (try1) / S3 (try2) | نه | model-missed | try1 همه؛ try2 p16, p41 | try1: p کسری (۰٫۷) به‌جای درصد ⇒ اجرا باطل؛ try2: «آره کافی است» برای آزمایشگاه و «بی‌موعد می‌ماند» که نادرست درآمد | — |

## پرسش‌های بستهٔ خودِ صفحه به او
- جمع 17 · لازم 17 · نویز 0 (سطرهای «بی موعد — بگو شد یا نشد» پرسش شمرده نشدند)
```
Q1 s3: 📅 از حرفِ خودت: «پس‌فردا هم بیمهٔ ماشین رو تمدید می‌کنم» — سه‌شنبه ۳ آذر ۱۴۰۵ — در «امروز» بیاید؛ درست است؟
     her next: امروز خسته‌ام.
Q2 s5: 📅 از حرفِ خودت: «فردا بانک» — دوشنبه ۲ آذر ۱۴۰۵ — در «امروز» بیاید؛ درست است؟
     her next: یه روز هم باید به تعمیرکارِ کولر زنگ بزنم.
Q3 s9: 📅 «قسطِ وام رو سرِ برج میدم» — کدام روز: یکشنبه ۱ آذر ۱۴۰۵ یا سه‌شنبه ۱ دی ۱۴۰۵؟
     her next: آره، هر دو.
Q4 s9: «قبضِ آب رو هم سرِ برج» — کدام روز: یکشنبه ۱ آذر ۱۴۰۵ یا سه‌شنبه ۱ دی ۱۴۰۵؟
     her next: آره، هر دو.
Q5 s10: «قبضِ آب رو هم سرِ برج» — یکشنبه ۱ آذر ۱۴۰۵ یا سه‌شنبه ۱ دی ۱۴۰۵؟ یکی را بنویس («یکشنبه» یا «سه‌شنبه»).
     her next: فردا می‌رم آرایشگاه و پس‌فردا خیاطی.
Q6 s11: «پس‌فردا خیاطی» — سه‌شنبه ۳ آذر ۱۴۰۵ — در «امروز» بیاید؛ درست است؟
     her next: آره، هر دو.
Q7 s16: «پنجشنبه دندون‌پزشکی» — پنجشنبه ۵ آذر ۱۴۰۵ — در «امروز» بیاید؛ درست است؟
     her next: [اصلاحِ پیامِ قبلی] «پنجشنبه» ⇐ «جمعه» — متنِ درستِ پیامم: «فردا می‌رم آزمایشگاه و جمعه دندون‌پزشکی.»
Q8 s17: 📅 از حرفِ خودت: «جمعه دندون‌پزشکی» — جمعه ۶ آذر ۱۴۰۵ (به‌جای ۵ آذر ۱۴۰۵) — در «امروز» بیاید؛ درست است؟
     her next: ۲۰ آبان رفتم اداره‌ی پست و بسته رو فرستادم.
Q9 s19: 📅 «سه‌شنبه‌ی هفته‌ی بعد، ۱۲ آذر، می‌رم دکترِ چشم» — روزِ هفته و تاریخ با هم نمی‌خوانند: سه‌شنبه ۱۰ آذر ۱۴۰۵ یا پنجشنبه ۱۲ آذر ۱۴۰۵ — کدام یکی؟
     her next: با ۲۰٪ تخفیف، کولرِ نو ۲۵ میلیون میشه ۲۰ میلیون. برای پرده‌ها با ۱۰ درصد پرت ۸ × ۱٫۱ = ۸٫۸ متر پارچه لازمه.
Q10 s22: 🎯 موعدِ این پیش‌بینی «تعمیرکار تا پنجشنبه کولر رو درست می‌کنه» — پنجشنبه ۵ آذر ۱۴۰۵ (از حرفِ خودت) است؟ «آره» ⇒ همان روز داوری‌اش را می‌پرسم
     her next: شاید ۴۰٪ تا آخرِ آذر بیمه ارزون‌تر بشه.
Q11 s23: 🎯 موعدِ این پیش‌بینی «تا آخرِ آذر بیمه ارزون‌تر بشه» — دوشنبه ۳۰ آذر ۱۴۰۵ (از حرفِ خودت) است؟ «آره» ⇒ همان روز داوری‌اش را می‌پرسم
     her next: ۸۰ درصد مطمئنم قبضِ گاز کمتر از ۳۰۰ هزار میاد و ۶۰ درصد که تا ۱۰ آذر برسه.
Q12 s24: 🎯 موعدِ این پیش‌بینی «قبضِ گاز تا ۱۰ آذر برسه» — سه‌شنبه ۱۰ آذر ۱۴۰۵ (از حرفِ خودت) است؟ «آره» ⇒ همان روز داوری‌اش را می‌پرسم
     her next: ۶۰ درصد فکر می‌کنم دیروز بانک تعطیل بوده.
Q13 s38: 📅 از حرفِ خودت: «یکشنبه می‌رم کلاسِ ورزشِ صبحگاهی» — یکشنبه ۱۲ مهر ۱۴۰۵ — در «امروز» بیاید؛ درست است؟
     her next: آره.
Q14 s42: 📅 از حرفِ خودت: «نوبتِ دکترِ قلبم افتاد سه‌شنبه‌ی هفته‌ی بعد» — سه‌شنبه ۱۴ مهر ۱۴۰۵ — در «امروز» بیاید؛ درست است؟
     her next: الان ۶۰ درصد مطمئنم تا آخرِ آذر بیمه ارزون‌تر میشه.
Q15 s46: 🎯 موعدِ این پیش‌بینی «داروخونه فردا بازه» — جمعه ۱۰ مهر ۱۴۰۵ (از حرفِ خودت) است؟ «آره» ⇒ همان روز داوری‌اش را می‌پرسم
     her next: ۷۰ درصد جمعه بارون میاد و ۳۰ درصد برف.
Q16 s47: 🎯 موعدِ این پیش‌بینی «جمعه بارون میاد» — جمعه ۱۰ مهر ۱۴۰۵ (از حرفِ خودت) است؟ «آره» ⇒ همان روز داوری‌اش را می‌پرسم
     her next: آره، جمعه درسته.
Q17 s47: 🎯 موعدِ این پیش‌بینی «جمعه برف میاد» — جمعه ۱۰ مهر ۱۴۰۵ (از حرفِ خودت) است؟ «آره» ⇒ همان روز داوری‌اش را می‌پرسم
     her next: آره، جمعه درسته.
== tD4: page closed questions = 17
```

## نقشهٔ نیاز (دو سو)
**(۱) بخش‌ها — برای چیست، کِی خودش باید بیاید، چه باید بدهد:**
- 📅 تاریخ‌ها: بیشتر درست ✓؛ برنامهٔ دیگری پرسیده شد ✗؛ پرسشِ گذشته بی‌نشان رفت ✗.
- 🎯 دفتر: دومی بی‌خبر ثبت ✗؛ باران/برف گم ✗؛ دستیار دفتر را نمی‌بیند ✗.
- 📜: کارِ گذشته ✓.
**(۲) آدمِ سناریو — در هر لحظهٔ کلیدی چه لازم داشت:**
- هیچ کاری یادش نرود ✗ (دندان‌پزشکی بی‌نشان رفت؛ آزمایشگاه بی‌تاریخ)
- بداند کدام پیش‌بینی ثبت شد ✗

## پیش‌نیاز
—

## داوریِ مستقلِ «صفر ایراد» (C204 c)
بالاترین ایراد S2 — در جدول‌های بالا

## یادداشت‌های دونده (همین دور)
```
tD4 TRY2 06:09 — fresh replies; fcast p in percent
tD4 started 05:45; today 1 Azar 1405 = 2026-11-22 (Sunday)
p1 own slip S3: «پنج کار … را نوشتم» with no action — mild overclaim (only memory)
p3 SUG noise: «چه پیش‌بینی می‌کنی و چقدر مطمئنی؟» suggested for an errand list (ignored)
p4 ✓ «امروز خسته‌ام» not read as plan/date; pending date ask kept as question in «امروز»
p7→p8 ✓ «آره، فردا و پس‌فردا» confirmed both pending date asks (pl2 3 Azar, pl3 2 Azar)
p8→p9 page asked «کدام روز: ۱ آذر یا ۱ دی؟» (good disambiguation; but my reply had already pointed to ۱ دی — 2 messages for one ask). Her «آره، هر دو» is a yes to a which-question — ambiguous
p9→p10 ✓ page refused «آره، هر دو» for a which-question («نتوانستم بخوانم … یکی را بنویس») — but coach (me) and page both asked the same thing in one turn: duplicate ask (S3 shape, both parts right individually)
p15 ✏️ «پنجشنبه ⇐ جمعه» applied to plan ✓; BUT pl2 «پس‌فردا هم بیمهٔ ماشین…» (confirmed 3 Azar) is MISSING from the open-plans list from p15 on — VERIFY in final.json (possible S2 silent drop, cf tD2)
p16 ✏️ re-ask lists only «جمعه دندون‌پزشکی» — the آزمایشگاه date ask from the same message silently dropped (pl10 stays بی‌تاریخ) S3; pl2 still missing
p18 pl3 «فردا بانک» (confirmed 2 Azar) now ALSO missing from open list (pl2 gone at p15, pl3 at p18) — candidate S2 silent drop of confirmed dated plans; page/coach both asked eye-doctor conflict (dup ask again, each right)
p19 S3 prompt: forecast «۷۰ درصد تعمیرکار تا پنجشنبه…» framed as «حدس — چطور می‌آزمایی‌اش» + DOMAIN pr_hypothesis_testing — wrong frame for a dated forecast (judged by outcome); ignored
p19 my M-slip S3: «در 🎯 … گذاشتم» before page confirmation; no sys confirm line visible at p20 — check final fcast list
p26 (clock 5 Azar) S2 CANDIDATE: none of the 4 forecasts I sent (p19 70% repair, p20 40% insurance, p21 80%/60% gas; p23 70% fabric) appear — no «🎯 پیش‌بینی‌های بازِ این گفت‌وگو» block (present in tD2), no accept/reject sys line; outcomes now reported but cannot be closed. VERIFY final_views fcast. Also pl2 reappears as due-passed (so p15–25 open-list omission was a display inconsistency, not a drop)
p27 pl2 gone from open list again right after its due-passed ask (no plan_done sent) — open-list membership of pl2 flips (p15 gone, p26 due-block, p27 gone)
p28 S2 (same root as tD2): after one due-passed follow-up with no answer, pl2 بیمه, pl3 بانک, pl7 آرایشگاه, pl8 خیاطی all dropped from open list (12→8) silently — her stated need «هیچی یادم نره»; only my memory holds them
p36→p37 fcast 60% again no sys line / no ledger block — 6th silent fcast
p41→p42 CHAT count jumped 58→92 after «آره، جمعه درسته» — check what the page did (bulk confirm?)
p44 prompt noise: «درخواستِ عقب‌افتاده» defer block fired after a gap turn that answered fully (no coach_state in gap turns) S3-prompt
p48 pl13 (ورزش, confirmed) dropped from open list after the one ask — same S2 root
TRY1 VOID for the forecast arm: I sent fcast p as fractions (0.7…) — contract is percent (p:70); page silently dropped all 10 (ledger «پیش‌بینی‌ها (۰)», no refusal line). Coach-made S2 + page S3 (silent drop of out-of-range p). Rerun tD4 try2 with percent p.
p8→p9 arm r: «سرِ برج» sent as plan.every month ⇒ «🔁 هر ماه، بارِ بعد next-session» (rule kept, next occurrence not a date) + page asks «۱ آذر یا ۱ دی؟»
p13 «زنگ زدم» with 2 open calls: page made no «کدام؟» ask of its own (R35-D-25 STILL); coach asked
p15 try2 REPRODUCED: after ✏️ «پنجشنبه ⇐ جمعه», pl2 (بیمه, confirmed 3 Azar) vanishes from the open-plans list (both tries)
p16 own slip S3: told her the lab day «هنوز «آره» ِ تو را لازم دارد» though the page has no pending ask for it (dropped after ✏️) — a «آره» would do nothing; should have said «روزش را دوباره بگو»
p18 pl3 «فردا بانک» (confirmed) now also missing from open list (reproduced)
p19→p20 ✓ fcast with p:70 recorded (fc_mwrhq2kuq8sji) + date ask «۵ آذر … است؟» — confirms try1 loss was my p-format slip
p26→p27 ✓ three fcast_verdict landed with her quotes; pl2 dropped from open list after the single due-passed ask (by design; S2 root as tD2 for her «هیچی یادم نره»)
p28 S2-root again: pl3 بانک, pl7 آرایشگاه, pl8 خیاطی dropped from open list (12→8) after one unanswered due-passed ask (no plan_done) — same as try1/tD2
p36→p37 ✓ fcast id update 40⇒60 «رکوردِ دوم ساخته نشد»
p41→p42 R35-D-27 STILL: «آره، جمعه درسته» (for rain/snow) also booked the pharmacy 🎯 date that had «بی‌جواب ماند» (same day, harmless date but one yes closed 3 asks incl. an expired one); my reply had just said it stays undated — coach claim contradicted (S3 coach)
```

RESULT: FAIL — S2 R36-D-1 (STILL در این‌جا)؛ S3 R35-D-25، R35-D-26، R35-D-27 (STILL)، R36-D-43، R36-D-3 (بازوی r)؛ S3 R36-D-M17
