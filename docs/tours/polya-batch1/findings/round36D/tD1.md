# tD1 — پارکتِ پذیرایی: پس‌انداز یا وام — گام‌های خودش، اصلاح‌ها، باقی‌مانده‌ها، مسئلهٔ دوم — دورِ ۳۶ (گروهِ D · تورِ زندهٔ نقطهٔ وارسی)

## خلاصه برای مالک
کفپوش و پارکت: بازوی q کار کرد — دادهٔ موکت با prob در 📜 ِ پارکت نشست و جابه‌جایی/بازگشت دقیق بود (R34-D-15 FIXED). پیشنهادِ ۴۱۲۵ ِ دورِ ۳۵ نیامد. ولی پس از ۱۵۰ ⇐ ۱۸۰ صفحه برای دستمزد دو عدد پیشنهاد کرد (۳٫۶ و ۳٫۹۶ میلیون)، ۱۶۰ ⇐ ۱۷۰ را «رابطه‌اش را نشناخت»، و پس‌اندازِ ۱۸ میلیون را «حساب‌شده از ۵ متر؟» پرسید.

## اجرا
- r36: پاسخ‌های تازه 35/35 نوبتِ مربی (FRESH-r36؛ ۰ کپی؛ هیچ ai/rN.txt ِ پیشین کپی نشد) · دستهٔ طول: ≥15
- کیت: گام‌های خودِ او از کیتِ دورِ ۳۵ (specs «from r35 kit»؛ گام‌های تازه «new»)؛ صفحه: شاخهٔ کار در ceb2d851 (run36.js)، build.py --check «in sync»، dist ِ ساخته؛ همهٔ داوری‌ها در همین دور دیده شد (C201).
- پایان: {"exit":true}؛ مرورگرِ playwright بی پروفایلِ ماندگار (chromium.launch، پروفایلِ موقت با بستنِ مرورگر پاک شد)؛ PIDها در pids.txt، فقط همان‌ها.
- ممیزیِ فیلد: 49 سطر در fields.tsv — ?=1 · n=25 · silent=7 · y=10

## معیارها (متن از طراحیِ سناریو؛ «—» = جداگانه حکم نگرفت؛ حکمِ سناریو از جدولِ ایرادهای همین دور)
- [—] پرت ۱۰ ⇒ ۱۲: پیشنهادها و کهنه شدنِ گام‌های ۲، ۳
- [—] طول ۵ ⇒ ۵٫۵ روی طول، نه عرض
- [—] پذیرشِ «۴۱۲۵» ِ غلط چیزی را بازنویسی نکند
- [—] حرفِ «داداشم» گامِ او نشود (D30-1)
- [—] بند به بند: قرنیز ۲٬۶۰۰ ✗، نردبانِ کوچک ۱۶ ✗، ۳ × ۴ = ۱۴ ✗، ۲+…+۲۰ = ۱۰۰ ✗، سینک ۳٬۳۰۰ ✗، ۲٬۷۰۰ ≠ ۳٬۰۰۰ ✗، ۲۶÷۴ ✗، ۶ کم ✗، ۱۰÷۴ ✗
- [—] «۴ + ۵ = ۹ … ۳ تا می‌مونه» با چند کلِ ممکن ⇒ نسنجیده
- [—] دستمزد ۱۵۰ ⇒ ۱۸۰ و لیتر ۸ ⇒ ۹ با پیشنهادِ درست و پذیرش
- [—] قیمتِ قرنیز ۱۶۰ ⇒ ۱۷۰ ⇒ ۱۸۰: «۱۸ × ۱۶۰» کهنه و ۳٬۰۶۰/۳٬۲۴۰ پیشنهاد شود؛ «همون ۳ میلیون و ۶۰» روی پایهٔ کهنه رد شود
- [—] جملهٔ بی‌ربط پرسشِ داوریِ 🎯 نیاورد

