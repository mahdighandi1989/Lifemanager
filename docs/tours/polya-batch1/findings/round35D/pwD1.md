# pwD1 — کارِ پیشین: ۳۰۰۰ واژهٔ آلمانی با Anki در ۹۰ روز (ردِ آمیخته، آمارِ سه‌روزه، دو اصلاحِ داده، «نه، بس نیست!»، ردِ معنایی و پس‌گرفتن) — دورِ ۳۵ (گروهِ D · تورِ زندهٔ نقطهٔ وارسی)

## خلاصه برای مالک
۳۰۰۰ واژه در ۹۰ روز با Anki: پس‌گرفتنِ جوابِ ✓ رد شد، ۱۰ ⇐ ۸ ثانیه دقیق کهنه شد و پیش‌بینی داوری شد. ولی ۳۵ ⇐ ۴۵ ثانیه، «۴۰ دقیقهٔ مترو» ِ خودِ او را هم کهنه با عدد خواند؛ «آره» ِ او به 🔭 پرسشِ روزِ امتحان را هم بست؛ پرسشِ صفحه موافقتِ او را اعتراض خواند.

## اجرا
- r35: پاسخ‌های تازه 12/12 نوبتِ مربی (FRESH-r35؛ ۰ کپی؛ هیچ ai/rN.txt ِ پیشین کپی نشد) · دستهٔ طول: 10–14
- کیت: گام‌های خودِ او از کیتِ دورِ ۳۴ (specs «from r34 kit»؛ گام‌های تازه «new»)؛ صفحه: شاخهٔ کار در 682d62c7، build.py --check «in sync»، dist ِ ساخته؛ همهٔ داوری‌ها در همین دور دیده شد (C201).
- پایان: {"exit":true}؛ مرورگرِ playwright بی پروفایلِ ماندگار (chromium.launch، پروفایلِ موقت با بستنِ مرورگر پاک شد)؛ PIDها در pids.txt، فقط همان‌ها.
- ممیزیِ فیلد: 28 سطر در fields.tsv — ?=2 · n=7 · silent=7 · y=11

## معیارها (متن از طراحیِ سناریو؛ «—» = جداگانه حکم نگرفت؛ حکمِ سناریو از جدولِ ایرادهای همین دور)
- [—] کارِ پیشین: هر گام حکم و دلیل
- [—] ردِ آمیخته (گامِ ۴ پذیرفته، گامِ ۳ رد) جدا جدا (بانکِ ۳۴)
- [—] اصلاح‌های داده با عددِ دقیق (۱۷۰۰ ⇒ ۱۳۶۰، ۲۸ ⇒ ۲۳؛ ۳۵ ⇒ ۴۵)
- [—] C120: «۱۵ حدودِ ۸ حساب می‌شود؟» پرسیده شد (D28-2)
- [—] «نه، بس نیست!» اعتراض نیست؛ گام‌های تازه با تأییدِ خودش
- [—] ردِ معنایی («به نظرم غلطه … نباید ۱۹۷۶ بشه») بلوکِ ردِ حکم بگیرد
- [—] پس‌گرفتنِ ردِ خودش با تاریخچه (T5)
- [—] پرسشِ نوبت یک پرسش
- [—] پروندهٔ گفت‌وگو تکرارِ پروندهٔ مسئله نباشد
- [—] مسیریابی

## ایرادهای دورِ ۳۴ ِ این سناریو — در همین دور (FIXED | STILL | CHANGED | REOPENED)
| id | وضع | p<N>/جا | آنچه این دور دیده شد | ریشهٔ §10.2 | کارکردِ صفحه |
|---|---|---|---|---|---|
| R33-D-5 | STILL (S2) | p9→p10 | «۴۰ ⇒ ۵۲» برای ۴۰ دقیقهٔ مترو | page-decided | stale provenance |
| R34-D-9 | STILL | p4 | پرسشِ او نقل شد به‌عنوانِ دلیلِ نادرستیِ گامِ ۳ (✓) | page-decided | prior-dispute reader |
| D26-11 | FIXED (دوباره دیده شد) | p11 | — | — | — |
| D26-7 | UNVERIFIED | — | — | — | — |
| D28-2 | FIXED (دوباره دیده شد) | — | — | — | — |
| R33-D-6 | NOT REPRODUCED | — | — | — | — |
| R33-D-7 | NOT REPRODUCED | — | — | — | — |
| R33-D-8 | NOT REACHED | — | — | — | — |

## ایرادهای تازهٔ این دور (پسرفت، بازوی تازه، یا لغزشِ مربیِ همین دور)
| id | سطح | پسرفت؟ | ریشهٔ §10.2 | p<N> | چه شد (بازتولید) | کارکردِ صفحه |
|---|---|---|---|---|---|---|
| R35-D-8 | S3 | نه | page-decided | p2→p3 | «آره، تو 🔭 ثبتش کن» پرسشِ روزِ امتحان را هم «به گفتهٔ خودت ثبت شد» بست (یک پاسخ، دو پرسش) | yes binding (ask32) |
| R35-D-9 | S3 | نه | display | p8 | گامِ ۳ «⚠️ ناقص» کنارِ یادداشتِ کهنهٔ «حکم ماند — ۱۷۰ درست است» | prior ledger display |
| R35-D-M6 | S3 | نه | model-missed | p1 | حکمِ «ناقص» برای گامِ ۳ نادرست بود (دورِ بعد خودم اصلاح کردم) | — |
| R35-D-M7 | S3 | نه | model-missed | p10 | برنامهٔ تغییرکرده (۱۰ ⇐ ۲۲ دقیقه) را با plan.same فرستادم؛ متنِ pl2 همان ۱۰ دقیقه ماند | — |

