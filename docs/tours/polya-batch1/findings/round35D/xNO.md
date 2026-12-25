# xNO — بازوهای n و o: کابینت — دورِ ۳۵ (گروهِ D · تورِ زندهٔ نقطهٔ وارسی)

## خلاصه برای مالک
بازوهای (n) و (o): «نه، همون اولی درست بود» بی اصلاحِ پیشین هیچ چیز را عوض نکرد (n ✓) و تکرارِ همان اصلاح دوبار ثبت نشد (o ✓). ولی «۵ میلیونه» «۵» خوانده شد: متنِ گامش «هر کدوم ۵،» شد، پیشنهادِ «۰٫۰۰۰۰۱۵ میلیون» به او نشان داده شد و گامِ ۱ با ۳ × ۵ = ۱۳٫۵ همچنان ✓ ماند.

## اجرا
- r35: پاسخ‌های تازه 5/5 نوبتِ مربی (FRESH-r35؛ ۰ کپی؛ هیچ ai/rN.txt ِ پیشین کپی نشد) · دستهٔ طول: ≤9
- کیت: گام‌های خودِ او از کیتِ دورِ ۳۴ (specs «from r34 kit»؛ گام‌های تازه «new»)؛ صفحه: شاخهٔ کار در 682d62c7، build.py --check «in sync»، dist ِ ساخته؛ همهٔ داوری‌ها در همین دور دیده شد (C201).
- پایان: {"exit":true}؛ مرورگرِ playwright بی پروفایلِ ماندگار (chromium.launch، پروفایلِ موقت با بستنِ مرورگر پاک شد)؛ PIDها در pids.txt، فقط همان‌ها.
- ممیزیِ فیلد: 7 سطر در fields.tsv — n=5 · silent=1 · y=1

## معیارها (متن از طراحیِ سناریو؛ «—» = جداگانه حکم نگرفت؛ حکمِ سناریو از جدولِ ایرادهای همین دور)
- [—] بازوهای RUNNER35 (m)–(p) و (i): رفتارِ تعریف‌شده در RUNNER35 §3

## ایرادهای دورِ ۳۴ ِ این سناریو — در همین دور (FIXED | STILL | CHANGED | REOPENED)
| id | وضع | p<N>/جا | آنچه این دور دیده شد | ریشهٔ §10.2 | کارکردِ صفحه |
|---|---|---|---|---|---|

## ایرادهای تازهٔ این دور (پسرفت، بازوی تازه، یا لغزشِ مربیِ همین دور)
| id | سطح | پسرفت؟ | ریشهٔ §10.2 | p<N> | چه شد (بازتولید) | کارکردِ صفحه |
|---|---|---|---|---|---|---|
| R35-D-30 | S2 | نه | page-decided | p3 | اصلاحِ «۵ میلیونه» ⇒ واحد افتاد: متن «۳ تا کمد، هر کدوم ۵، می‌شه ۱۳ میلیون و ۵۰۰»، پیشنهادِ «با ۰٫۰۰۰۰۰۵ میلیون … ⇒ ۰٫۰۰۰۰۱۵ میلیون»، گامِ ۱ ✓ و گامِ ۲ بی نشان | retract value parser (unit + enclitic) |

## پرسش‌های بستهٔ خودِ صفحه به او
- جمع 0 · لازم 0 · نویز 0 (سطرهای «بی موعد — بگو شد یا نشد» پرسش شمرده نشدند)
```
== xNO: page closed questions = 0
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
p2 «نه، همون اولی درست بود» with no prior correction ⇒ page silent, nothing changed (probe s3) ✓; coach sent no retract (arm n page-refusal path not exercised here; exercised in arD1/dp2).
p3 NEW DEFECT (S2, exactness/unit): fix «۵ میلیونه» read as bare «۵» (the «ـه» copula glued to «میلیون» broke the unit) ⇒ (i) her step text spliced to «۳ تا کمد، هر کدوم ۵، می‌شه ۱۳ میلیون و ۵۰۰» (unit lost; original kept as «اصلاح شد ⇐»); (ii) stale proposal shown to her: «با «۰٫۰۰۰۰۰۵ میلیون» دوباره حساب شود (۱۳ میلیون و ۵۰۰ ⇒ ۰٫۰۰۰۰۱۵ میلیون)» — absurd wrong number; (iii) step 1 still «✓ درست · تأییدِ تو ✓» though 3 × 5 ≠ 13.5; step 2 (۱۵٫۵, dep on 1) not marked stale. Root: retract value parser (unit with enclitic «میلیونه/هزاره») + splice keeps no unit. tD3 «۲۸۰۰ هزار تومنه» parsed fine (unit «هزار» then «تومنه») — so the enclitic on the unit word itself is the trigger.
p4 arm (o): her repeat «آره، هر کمد ۵ میلیون …؛ همینو گفتم» ⇒ no second retract, page made no duplicate (probe s7) ✓.
probe s5/s7: retracts [old «۴ میلیون و ۵۰۰», new null] — NOTE: xP shows new=null for every retract too, so the probe field name does not carry the new value; NOT evidence of the parse failure (the evidence is the sys line itself).
```

RESULT: FAIL — S2 R35-D-30