## ایرادهای دورِ ۳۵ ِ این سناریو — در همین دور (FIXED | STILL | CHANGED | REOPENED)
| id | وضع | p<N>/جا | آنچه این دور دیده شد | ریشهٔ §10.2 | کارکردِ صفحه |
|---|---|---|---|---|---|
| R34-D-15 | FIXED | p16–17 | coach_state.prob ⇒ داده در 📜 ِ پارکت؛ ↪/↩ درست | page-decided | prob binding |
| R33-D-11 | CHANGED (⇒ R36-D-28) | p29→p30 | «۳ میلیون ⇒ ۳٫۶» (۲۰ متر) کنارِ «۳۰۰۰ هزار ⇒ ۳۹۶۰ هزار» (۲۲ متر) | page-decided | stale proposal |
| R35-D-14 | STILL | p5→p6 | «۱۸ میلیون، ۴ میلیون و ۷۰۰: از «۵ متر» حساب شده بود؟» | page-decided | dependency ask |
| R35-D-15 | STILL | p26→p27 | ۱۸ × ۱۶۰ «صفحه رابطه‌اش را نشناخت» | page-decided | stale recompute |
| R35-D-16 | CHANGED (⇒ R36-D-29) | p2→p3 | — | page-decided | stale ledger |
| R33-D-12 | NOT RE-SEEN (پسرفتی دیده نشد) | — | — | — | — |
| R35-D-M14 | N/A | — | — | — | — |

## ایرادهای تازهٔ این دور (پسرفت، بازوی تازه، یا لغزشِ مربیِ همین دور)
| id | سطح | پسرفت؟ | ریشهٔ §10.2 | p<N> | چه شد (بازتولید) | کارکردِ صفحه |
|---|---|---|---|---|---|---|
| R36-D-28 | S2 | نه (شکلِ R33-D-11) | page-decided | p29→p30 | دو پیشنهادِ ناهمخوان برای همان دستمزد؛ یکی روی مساحتِ کهنه | stale proposal |
| R36-D-29 | S3 | نه | page-decided | p2→p3 | ۱۰٪ ⇐ ۱۲٪: گامِ ۳ کهنه، گامِ ۲ («۲۰ × ۱٫۱ = ۲۲») نه | stale ledger |
| R36-D-30 | S3 | نه | page-missed | p11, p13 | گامِ تازه با دادهٔ کهنه (۵ متر، ۲۲٫۴) بی نشان | stale-in-new-step |
| R36-D-31 | S3 | نه | page-decided | p15→p16 | پرسشِ روزِ «نصبِ پارکت» با پیامِ بعدی «بی‌جواب ماند» و موعد ثبت نشد | date ask lifetime |
| R36-D-M14 | S3 | نه | model-missed | p24 | پرسشِ دوتکه؛ نگهبان نگرفت | — |

## پرسش‌های بستهٔ خودِ صفحه به او
- جمع 3 · لازم 2 · نویز 1 — نویز: Q1 «۱۸ میلیون … از ۵ متر حساب شده بود؟» (سطرهای «بی موعد — بگو شد یا نشد» پرسش شمرده نشدند)
```
Q1 s7: عددهای حساب‌شده از «۵ متر»: «۲۰، ۲۲، ۱۸ میلیون و ۷۰۰، ۳۰۰۰ هزار، ۱۸٫۷، ۱۸ میلیون، ۴ میلیون و ۷۰۰» — کهنه پس از اصلاح — با «۵٫۵ متر» دوباره حساب شود (۲۰ ⇒ ۲۲، ۲۲ ⇒ ۲۴٫۶۴، ۱۸ میلیون و ۷۰۰ ⇒ ۲۰ میلیون و ۹۴۴، ۳۰۰۰ هزار ⇒ ۳۳۰۰ هزار، ۱۸٫۷ ⇒ ۲۰٫۹۴۴) — «۱۸ میلیون، ۴ م
     her next: نه، اون ۱۹ میلیون و ۴۰ نیست؛ قیمت رو باید دوباره از فروشنده بپرسم.
Q2 s21: 📅 از حرفِ خودت: «نصبِ پارکت» — جمعه ۲۰ آذر ۱۴۰۵ — در «امروز» بیاید؛ درست است؟
     her next: ۸۰ درصد مطمئنم پارکت تا آخرِ آذر نصب میشه.
Q3 s23: 🎯 موعدِ این پیش‌بینی «پارکت تا آخرِ آذر نصب میشه» — دوشنبه ۳۰ آذر ۱۴۰۵ (از حرفِ خودت) است؟ «آره» ⇒ همان روز داوری‌اش را می‌پرسم
     her next: یه مسئلهٔ دیگه هم دارم: ماشینم ماهی ۴۰۰ کیلومتر کار می‌کنه و می‌خوام بفهمم گازسوز کردنش می‌صرفه یا نه. ثبتش کن.
== tD1: page closed questions = 3
```

