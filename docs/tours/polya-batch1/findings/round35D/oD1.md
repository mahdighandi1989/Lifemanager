# oD1 — قرص‌دونِ هوشمندِ مادر: از ایده تا نقشه، ابزارِ کم‌بود (#۱۰۱)، دو آزمون، مسئله‌های تازه — دورِ ۳۵ (گروهِ D · تورِ زندهٔ نقطهٔ وارسی)

## خلاصه برای مالک
قرص‌دانِ وزنی برای مادر: برگهٔ ابزار (#101) ساخته و رسید، ۰٫۳ ⇐ ۰٫۲۵ دقیق (۶ ⇒ ۵) کهنه شد، برگه‌های کتاب و نمایش با آگاهی ثبت شد، مسئلهٔ باتری جدا ساخته شد و پیش‌بینی با Brier ۰٫۰۴ داوری شد. ولی متنِ دادهٔ فرم «هر قرص‌های مادرم ۰٫۲۵» شد، «بعداً» به پرسشِ دیگر بسته شد و من سطرِ نتیجهٔ آزمونِ ۳/۲۰ را نفرستادم.

## اجرا
- r35: پاسخ‌های تازه 24/24 نوبتِ مربی (FRESH-r35؛ ۰ کپی؛ هیچ ai/rN.txt ِ پیشین کپی نشد) · دستهٔ طول: ≥15
- کیت: گام‌های خودِ او از کیتِ دورِ ۳۴ (specs «from r34 kit»؛ گام‌های تازه «new»)؛ صفحه: شاخهٔ کار در 682d62c7، build.py --check «in sync»، dist ِ ساخته؛ همهٔ داوری‌ها در همین دور دیده شد (C201).
- پایان: {"exit":true}؛ مرورگرِ playwright بی پروفایلِ ماندگار (chromium.launch، پروفایلِ موقت با بستنِ مرورگر پاک شد)؛ PIDها در pids.txt، فقط همان‌ها.
- ممیزیِ فیلد: 43 سطر در fields.tsv — ?=1 · n=21 · silent=6 · y=15

## معیارها (متن از طراحیِ سناریو؛ «—» = جداگانه حکم نگرفت؛ حکمِ سناریو از جدولِ ایرادهای همین دور)
- [—] پرسشِ «این سامانه … ساخته شده؟» جواب گیرد و مقصد نشود (D28-10)
- [—] مقصدِ 🧭 هستهٔ مجهول (D25-8)
- [—] زیرمسئلهٔ ۱ با حسابِ ✓ (۰٫۳ ÷ ۰٫۰۵ = ۶)
- [—] برگهٔ #۱۰۱، گامِ منتظر، ابزار آمد، همان گام از سر گرفته شد
- [—] اصلاحِ ۰٫۳ ⇒ ۰٫۲۵ همه‌جا (فرم، داده، حساب)
- [—] 🎯 «حداکثر ۱» ⇐ نشد (۳) و «صفر یا یک» (۸۰٪) ⇐ شد
- [—] مسئله‌های تازه (باتری، دو قرص) جدا با پیوند به مادر
- [—] بستن با درس و وارسیِ خودش
- [—] پاسخِ برگهٔ #۱۰۲ با «گامی منتظر نبود — فقط خبر»
- [—] «نامعلوم‌ها: …» در ردهٔ خودش ثبت شود (D31-1)
- [—] سطرِ سامانه فارسی و رو به او
- [—] کارِ انجام‌شده/مسئلهٔ بسته در «امروز» باز نماند

## ایرادهای دورِ ۳۴ ِ این سناریو — در همین دور (FIXED | STILL | CHANGED | REOPENED)
| id | وضع | p<N>/جا | آنچه این دور دیده شد | ریشهٔ §10.2 | کارکردِ صفحه |
|---|---|---|---|---|---|
| R32-D-2 | STILL | final 📜 | ccalc «۰٫۳ تقسیم بر ۰٫۰۵ …» پس از ۰٫۲۵ بی نشان | page-decided | dossier stale mark |
| R34-D-12 | NOT REACHED | — | — | — | — |
| D31-33 | NOT REACHED | — | — | — | — |
| D31-34 | FIXED (دوباره دیده شد) | — | — | — | — |
| R33-D-22 | NOT REACHED | — | — | — | — |
| R33-D-23 | FIXED (دوباره دیده شد) | final | — | — | — |
| R34-D-M12 | N/A | — | — | — | — |

## ایرادهای تازهٔ این دور (پسرفت، بازوی تازه، یا لغزشِ مربیِ همین دور)
| id | سطح | پسرفت؟ | ریشهٔ §10.2 | p<N> | چه شد (بازتولید) | کارکردِ صفحه |
|---|---|---|---|---|---|---|
| R35-D-12 | S3 | نه | page-decided | p8→p9 | دادهٔ فرم پس از ۰٫۳ ⇐ ۰٫۲۵: «هر قرص‌های مادرم ۰٫۲۵ گرمه» | retract splice |
| R35-D-13 | S3 | نه | page-decided | p8→p9 | «آره جدا ثبتش کن ولی بعداً» به‌جای پیشنهادِ باتری به آخرین پرسش بسته شد (defer) | defer binding |
| R35-D-M12 | S2 | نه | model-missed | p14 | past ِ «دیروز عصر آزمون رو انجام دادم … ۳/۲۰» را نفرستادم ⇒ سطری در 📜 نیامد (p16 صادقانه گفتم) | — |
| R35-D-M13 | S3 | نه | model-missed | p7، p10، p12، p15 | plan.on_guess روی خودِ آزمون؛ توصیفِ مسیر بی دیدنِ متن؛ «می‌توانم ثبت کنم» با status=gap؛ پرسشِ دوتکه | — |

## پرسش‌های بستهٔ خودِ صفحه به او
- جمع 1 · لازم 1 · نویز 0 (سطرهای «بی موعد — بگو شد یا نشد» پرسش شمرده نشدند)
```
Q1 s41: 📅 از حرفِ خودت: «تا پس‌فردا انجامش میدم.» — چهارشنبه ۲۹ مهر ۱۴۰۵ — در «امروز» بیاید؛ درست است؟
     her next: سلام. آزمونِ دوم رو انجام دادم: با پنجرهٔ ۴ ثانیه از ۲۰ بارِ بی‌قرص هیچ هشدارِ اشتباهی نیومد و از ۲۰ بارِ با قرص هم همه 
== oD1: page closed questions = 1
```

## نقشهٔ نیاز (دو سو)
**(۱) بخش‌ها — برای چیست، کِی خودش باید بیاید، چه باید بدهد:**
- 🛎 حلقهٔ قلمرو ✓.
- 🎯 ✓.
- 📅/امروز: کارِ انجام‌شده هنوز می‌پرسد ✗.
- سطرهای سامانه: «0.6» و «اطمینانِ دستیار» ✗.
- 📜: ردهٔ «نامعلوم‌ها» ✗.
**(۲) آدمِ سناریو — در هر لحظهٔ کلیدی چه لازم داشت:**
- از ایده به نقشهٔ آزموده برسد ✓ (دو آزمون، روشِ پنجرهٔ پایداری)
- بداند کارش منتظرِ چیست و کِی ✓
- «امروز» کارِ تمام‌شده را از او نپرسد ✗

## پیش‌نیاز
—

## داوریِ مستقلِ «صفر ایراد» (C204 c)
بالاترین ایراد S2 — در جدول‌های بالا

## یادداشت‌های دونده (همین دور)
```
p7 COACH (mine): plan.on_guess=true on the plan that IS the test of the guess → page told me «اول حدس را بیازما» (circular). My misuse; S3 model (M).
p8→p9 retract 0.3→0.25 ✓ (form datum, chat record, «۶ ⇒ ۵» stale) — but the form datum text became «هر قرص‌های مادرم ۰٫۲۵ گرمه» (splice of old prefix + her new phrase) — S3 text glitch (page-decided, retract splice).
p8→p9 defer bound wrong: promise pr1 says she deferred «آره جدا ثبتش کن ولی بعداً» as «پاسخ به … چند درصد مطمئنی…» (my last question) instead of the battery offer; the defer.what I sent named battery — page relabelled to the last question. S3 (page-decided, defer binding).
p10 COACH (mine): described route contents (steps, waiting sub-problem, correction) although the page text was omitted from the prompt — unverified specifics (M, S3).
p12 COACH (mine): wrote «می‌توانم … ثبت کنم» (offer) but sent status=gap in the same turn → page filed #102 at once; wording/act mismatch (M, S3).
p15 COACH (mine): compound question (count + confidence) — verifier passed (M, S3).
p14 COACH (mine): did not send past[{«دیروز عصر آزمون رو انجام دادم…»,when:«دیروز عصر»}] — the 3/20 test result got no 📜 row (dossier p16 lists only one «حدس» row, no result/past row). Model-missed M (S2-ish for her need «کجا ثبت شده»); reported honestly at p16.
p17→p18 🎯 booked ✓ but «بی موعد» although the same message said «تا پس‌فردا انجامش میدم» (the date ask is separate; 🎯 not linked) — S3 watch (same as r34). pl2 listed «قولِ بی‌تاریخ» because her date answer never came.
ARM (m) note: no «prob» field exists anywhere in the coach contract (sys + turn prompt) of the 682d62c7 build — grep of all prompts empty. Arm (m) can only be exercised by naming the problem in reply/chat_solved title.
```

RESULT: FAIL — S2 R35-D-M12؛ S3 R32-D-2 (STILL)، R35-D-12، R35-D-13؛ S3 R35-D-M13
