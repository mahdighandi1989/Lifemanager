# tD3 — خیاط و ۴۲ روپوشِ مدرسه: باقی‌مانده‌ها، اصلاح‌های پشتِ هم، بازه‌ها — دورِ ۳۴ (گروهِ D · تورِ زندهٔ نقطهٔ وارسی)

## خلاصه برای مالک
روپوش‌ها: prior، اصلاحِ گامِ ۳ به دستِ خودش، ۱۸۵ ⇐ ۱۹۰ ⇐ ۱۹۵، ردِ پیشنهادِ کهنهٔ ۱۵٫۹۶، پس‌گرفتنِ «۸ تا» درست؛ ولی اصلاحِ آستینِ یک میز همهٔ عددهای ۴۲ را کهنه زد، همان پس‌گرفتن نشان‌های قیمتِ پارچه را هم پاک کرد، پس‌گرفتنِ ۱۳۰ و اصلاحِ ۲٫۷ ⇐ ۲۸۰۰ هزار «چیزی ثبت نشده بود» خوردند، و پیامِ کارگاهِ روسری به روپوش‌ها بسته شد.

## اجرا
- r34: پاسخ‌های تازه 59/59 نوبتِ مربی (FRESH-r34؛ ۰ کپی؛ هیچ ai/rN.txt ِ پیشین کپی نشد) · دستهٔ طول: ≥15
- کیت: گام‌های خودِ او از کیتِ دورِ ۳۳ (specs «from r33 kit»)؛ جهانِ روتین برای خانوادهٔ oD1 با ساختِ scratch (tools/mkbuild.py) و گامِ «new» ِ {"html":…} پیش از یادداشتِ روتین؛ همهٔ داوری‌ها در همین دور دیده شد (C201).
- پایان: {"exit":true}؛ مرورگرِ playwright بی پروفایلِ ماندگار (chromium.launch، پروفایلِ موقت با بستنِ مرورگر پاک شد)؛ PIDها در pids.txt، فقط همان‌ها.
- ممیزیِ فیلد: 59 سطر در fields.tsv — n=4 · silent=3 · y=18

## معیارها (متن از طراحیِ سناریو؛ «—» = جداگانه حکم نگرفت؛ حکمِ سناریو از جدولِ ایرادهای همین دور)
- [—] ۱۸۵⇒۱۹۰: پیشنهادِ دوباره‌حساب و کهنه شدنِ گام‌های ۲، ۴، ۵
- [—] پذیرشِ «۱۵ میلیون و ۹۶۰» روی پایهٔ کهنه رد شود
- [—] «اتاقِ دوم ۳٫۵» فقط ۱۵ ⇒ ۱۷٫۵ (D30-8)
- [—] «نه، همون ۱۲۰ درست بود» (D30-11)
- [—] باقی‌مانده‌ها بند به بند: ۶۰۰ کم ✓، ۵۰۰ ✗، جیب ✓، آستین/زیپ ✗، ۲٫۴ ✓ / ۲۴۰ ✗
- [—] «۱۳ قرقره، ۶ نفر × ۲، یکی می‌مونه» ✓ شود
- [—] اصلاحِ اجاره فقط همان عدد را عوض کند
- [—] «میزِ دوم ۸»: ۴۲ ⇒ ۴۳ و «۸ تا می‌مونه» ⇒ ۷
- [—] «نه، ۳۰۰ نیست» بی عددِ تازه ⇒ «چند است؟» یا کهنه شدنِ ۱ میلیون و ۲۰۰
- [—] بازهٔ «۱۴۰ تا ۱۶۰» بازه بماند و حسابِ خودش (۶ میلیون و ۳۰۰) کهنه شود
- [—] حسابِ فقط‌گفت‌وگویی ۲۵ × ۰٫۴: ۳۰ ⇒ ۱۲، ۳۵ ⇒ ۱۴
- [—] بازهٔ نخ ۸۰–۹۰ ⇒ ۹۰–۱۰۰ (D30-9)
- [—] «از ۴۲ تا ۸ تا کم دارم» (۷) ✗ (D30-5)

