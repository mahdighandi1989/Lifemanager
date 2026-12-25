# tD1 — پارکتِ پذیرایی: پس‌انداز یا وام — گام‌های خودش، اصلاح‌ها، باقی‌مانده‌ها، مسئلهٔ دوم — دورِ ۳۵ (گروهِ D · تورِ زندهٔ نقطهٔ وارسی)

## خلاصه برای مالک
موکت و پارکت و ماشین: هر دو بایستهٔ main ِ این سناریو FIXED شد — ۵ ⇐ ۵٫۵ با ۱۲٪ ِ جاری دقیق (۲۴٫۶۴، ۲۰٬۹۴۴) و زنجیرهٔ ۱۶۰ ⇐ ۱۷۰ ⇐ ۱۸۰ درست نشست؛ اصلاحِ ماشین ۸ ⇐ ۹ و پیش‌بینی با موعد هم درست. ولی دستمزدِ ۱۵۰ ⇐ ۱۸۰ هنوز یک پیشنهاد روی ۲۰ m² ِ کنارگذاشته داد، جملهٔ موکت در 📜 ِ مسئلهٔ ماشین ماند (بی فیلدِ prob)، و پس‌اندازِ ۱۸ میلیون «حساب‌شده از ۵ متر؟» پرسیده شد.

## اجرا
- r35: پاسخ‌های تازه 35/35 نوبتِ مربی (FRESH-r35؛ ۰ کپی؛ هیچ ai/rN.txt ِ پیشین کپی نشد) · دستهٔ طول: ≥15
- کیت: گام‌های خودِ او از کیتِ دورِ ۳۴ (specs «from r34 kit»؛ گام‌های تازه «new»)؛ صفحه: شاخهٔ کار در 682d62c7، build.py --check «in sync»، dist ِ ساخته؛ همهٔ داوری‌ها در همین دور دیده شد (C201).
- پایان: {"exit":true}؛ مرورگرِ playwright بی پروفایلِ ماندگار (chromium.launch، پروفایلِ موقت با بستنِ مرورگر پاک شد)؛ PIDها در pids.txt، فقط همان‌ها.
- ممیزیِ فیلد: 49 سطر در fields.tsv — n=32 · silent=7 · y=10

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

## ایرادهای دورِ ۳۴ ِ این سناریو — در همین دور (FIXED | STILL | CHANGED | REOPENED)
| id | وضع | p<N>/جا | آنچه این دور دیده شد | ریشهٔ §10.2 | کارکردِ صفحه |
|---|---|---|---|---|---|
| R34-D-13 | FIXED | p5→p6 | «۲۲ ⇒ ۲۴٫۶۴ (×۱٫۱۲)، ۱۸٬۷۰۰ ⇒ ۲۰٬۹۴۴» | — | stale proposal recompute |
| R34-D-14 | FIXED | p28 | «اصلاحِ پیشینِ ۱۷۰ جایش را به ۱۸۰ داد (همان داده، از ۱۶۰)» | — | retract chain resolution |
| R33-D-11 | STILL (S2) | p29→p30 | «۳ میلیون ⇒ ۳ میلیون و ۶۰۰» (۲۰ m² ِ کهنه) و «۳۰۰۰ ⇒ ۳۹۶۰» برای یک مقدار | page-decided | stale proposal |
| R33-D-12 | STILL | p11 | «۲ × (۵ + ۴) = ۱۸» ✓ بی نشانِ طولِ اصلاح‌شده | page-decided | arith check vs corrected datum |
| R34-D-15 | STILL (S2) | s28/s31 | دادهٔ موکت در 📜 ِ ماشین؛ قراردادِ مربی فیلدِ prob ندارد (dB3) | page-decided | two-problem datum binding |
| D31-24 | FIXED (دوباره دیده شد) | — | — | — | — |
| D31-25 | FIXED (دوباره دیده شد) | p27 | — | — | — |
| R32-D-14 | FIXED (⇒ R34-D-14) | p28 | — | — | — |
| D31-37 | CHANGED (⇒ R35-D-14) | p6 | پس‌انداز دیگر کهنه شمرده نمی‌شود ولی پرسیده می‌شود | page-decided | — |
| R34-D-M13 | N/A | — | — | — | — |

