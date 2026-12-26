# oD1 — قرص‌دونِ هوشمندِ مادر: از ایده تا نقشه، ابزارِ کم‌بود (#۱۰۱)، دو آزمون، مسئله‌های تازه — دورِ ۳۶ (گروهِ D · تورِ زندهٔ نقطهٔ وارسی)

## خلاصه برای مالک
قرص‌دانِ وزنی: ابزار و برگهٔ کتاب درست رسیدند، Brier ۰٫۰۴ از ۱ نتیجه؛ اصلاحِ ۰٫۳ ⇐ ۰٫۲۵ گرم تمیز نشست (R35-D-12 FIXED). ولی defer ِ «جدا ثبتش کن ولی بعداً» به آخرین پرسشِ من بسته شد و وقتی آن پرسش جواب گرفت، درخواستِ باتری از دید رفت — فقط خودش یادش ماند.

## اجرا
- r36: پاسخ‌های تازه 26/26 نوبتِ مربی (FRESH-r36؛ ۰ کپی؛ هیچ ai/rN.txt ِ پیشین کپی نشد) · دستهٔ طول: ≥15
- کیت: گام‌های خودِ او از کیتِ دورِ ۳۵ (specs «from r35 kit»؛ گام‌های تازه «new»)؛ صفحه: شاخهٔ کار در ceb2d851 (run36.js)، build.py --check «in sync»، dist ِ ساخته؛ همهٔ داوری‌ها در همین دور دیده شد (C201).
- پایان: {"exit":true}؛ مرورگرِ playwright بی پروفایلِ ماندگار (chromium.launch، پروفایلِ موقت با بستنِ مرورگر پاک شد)؛ PIDها در pids.txt، فقط همان‌ها.
- ممیزیِ فیلد: 56 سطر در fields.tsv — ?=1 · n=17 · silent=12 · y=21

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

## ایرادهای دورِ ۳۵ ِ این سناریو — در همین دور (FIXED | STILL | CHANGED | REOPENED)
| id | وضع | p<N>/جا | آنچه این دور دیده شد | ریشهٔ §10.2 | کارکردِ صفحه |
|---|---|---|---|---|---|
| R35-D-12 | FIXED | p9→p10 | «قرص‌های مادرم ۰٫۲۵ گرمه»؛ «۶ ⇒ ۵» درست | page-decided | retract splice |
| R35-D-13 | STILL (پیامد S2) | p9→p10, p19→p20 | promise pr1 = «پاسخ به … چند درصد مطمئنی؟»؛ بستنِ آن درخواستِ باتری را برد | page-decided | defer binding |
| R32-D-2 | NOT RE-SEEN (پسرفتی دیده نشد) | — | — | — | — |
| R35-D-M12 | FIXED (مربیِ تازه) | p16 | past فرستاده شد | — | — |
| R35-D-M13 | N/A | — | — | — | — |

## ایرادهای تازهٔ این دور (پسرفت، بازوی تازه، یا لغزشِ مربیِ همین دور)
| id | سطح | پسرفت؟ | ریشهٔ §10.2 | p<N> | چه شد (بازتولید) | کارکردِ صفحه |
|---|---|---|---|---|---|---|
| R36-D-25 | S3 | نه | page-decided | p17 | «# بستنِ مسئله‌ای که در گفت‌وگو حل شد … («از ۲۰ بارِ بی‌قرص، ۳ بار اشتباهی…»)» — آزمونِ ناموفق «حل» خوانده شد | solved detector |
| R36-D-26 | S3 | نه | page-decided | p23 | go fcast برای دیدن ⇒ «فیلدها را پر کن … ثبت را بزن» | view-vs-fill intent |
| R36-D-27 | S3 | نه | page-decided | p15→p16 | نگهبان «وزنِ قرص به ۰٫۲۵ اصلاح شد» را «صفحه هنوز انجام نداده» خواند (اصلاحِ تأییدشدهٔ p9) | claim guard |
| R36-D-M12 | S3 | نه | model-missed | p3 | پرسشِ دوتکه (نگهبان گرفت) | — |

## پرسش‌های بستهٔ خودِ صفحه به او
- جمع 1 · لازم 1 · نویز 0 (سطرهای «بی موعد — بگو شد یا نشد» پرسش شمرده نشدند)
```
Q1 s41: 📅 از حرفِ خودت: «تا پس‌فردا انجامش میدم» — چهارشنبه ۲۹ مهر ۱۴۰۵ — در «امروز» بیاید؛ درست است؟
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
p3 M-slip: compound question (ratio + what it says) — verifier caught (rewrite p4)
p9→p10 R35-D-13 STILL: promise pr1 (defer «آره جدا ثبتش کن ولی بعداً») bound as «پاسخ به … چند درصد مطمئنی؟» (my last question) though defer.what named the battery problem. S3 page-decided (defer binding).
p9→p10 R35-D-12 FIXED: datum now «قرص‌های مادرم ۰٫۲۵ گرمه» (no «هر قرص‌های» splice); form draft «قرص‌های مادرم ۰٫۲۵»; «۶ ⇒ ۵» stale shown ✓.
p15→p16 VERIFIER FALSE POSITIVE: my recap «وزنِ قرص به ۰٫۲۵ گرم اصلاح شد» (a correction the page itself had confirmed at p9→p10 «✓ اصلاح شد») was refused as «صفحه هنوز اصلاح را انجام نداده» — S3 page-decided (verifier change-claim check ignores earlier confirmed retract)
p17 prompt: page block «# بستنِ مسئله‌ای که در گفت‌وگو حل شد … حلِ این مسئله به نتیجه رسیده («از ۲۰ بارِ بی‌قرص، ۳ بار اشتباهی…»)» — a failed test result read as the solution (premature ✅ card). S3 page-decided
p19→p20 consequence of R35-D-13: promise pr1 was the battery defer mislabeled as the confidence question; when he gave the confidence (p19) I closed pr1 (as labelled) ⇒ the battery request vanished from the prompt; at p20 only HE remembered («قول داده بودی جدا ثبتش کنیم»). Page lost a deferred user request. S2 (need: «گم نشود»). page-decided (defer binding)
p20→p21: after live_new(battery) the page moved the conversation focus to battery («کانونِ همین نوبت») though my same reply asked about the pill problem's 10-o'clock part — focus/coach mismatch S3 (coach-made: live_new + question about other problem)
p23: after go fcast (to SEE whether counted twice) the page told the assistant «فیلدهای این صفحه را پر کن … دکمهٔ ثبت را بزن» — filling would have created the duplicate he feared. Assistant did not fill. S3 page-decided (view-vs-fill intent for go:fcast). Page view showed «پیش‌بینی‌ها (۱) · Brier = ۰٫۰۴ از ۱ نتیجه» ⇒ counted once ✓
```

RESULT: FAIL — S2 R35-D-13 (STILL؛ پیامدش این بار رسید: درخواستِ باتری گم شد)؛ S3 R36-D-25، R36-D-26، R36-D-27