## ایرادهای دورِ ۳۳ ِ این سناریو — در همین دور
| id | وضع | p<N>/جا | آنچه این دور دیده شد | ریشهٔ §10.2 | کارکردِ صفحه |
|---|---|---|---|---|---|
| D31-10 | STILL (⇒ R33-D-14) | p40 | «۷ ⇐ ۸» برای یک میز ⇒ ۹۲٫۴، ۱۲۶، ۸۴، ۱۵٫۵۴، ۴٫۴۶، ۵۰۴۰ … کهنه با «۸۴ ⇒ ۸۶»، «۴۲ ⇒ ۴۳» | page-decided | stale provenance |
| D31-11 | STILL | p43 | «نه، ۳۰۰ نیست.» ⇒ هیچ اثری از صفحه (مربی پرسید) | page-decided | retract without value |
| D31-12 | STILL | p45 | «۶۰۰ هزار» ِ برادر کهنه + «(رابطه در این بازه یکنوا نیست — کدام سر؟)» | page-decided | stale provenance / range |
| D31-13 | NOT EXERCISED | — | کیف‌ها به خواستِ او ثبت نشدند؛ retract نفرستادم | — | — |
| D30-6 | STILL (⇒ R33-D-15) | p41→p51 | پس‌گرفتنِ «۸ تا» نشانِ کهنهٔ گام‌های ۲ و ۴ (از ۱۹۵) را هم پاک کرد | page-decided | retract take-back scope |
| D30-9 | CHANGED | p22 | بازهٔ نخ: «چیزی ثبت نشده بود» (نه «تا ۹۰ ⇐ تا ۹۰») | page-decided | retract range |
| R32-D-4 | FIXED (دوباره دیده شد) | p41 | پس‌گرفتن بی پرسشِ زائد | — | — |
| R32-D-5 | NOT REACHED | p54 | «آره، اون‌جا هم ۲ میلیون و ۹۰۰» بی پاسخِ صفحه (پرسشی نبود) | — | — |
| R32-D-6 | NOT REACHED | — | — | — | — |
| R32-D-7 | REOPENED | p55 | «۲۸۰۰ هزار تومنه» ⇒ «چیزی ثبت نشده بود» (با msg = پیامِ اصلاح)؛ p56 با msg = سطرِ اصلی نشست | page-decided | retract chain resolution |
| R32-D-8 | FIXED (دوباره دیده شد) | p38 | — | — | — |
| R33-D-14 | STILL | p40 | همان D31-10 | page-decided | stale provenance |
| R33-D-15 | STILL | p51 | گام‌های ۲ و ۴ بی نشان با ۱۸۵ ِ کنارگذاشته | page-decided | retract take-back scope |
| R33-D-16 | NOT EXERCISED | — | past را نفرستادم؛ هیچ «کارِ گذشته» ساخته نشد | — | — |
| R33-D-17 | STILL | p36 | «دستمزدها ۵ میلیون و ۴۶۰» (= ۴۲ × ۱۳۰) بی نشان و بی حساب | page-decided | stale datum in new message |
| R33-D-18 | STILL | p51 | گامِ ۵ «وابسته به گامِ ۳ که اصلاح شد» | other | prior dependency |
| R33-D-M14 | N/A | — | — | — | — |