## ایرادهای تازهٔ این دور (پسرفت، بازوی تازه، یا لغزشِ مربیِ همین دور)
| id | سطح | پسرفت؟ | ریشهٔ §10.2 | p<N> | چه شد (بازتولید) | کارکردِ صفحه |
|---|---|---|---|---|---|---|
| R35-D-14 | S3 | نه | page-decided | p6 | «۱۸ میلیون، ۴ میلیون و ۷۰۰: از «۵ متر» حساب شده بود؟» — ۱۸ میلیون پس‌اندازِ اوست | stale closed question |
| R35-D-15 | S3 | نه | page-decided | p27 | ۱۶۰ ⇐ ۱۷۰ کهنه شد ولی «صفحه رابطه‌اش را نشناخت» برای ضربِ سادهٔ ۱۸ × ۱۷۰ | stale proposal missing |
| R35-D-16 | S3 | نه | display | p19 | نشانِ کهنهٔ گامِ ۲ فقط اصلاحِ طول را می‌گوید، نه ۱۰ ⇐ ۱۲٪ | ledger stale reasons |
| R35-D-M14 | S3 | نه | model-missed | p1، p6، p33 | پرسشِ دوتکه؛ prior n3 با جملهٔ ردِ او (بازنویسیِ ناخواسته)؛ اصلاحش فقط حکم را عوض کرد | — |