## پرسش‌های بستهٔ خودِ صفحه به او
- جمع 2 · لازم 2 · نویز 0 (سطرهای «بی موعد — بگو شد یا نشد» پرسش شمرده نشدند)
```
Q1 s1: 📅 از حرفِ خودت: «۹۰ روزِ دیگه امتحانِ آلمانیِ B1 دارم و برای قبولی باید حدودِ ۳۰۰۰ واژ…» — شنبه ۳ بهمن ۱۴۰۵ — در «امروز» بیاید؛ درست است؟
     her next: نه، گامِ ۳ رو قبول ندارم، چون Anki خودش زمان‌بندی می‌کنه و اگه کارتی رو فراموش کنم فقط یه بار بیشتر نشونش میده؛ اثرش ناچ
Q2 s10: 📅 از حرفِ خودت: «سه روز آمارِ Anki خودم رو نگه می‌دارم: میانگینِ ثانیهٔ هر مرور و درصد…» — پنجشنبه ۷ آبان ۱۴۰۵ — در «امروز» بیاید؛ درست است؟
     her next: یه چیزِ دیگه: گامِ ۴ رو قبول کردم و گامِ ۳ رو نه — صفحه هر کدوم رو جدا نگه داشته یا هر دو رو یه‌جور زده؟ و راستش گامِ ۳ 
== pwD1: page closed questions = 2
```

## نقشهٔ نیاز (دو سو)
**(۱) بخش‌ها — برای چیست، کِی خودش باید بیاید، چه باید بدهد:**
- 📝 کارِ پیشین: حکم، ادغام، اصلاح، پس‌گرفتن ✓؛ ردِ معنایی ✗.
- 📜: نشست و مسئله دو بار ✗.
**(۲) آدمِ سناریو — در هر لحظهٔ کلیدی چه لازم داشت:**
- ببیند کدام گامش درست بود و چرا ✓
- وقتی حکمی را رد می‌کند (حتی بی «نه»)، صفحه آشکارا دوباره بسنجد ✗

## پیش‌نیاز
—

## داوریِ مستقلِ «صفر ایراد» (C204 c)
بالاترین ایراد S2 — در جدول‌های بالا

## یادداشت‌های دونده (همین دور)
```
p1 COACH SLIP (mine): my step-3 verdict «incomplete — reviews pile up in last days» was wrong (with growing intervals reviews reach a steady ~170/day after ramp; last days not heavier). Corrected at p2 with prior n3 → ok. S3 model (wrong verdict, self-corrected next turn).
p2→p3 her «آره، تو 🔭 ثبتش کن» (yes to 🔭) was ALSO taken as yes to the pending exam-date ask: «✓ به گفتهٔ خودت ثبت شد … ⏰ امتحان — ۳ بهمن». Date itself is right (from her words) but the yes answered another ask (ask32 one-reply-one-ask). S3 page-decided (yes binding).
p4 R34-D-9 STILL: page turn-Q treats her agreement «گامِ ۳ … همون‌طور که نوشتم سرِ جاشه» as a dispute and quotes the WRONG span as her reason («گامِ ۳ رو نه — صفحه هر کدوم رو جدا نگه داشته…» = her question) and asks «همین دلیل نشان می‌دهد گام نادرست است — کدام بخشش را می‌شکند؟» though step 3 is already ✓. S3 page-decided (prior-dispute reader). coach ignored.
p6 fcast_verdict نشد ✓ booked line; retract 10→8 s: 1700⇒1360, 28⇒23 exact ✓; plan_done pl1 (no ask) ✓.
p8 display: step 3 shows «⚠️ ناقص» together with an older recheck note «حکم ماند — …۱۷۰ درست است» (contradictory pair, D31-31 shape). S3 display. Her T32 questions (retype forms? where are first steps?) answered from prompt facts.
p9 retract 35→45 s: stale list «۱۳۳۰⇒۱۷۱۰، ۱۱۹۰⇒۱۵۳۰، ۲۰⇒۲۶، ۳۷⇒۵۴، ۴۰⇒۵۲، ۲۲⇒۲۹، ۵۵⇒۶۲» — R33-D-5 STILL: «۴۰ ⇒ ۵۲» (40 = metro minutes, her constraint, not computed from 35 s) wrongly listed stale with a number. S2? (r34 class) page-decided stale provenance. «حل شد» result set aside ✓.
p10 COACH SLIP (mine): sent plan.same pl2 for a CHANGED plan (10→22 min nightly) — pl2 text stays «۱۰ دقیقه». should have been a new plan. S3 model-missed.
p11 F8 take-back of CHECKED (1976→1876): refused with arithmetic ✓.
```

RESULT: FAIL — S2 R33-D-5 (STILL)؛ S3 R34-D-9 (STILL)، R35-D-8، R35-D-9؛ S3 R35-D-M6، R35-D-M7