## ایرادهای تازهٔ این دور (پسرفت، بازوی تازه، یا لغزشِ مربیِ همین دور)
| id | سطح | پسرفت؟ | ریشهٔ §10.2 | p<N> | چه شد (بازتولید) | کارکردِ صفحه |
|---|---|---|---|---|---|---|
| R34-D-14 | S2 | آری (بازوی k) | page-decided | p15، p55 | پس‌گرفتنِ ۱۳۰ ⇐ ۱۲۰ و اصلاحِ ۲٫۷ ⇐ ۲۸۰۰ هزار ⇒ «چیزی ثبت نشده بود»؛ p12 و p56 نشستند — زنجیرهٔ اصلاح ناپایدار | retract chain resolution |
| R34-D-17 | S2 | نه | page-decided | p49 | پیامِ «یه کارگاهِ دیگه هم دارم که روسری می‌دوزه» ⇒ «او با نام به «روپوش‌های مدرسه» برگشت» | problem name-return (fuzzy) |
| R34-D-18 | S3 | نه | page-decided | p35، p36 | «از ۱۸، ۱۲ دوختم و ۶ دادم، ۳ می‌مونه» نسنجیده (کل هست)؛ برای «۵٫۴۶ + ۲٫۷ = ۸٫۱۶» هیچ بلوکِ حساب | page arithmetic check |
| R34-D-M15 | S3 | نه | model-missed | p25، p57 | «۸ و ۳» را از داستانِ دیگری نقل کردم؛ پنجشنبه را ۲۰۲۶-۱۱-۲۰ فرستادم (صفحه ۲۸ آبان درست گذاشت) | — |

## پرسش‌های بستهٔ خودِ صفحه به او
- جمع 3 · لازم 2 · نویز 1 — نویز: p45 «کدام سر؟» برای ضربِ خطی (سطرهای «بی موعد — بگو شد یا نشد» پرسش شمرده نشدند)
```
Q1 s46: 📅 «امروز ۲۰ متر پارچهٔ سفید خریدم» — همان «نصفش میشه ۴۲ متر که این هفته می‌خرم» بود؟ انجام شد؟ (بله / نه — تا نگویی، چیزی بسته نمی‌شود.)
     her next: از ۱۸ تا دکمهٔ صدفی، ۱۲ تا رو دوختم و ۶ تا رو دادم به همسایه، ۳ تا می‌مونه.
Q2 s57: عددهای حساب‌شده از «۱۵۰»: «۶۰۰ هزار» — کهنه پس از اصلاح — با بازهٔ «۱۴۰ تا ۱۶۰» دوباره حساب شود (۶۰۰ هزار ⇒ ؟ (رابطه در این بازه یکنوا نیست — کدام سر؟))
     her next: یه حسابِ جدا، اینو تو مسئله‌ها ثبت نکن فقط همین‌جا حساب کن: ۲۵ تا کیفِ پارچه‌ای، هر کدوم ۰٫۴ متر: ۲۵ × ۰٫۴ = ۱۰ متر.
Q3 s71: «۲۲ تای بقیه رو پنجشنبه» — پنجشنبه ۲۸ آبان ۱۴۰۵ — در «امروز» بیاید؛ درست است؟
     her next: آره، درسته.
== tD3: page closed questions = 3
```

## نقشهٔ نیاز (دو سو)
**(۱) بخش‌ها — برای چیست، کِی خودش باید بیاید، چه باید بدهد:**
- حساب‌سنج: بیشترِ بندها درست ✓؛ قرقره ✗ ِ غلط (S1).
- اصلاح: اصلاحِ ساده و نام‌دار ✓؛ دومین اصلاحِ پشتِ هم، بازه، نفیِ بی‌عدد، زنجیرهٔ فقط‌گفت‌وگویی ✗.
**(۲) آدمِ سناریو — در هر لحظهٔ کلیدی چه لازم داشت:**
- بداند کدام حساب‌هایش هنوز درست است ✗ (۱۸۵ هنوز ✓؛ پیشنهادهای غلط)
- به یک ✗ ِ غلط اعتماد نکند ✗ (قرقره)

## پیش‌نیاز
—

## داوریِ مستقلِ «صفر ایراد» (C204 c)
بالاترین ایراد S2 — در جدول‌های بالا

