# xR — بازوی r: برنامهٔ تکرارشونده — دورِ ۳۶ (گروهِ D · تورِ زندهٔ نقطهٔ وارسی)

## خلاصه برای مالک
بازوی r: پیاده‌رویِ «یک روز در میان» و استخرِ پنج‌شنبه. «هر هفته» پذیرفته شد ولی «بارِ بعد» تاریخ نگرفت؛ «یک روز در میان» بی هیچ پیامی تک‌باره شد؛ پس از گذشتنِ روز، ردیفِ «روزش گذشت — انجام شد؟» به بارِ بعد نچرخید.

## اجرا
- r36: پاسخ‌های تازه 6/6 نوبتِ مربی (FRESH-r36؛ ۰ کپی؛ هیچ ai/rN.txt ِ پیشین کپی نشد) · دستهٔ طول: ≤9
- کیت: گام‌های خودِ او از کیتِ دورِ ۳۵ (specs «from r35 kit»؛ گام‌های تازه «new»)؛ صفحه: شاخهٔ کار در ceb2d851 (run36.js)، build.py --check «in sync»، dist ِ ساخته؛ همهٔ داوری‌ها در همین دور دیده شد (C201).
- پایان: {"exit":true}؛ مرورگرِ playwright بی پروفایلِ ماندگار (chromium.launch، پروفایلِ موقت با بستنِ مرورگر پاک شد)؛ PIDها در pids.txt، فقط همان‌ها.
- ممیزیِ فیلد: 11 سطر در fields.tsv — ?=2 · n=2 · silent=3 · y=3

## معیارها (متن از طراحیِ سناریو؛ «—» = جداگانه حکم نگرفت؛ حکمِ سناریو از جدولِ ایرادهای همین دور)
- [—] بازوهای RUNNER35/36 ((m)–(t) و (i)): رفتارِ تعریف‌شده در RUNNER36 §3

## ایرادهای دورِ ۳۵ ِ این سناریو — در همین دور (FIXED | STILL | CHANGED | REOPENED)
| id | وضع | p<N>/جا | آنچه این دور دیده شد | ریشهٔ §10.2 | کارکردِ صفحه |
|---|---|---|---|---|---|
| R35-REC | CHANGED | p1–p5 | plan.every هست؛ every{week} پذیرفته، every{day,2} رد | page-decided | recurring plans |

## ایرادهای تازهٔ این دور (پسرفت، بازوی تازه، یا لغزشِ مربیِ همین دور)
| id | سطح | پسرفت؟ | ریشهٔ §10.2 | p<N> | چه شد (بازتولید) | کارکردِ صفحه |
|---|---|---|---|---|---|---|
| R36-D-3 | S2 | بازوی تازه | page-decided | p2, s5 | «یک روز در میان» ⇒ pl2 بی 🔁 (رد بی پیام)؛ pl1 «🔁 هر هفته، بارِ بعد next-session»؛ s5: «روزش (۲۷ مهر) گذشت — انجام شد؟» نچرخید | plan.every / occurrence roll |
| R36-D-4 | S3 | بازوی تازه | page-decided | p4→p5 | پس از plan_done، پرامپت «موعد 2026-10-27» و ردیفِ «امروز» «دوشنبه ۴ آبان … تأیید نشده» ناهمخوان | occurrence date |

## پرسش‌های بستهٔ خودِ صفحه به او
- جمع 2 · لازم 2 · نویز 0 (سطرهای «بی موعد — بگو شد یا نشد» پرسش شمرده نشدند)
```
Q1 s1: «یک روز در میان هم صبح‌ها ۲۰ دقیقه پیاده‌روی می‌کنم، از فردا» — یکشنبه ۲۶ مهر ۱۴۰۵ — در «امروز» بیاید؛ درست است؟
     her next: یه کارِ دیگه هم هست: پنج‌شنبه می‌رم باشگاهِ محله که ببینم استخرش ارزون‌تره یا نه. الان ماهی ۹۰۰ هزار می‌دم برای ۴ جلسه، 
Q2 s2: 📅 از حرفِ خودت: «پنج‌شنبه می‌رم باشگاهِ محله که ببینم استخرش ارزون‌تره یا نه» — پنجشنبه ۳۰ مهر ۱۴۰۵ — در «امروز» بیاید؛ درست است؟
     her next: پس این‌جا هر جلسه ۹۰۰ ÷ ۴ = ۲۲۵ هزار میشه و اون‌جا ۷۲۰ ÷ ۱۲ = ۶۰ هزار. خیلی فرق داره!
== xR: page closed questions = 2
```

## نقشهٔ نیاز (دو سو)
**(۱) بخش‌ها — برای چیست، کِی خودش باید بیاید، چه باید بدهد:**
- صفحه (اصلاح/پس‌گرفتن/پیوند/سنجاق): داده را به مسئلهٔ درست ببندد، دقیق بازگرداند، عددِ نادرست پیشنهاد نکند.
**(۲) آدمِ سناریو — در هر لحظهٔ کلیدی چه لازم داشت:**
- او: آنچه گفته همان‌جا که گفته بنشیند و عددی که می‌بیند درست باشد.

## پیش‌نیاز
—

## داوریِ مستقلِ «صفر ایراد» (C204 c)
بالاترین ایراد S2 — در جدول‌های بالا

## یادداشت‌های دونده (همین دور)
```
p1: two recurring plans in one message; contract plan is a single object -> sent two coach_state actions (2nd only plan). «یک روز در میان» not in REC36 regex (page will reject every{day,2})
p2: pl1 every accepted (🔁 هر هفته) but 'بارِ بعد next-session' (when 2026-10-19 not kept until date asked); pl2 every rejected (یک روز در میان). Page asked one combined date «درست است؟» (needed? date from her words)
p3: her ignoring date ask => «پرسشِ تاریخ بی‌جواب ماند و چیزی ثبت نشد» for both recurring plans; Thursday plan asked (2nd date ask)
s5 probe (امروز 28 Mehr): pl1 (every week accepted) shows «روزش (۲۷ مهر) گذشت — انجام شد؟ یا روزِ تازه؟» — NOT rolled to next occurrence (arm r FAIL; plan was unbooked since date ask unanswered); pl2 same «روزش گذشت» (no every); pl3 still «هنوز تأیید نشده؛ درست است؟». Rows rendered to her at s5 (seen).
p4->p5: plan_done pl1 => pl1 open at next occurrence but prompt says «موعد 2026-10-27 (بارِ بعد 2026-10-27)» = Tuesday (occDone36 base = today since when was next-session) while امروز row shows «دوشنبه ۴ آبان … هنوز تأیید نشده؛ درست است؟» (mismatch; also re-asks date of each occurrence). pl2 (no every) closed for good after one occurrence. s9: she saw pl3 «روزش (۳۰ مهر) گذشت — انجام شد؟» row (arm t seen).
p5: after seen row + unrelated message: no second ask in chat (arm t first half ✓)
```

RESULT: FAIL — S2 R36-D-3 (قاعدهٔ «یک روز در میان» بی‌صدا رد شد؛ «روزش گذشت» نچرخید)