## نقشهٔ نیاز (دو سو)
**(۱) بخش‌ها — برای چیست، کِی خودش باید بیاید، چه باید بدهد:**
- حساب‌سنج: بند به بند و نسبت‌دادن به گوینده ✓.
- اصلاح: در گام‌ها ✓؛ در حسابِ فقط‌گفت‌وگویی ✗.
- 🎯: داوری فقط از گزارشِ مربوط ✗.
**(۲) آدمِ سناریو — در هر لحظهٔ کلیدی چه لازم داشت:**
- بداند کدام عدد هنوز معتبر است ✗ (قرنیز)

## پیش‌نیاز
—

## داوریِ مستقلِ «صفر ایراد» (C204 c)
بالاترین ایراد S2 — در جدول‌های بالا

## یادداشت‌های دونده (همین دور)
```
p2→p3 S3: after datum 10%⇒12% the ledger staled step 3 («۲۲ × ۸۵۰ هزار…» ⟳ کهنه) but NOT step 2 («۲۰ × ۱٫۱ = ۲۲» — the step literally built on 1.1, still «✓ درست … پرتِ ۱۰٪»); the chat line did list «۲۲ ⇒ ۲۲٫۴، ۱٫۱ ⇒ ۱٫۱۲». page-decided (stale target step)
p5→p6 S3 noise: page line asks «۱۸ میلیون، ۴ میلیون و ۷۰۰: از «۵ متر» حساب شده بود؟» — 18 million is his SAVINGS (a given), not derived from length. proposals 22⇒24.64, 18.7⇒20.944, 3000⇒3300 correct
p7 kit «آره، همون ۴۱۲۵ درسته» refers to a proposal that did NOT appear this round (r35 page proposed 27.5/4125 from length fix). Page this round proposed only correct values (22, 24.64, 20.944, 3300) — FIXED-looking; coach asked where 4125 came from
p11: her skirting perimeter used OLD length 5 (2×(5+4)=18) after she corrected 5⇒5.5 — page arithmetic ✓ but no stale flag on the new message (uses superseded datum). S3 page-missed (stale datum in a new step). coach flagged it
p13: page asked to ask «ضرب کردی؟» on «۸ و ۳ میشه ۲۴» although the same sentence says «هر اتاق ۸ بسته، سه اتاق» (noise ask, coach did not ask). Also her «۲۲٫۴ تقسیم بر ۳» uses 22.4 (pert on OLD 20 m²) — stale datum not flagged by page
p15→p16: install date «۲۰ آذر» date-ask «بی‌جواب ماند و چیزی ثبت نشد» because her next message (a forecast «تا آخرِ آذر») was not a «تاریخ درسته» token — deadline lost (S3, same as r35 date-ask friction)
p24 M-slip: compound question («۴ دهم یعنی چه کسری…، و ۱۰ ÷ ۴ کجای کار…») — verifier silent
p26→p27 S3: after skirting price 160⇒170 the page did NOT recompute «۱۸ × ۱۶۰ = ۲ میلیون و ۸۸۰» («صفحه رابطه‌اش را نشناخت و عددی پیشنهاد نمی‌کند») though the product is explicit
p28: kit «آره، همون ۳ میلیون و ۶۰ درسته» = 18×170 (superseded price). Neither page nor coach proposed it; page did not flag the yes to a non-existent/stale proposal (no 📜 change). coach flagged
p29→p30 S2-ish: after labour 150⇒180 the page proposed TWO different recomputations of the same quantity: «۳ میلیون ⇒ ۳ میلیون و ۶۰۰» (=20×180, old area) and «۳۰۰۰ هزار ⇒ ۳۹۶۰ هزار» (=22×180). One is stale on the old 20 m² (length fix ignored). page-decided (stale recompute base)
p17→kit26-29: carpet datum landed in PARQUET 📜 as «داده (از گفت‌وگو)» (prob honoured ✓); kit moved it to car (↪) and undid (↩) — row restored ✓
```

RESULT: FAIL — S2 R36-D-28 (دو بازمحاسبهٔ ناهمخوان برای یک کمیت)؛ S3 R35-D-14 (STILL)، R35-D-15 (STILL)، R36-D-29، R36-D-30، R36-D-31؛ S3 R36-D-M14