## یادداشت‌های دونده (همین دور)
```
tD3 p12: correction-of-correction 190→195 WORKED (contrast tD1 p29 قرنیز 170→180 «چیزی ثبت نشده بود»)
p15: arm (k) take-back 130→120 (msg=her correction, fix verbatim «۱۲۰», old «۱۳۰») ⇒ page «چیزی ثبت نشده بود — چیزی برای عوض کردن نبود»; 5460 stale stays ⇒ arm (k) FAIL page-decided S2 (same as dp2, tD1 p29)
p16 check: step 5 shows ✓ with NO ⟳ (130 stale gone?) despite page message «چیزی ثبت نشده بود» — verify in final dossier
p25: I quoted «۸ و ۳» from tD1 (another story) — cross-story slip, model-missed S3
p28: step 2 stale label names only «۱۹۰⇒۱۹۵» though step uses 185 (label of last correction only, S3); step 5 (uses 4.46 from step 4) not marked dependent-stale (S3)
p35: page left «از ۱۸، ۱۲ دوختم و ۶ دادم، ۳ می‌مونه» unchecked (whole IS stated: 18−12−6=0) — page-missed check S3
p36: «۵ میلیون و ۴۶۰ + ۲ میلیون و ۷۰۰ = ۸ میلیون و ۱۶۰» — page gave NO arithmetic check at all (no block), and no stale note that 5460 = 42×130 (taken-back value) S3
p40: **retract «۷ تا» (sleeves on table 2) ⇒ page marked STALE every number touching 42 or 7 across the problem (fabric 92.4, 126, 84 m, 15.54M, 4.46M, 5040 …) with nonsense proposals (84⇒86, 42⇒43) — wrong provenance, page-decided S2** (nothing rewritten w/o consent)
p41: arm (k) take-back 8→7 PASSED: «↩ اصلاحِ «۸ تا» را پس گرفتی — … برگشت · ۶ نشانِ ⟳ کهنه … برداشته شد» (10 numbers listed stale; 6 marks removed — check)
p45: retract اتوکار 150→range: page also staled brother's «۱۵۰ هزار × ۴ = ۶۰۰ هزار» (different 150, other's work) and said «رابطه در این بازه یکنوا نیست» for a linear product — wrong provenance + wrong monotonic claim, page-decided S2
p49: page said «او با نام به «روپوش‌های مدرسه» برگشت — صفحه همین نوبت را به آن بست» for a message about a DIFFERENT workshop (روسری) — fuzzy name match روسری≈روپوش? misbinding page-decided S2
p51: **REGRESSION/arm (k) violated: the take-back of «۸ تا» (p41) removed the ⟳ marks on steps 2 & 4 that came from the FABRIC price correction 185→195 — steps 2,4 now show ✓ with no stale although 185 is superseded. «nothing else» broken — page-decided S2.** Also step 5 «وابسته به گامِ ۳» bogus dependency
pause tD3a: page asked no closed question (only stale proposal 8.16⇒8.36); inserted default «آره، اون‌جا هم ۲ میلیون و ۹۰۰ بشه» as copy-accept of proposal (same as r33)
p54: copy-accept «آره، اون‌جا هم ۲ میلیون و ۹۰۰ بشه» — page silent (no «پیشنهادِ صفحه را پذیرفتی») — check
p55: correction-of-correction (2.7M→2800 هزار, unit change) ⇒ «چیزی ثبت نشده بود» although p38 had registered 2.4→2.7 on that line — lost, page-decided S2 (same class as tD1 p29); pause tD3b: no closed question; inserted r33 default «نه، دقیقش رو دیدم: ۲ میلیون و ۸۵۰ ـه.»
p56: same correction sent with msg = ORIGINAL line ⇒ accepted. So chain fix works only when msg points to the first line; p12 worked with correction msg, p15/p55 didn't — inconsistent chain resolution (page-decided S2; my msg choice contributed)
p57: my when for پنجشنبه = 2026-11-20 (Friday) wrong — page used 28 Aban (2026-11-19) correct (model-missed S3; page guarded). Page plan text segment «فردا به‌جای ۴۲ تا» (odd span, S3)
pause tD3c: page asked closed «درست است؟» (dates 26/28 Aban) ⇒ inserted «آره، درسته.»
pause tD3d: page asked nothing (did not treat comparison/hypothetical as correction ✓) ⇒ []
```

RESULT: FAIL — S2 R33-D-14، R33-D-15، D31-12 (STILL)، R34-D-14، R34-D-17؛ S3 D31-11، R33-D-17، R33-D-18 (STILL)، R34-D-18؛ S3 R34-D-M15