## پرسش‌های بستهٔ خودِ صفحه به او
- جمع 2 · لازم 1 · نویز 1 — نویز: Q1 «۱۸ میلیون … حساب شده بود؟» (سطرهای «بی موعد — بگو شد یا نشد» پرسش شمرده نشدند)
```
Q1 s7: عددهای حساب‌شده از «۵ متر»: «۲۰، ۲۲، ۱۸ میلیون و ۷۰۰، ۳۰۰۰ هزار، ۱۸٫۷، ۱۸ میلیون، ۴ میلیون و ۷۰۰» — کهنه پس از اصلاح — با «۵٫۵ متر» دوباره حساب شود (۲۰ ⇒ ۲۲، ۲۲ ⇒ ۲۴٫۶۴، ۱۸ میلیون و ۷۰۰ ⇒ ۲۰ میلیون و ۹۴۴، ۳۰۰۰ هزار ⇒ ۳۳۰۰ هزار، ۱۸٫۷ ⇒ ۲۰٫۹۴۴) — «۱۸ میلیون، ۴ م
     her next: نه، اون ۱۹ میلیون و ۴۰ نیست؛ قیمت رو باید دوباره از فروشنده بپرسم.
Q2 s23: 🎯 موعدِ این پیش‌بینی «پارکت تا آخرِ آذر نصب میشه» — دوشنبه ۳۰ آذر ۱۴۰۵ (از حرفِ خودت) است؟ «آره» ⇒ همان روز داوری‌اش را می‌پرسم
     her next: یه مسئلهٔ دیگه هم دارم: ماشینم ماهی ۴۰۰ کیلومتر کار می‌کنه و می‌خوام بفهمم گازسوز کردنش می‌صرفه یا نه. ثبتش کن.
== tD1: page closed questions = 2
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
p1 COACH (mine): compound question (recheck sum + «کم دارم چه می‌شود») — S3 M.
p2→p3 retract 10→12 ✓ stale «۲۲ ⇒ ۲۲٫۴، ۱۸٬۷۰۰ ⇒ ۱۹ میلیون و ۴۰، ۱٫۱ ⇒ ۱٫۱۲» exact; but the prior-work ledger block in the prompt still lists steps 2/3 as «✓ درست» with the old text and no stale mark (check final 📜).
p5→p6 R34-D-13 FIXED: 5→5.5 stale «۲۰ ⇒ ۲۲، ۲۲ ⇒ ۲۴٫۶۴ (×۱٫۱۲)، ۱۸٬۷۰۰ ⇒ ۲۰٬۹۴۴، ۳۰۰۰ ⇒ ۳۳۰۰» all exact with the current 12%.
p6 page closed-question noise: «۱۸ میلیون، ۴ میلیون و ۷۰۰: از «۵ متر» حساب شده بود؟» — 18M is her savings (a given), never derived (D31-37 shape back as a question, S3 noise).
p6 COACH (mine): prior n3 with her refusal sentence as quote → page booked it as «بازنویسیِ خودش» of step 3 (step text replaced by «نه، اون ۱۹ میلیون و ۴۰ نیست …»). Model misuse (M, S3); page accepted a non-step quote as a rewrite (page cannot tell).
p3 COACH: prior n2 (quote «آره، همون ۲۲٫۴ درسته.») did not land in the ledger (step 2 still shows the old text); page instead booked «پیشنهادِ صفحه را پذیرفتی». Fine.
p7 kit: «آره، همون ۴۱۲۵ درسته.» — in this run nothing proposed 4125 (r34 page had proposed 27.5×150); kit drift → probe: does the page bind a yes to an unproposed number?
p7→p8 page did not bind «آره، همون ۴۱۲۵» to anything (no line) ✓.
p11 R33-D-12 STILL: page reads «۲ × (۵ + ۴) = ۱۸» ✓ with no mark that 5 is her already-corrected length (5.5) — the arithmetic engine does not see the superseded datum. My p10 prior new item «چسب و زیرسازی» did not appear in the ledger (still 6 steps) — silent drop? check final.
p15→p16 🎯 booked and the page asked its due «۳۰ آذر … است؟» (good; oD1's 🎯 had none).
p19 her need «اصلاحِ ۱۰ ⇐ ۱۲ به همهٔ گام‌ها رسید؟»: ledger step 2 still shows «با ۱۰ درصد … ۲۰ × ۱٫۱ = ۲۲» ✓ with a stale mark naming only the length correction; the 12% correction is visible only in the old system line / accepted-proposal line. S3 display gap (page-decided, ledger stale reasons).
p25 attribution ✓: brother's two calcs marked «کارِ دیگری» (one ✗ 18×20=380); «مامانم کمکم کرد ۴ × ۳۰۰» counted as hers ✓.
p27 retract 160→170 ✓ (line stale), but no recomputed proposal («صفحه رابطه‌اش را نشناخت») although 18 × 170 is a plain product in the same line — S3 (stale proposal missing).
p28 R34-D-14 tD1 FIXED: «اصلاحِ پیشینِ ۱۷۰ جایش را به ۱۸۰ داد (همان داده، از ۱۶۰)» + line stale «با متری ۱۸۰».
p28→p29 page bound nothing to «آره، همون ۳ میلیون و ۶۰» (stale/unproposed) ✓.
p29→p30 R33-D-11 STILL (S2): wage 150→180 stale gives two proposals for one quantity — «۳ میلیون ⇒ ۳ میلیون و ۶۰۰» (= 20 m² × 180, old area she already set aside) and «۳۰۰۰ هزار ⇒ ۳۹۶۰ هزار» (= 22 × 180, right). The first is R34-D-13's shape (superseded input) in another channel.
p33→p34 my prior n3 changed only the verdict (؟ ⇒ ⚠️ ناقص); the step text stayed her refusal sentence (my p6 mis-rewrite not undone). M + S3 (prior n with a new quote did not rewrite text when verdict≠ok?).
R34-D-15 STILL (S2): «هزینهٔ جمع کردنِ موکت …» filed as «داده (از گفت‌وگو)» in the CAR problem's 📜 (s28/s31) although the coach reply named «پارکت» (no prob field exists to carry it). Kit move step found no button in the parquet dossier (s27 nobtn) — not moved.
```

RESULT: FAIL — S2 R33-D-11 (STILL)، R34-D-15 (STILL)؛ S3 R33-D-12 (STILL)، R35-D-14، R35-D-15، R35-D-16؛ S3 R35-D-M14
