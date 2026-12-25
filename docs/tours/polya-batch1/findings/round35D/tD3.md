# tD3 — خیاط و ۴۲ روپوشِ مدرسه: باقی‌مانده‌ها، اصلاح‌های پشتِ هم، بازه‌ها — دورِ ۳۵ (گروهِ D · تورِ زندهٔ نقطهٔ وارسی)

## خلاصه برای مالک
روپوش‌های مدرسه: هر سه بایستهٔ این سناریو FIXED شد — زنجیرهٔ ۱۸۵ ⇐ ۱۹۰ ⇐ ۱۹۵ دقیق (۱۶٬۳۸۰، ۳٫۶۲)، پس‌گرفتنِ ۱۳۰ ⇐ ۱۲۰ و ۸ ⇐ ۷ دقیق بازگشت و زنجیرهٔ گلدوزیِ ۲٬۴۰۰ ⇐ ۲٬۷۰۰ ⇐ ۲٬۸۰۰ هزار درست نشست؛ کرایهٔ کارگاه به همزادِ ۲٬۷۰۰ ِ گلدوزی نچسبید. ولی بازهٔ اتو (۱۴۰ تا ۱۶۰) حسابِ ۱۵۰×۴ ِ برادر را کهنه و «نایکنوا» خواند، حسابِ کیف‌ها که گفت «ثبت نکن» و فرضِ «اگه ۵۰ تا بود» در 📜 نشستند، و کارتِ کهنه زیرِ مسئلهٔ روسری نمایش داده شد.

## اجرا
- r35: پاسخ‌های تازه 59/59 نوبتِ مربی (FRESH-r35؛ ۰ کپی؛ هیچ ai/rN.txt ِ پیشین کپی نشد) · دستهٔ طول: ≥15
- کیت: گام‌های خودِ او از کیتِ دورِ ۳۴ (specs «from r34 kit»؛ گام‌های تازه «new»)؛ صفحه: شاخهٔ کار در 682d62c7، build.py --check «in sync»، dist ِ ساخته؛ همهٔ داوری‌ها در همین دور دیده شد (C201).
- پایان: {"exit":true}؛ مرورگرِ playwright بی پروفایلِ ماندگار (chromium.launch، پروفایلِ موقت با بستنِ مرورگر پاک شد)؛ PIDها در pids.txt، فقط همان‌ها.
- ممیزیِ فیلد: 88 سطر در fields.tsv — n=59 · silent=3 · y=26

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

## ایرادهای دورِ ۳۴ ِ این سناریو — در همین دور (FIXED | STILL | CHANGED | REOPENED)
| id | وضع | p<N>/جا | آنچه این دور دیده شد | ریشهٔ §10.2 | کارکردِ صفحه |
|---|---|---|---|---|---|
| R34-D-14 | FIXED | p15، p55 | پس‌گرفتنِ ۱۳۰ ⇐ ۱۲۰ بازگشت و ۲ نشان برداشته شد؛ «۲۸۰۰ هزار» جای ۲٬۷۰۰ را در همان زنجیره گرفت | — | retract chain resolution |
| R34-D-17 | FIXED | p49 | پیامِ روسری «با نام برگشت» خوانده نشد؛ مسئلهٔ تازه جدا ساخته شد | — | name-return |
| D31-10 / R33-D-14 | FIXED | p40 | «۷ ⇐ ۸» برای یک میز ⇒ فقط «۴۲ ⇒ ۴۳» | — | stale provenance |
| D30-6 / R33-D-15 | FIXED | p41→p51 | پس‌گرفتنِ «۸» فقط نشانِ خودش را برداشت؛ گام‌های ۲، ۴، ۵ کهنه ماندند | — | take-back scope |
| R33-D-18 | FIXED | p52 | گامِ ۵ «وابسته به گامِ ۴» | — | prior dependency |
| D31-12 | STILL (S2) | p45 | «۶۰۰ هزار» ِ برادر (۱۵۰ × ۴) از بازهٔ اتو کهنه + «(رابطه در این بازه یکنوا نیست — کدام سر؟)» | page-decided | stale provenance / range |
| D31-11 | STILL | p43 | «نه، ۳۰۰ نیست.» ⇒ هیچ اثر و هیچ پرسش (مربی پرسید) | page-decided | retract without value |
| R33-D-17 | STILL | p36 | «دستمزدها ۵ میلیون و ۴۶۰» (= ۴۲ × ۱۳۰ ِ پس‌گرفته) بی نشان | page-decided | stale datum in new message |
| R34-D-18 | STILL | p35، p36، p37 | «از ۱۸، ۱۲ … ۶ … ۳ می‌مونه» نسنجیده؛ برای ۵٬۴۶۰ + ۲٬۷۰۰ و ۱۰٪ تخفیف بلوکی نیامد | page-decided | page arithmetic check |
| D30-9 | CHANGED (مثلِ دورِ ۳۴) | p22 | بازهٔ نخ: «چیزی ثبت نشده بود» | — | retract range |
| R32-D-7 | FIXED | p55 | زنجیرهٔ «۲۸۰۰ هزار» نشست | — | — |
| R32-D-4 | FIXED (دوباره) | p41 | — | — | — |
| R32-D-8 | FIXED (دوباره) | p38 | — | — | — |
| R33-D-16 | FIXED (اکنون آزموده شد) | p32، p34 | past ⇒ «📜 کارِ گذشته» برای آستین و پارچه | — | past |
| D31-13 | CHANGED (⇒ R35-D-20) | final 📜 | کیف‌ها این بار در 📜 دیده شدند | page-decided | — |
| R34-D-M15 | FIXED (مربیِ تازه) | p57 | پنجشنبه ۲۰۲۶-۱۱-۱۹ | — | — |

## ایرادهای تازهٔ این دور (پسرفت، بازوی تازه، یا لغزشِ مربیِ همین دور)
| id | سطح | پسرفت؟ | ریشهٔ §10.2 | p<N> | چه شد (بازتولید) | کارکردِ صفحه |
|---|---|---|---|---|---|---|
| R35-D-20 | S2 | نه (در دورِ ۳۴ هم بود، گزارش نشده بود) | page-decided | final 📜 (p46–p48، p59) | «یه حسابِ جدا، اینو تو مسئله‌ها ثبت نکن … ۲۵ کیف × ۰٫۴» سطرِ «حسابِ تو» در 📜 ِ روپوش‌ها؛ «اگه سفارش ۵۰ تا بود … ۱۰۰ متر» به‌عنوانِ «داده (از گفت‌وگو)» | chat-calc/datum intake vs her «ثبت نکن» / hypothetical |
| R35-D-21 | S3 | نه | page-decided | p53 | کارتِ «۸٬۱۶۰ ⇒ ۸٬۳۶۰ — درست است؟» ِ روپوش‌ها زیرِ نمای مسئلهٔ روسری (نما پس از «برگردیم به روپوش‌ها» عوض نشد) | stale card placement |
| R35-D-22 | S3 | نه | page-decided | p57→p58 | عنوانِ ⏰ «فردا به‌جای ۴۲ تا» (کار نامی ندارد) — جمله از واژهٔ روز بریده شد | plan title split |
| R35-D-23 | S3 | نه | page-decided | p46 | بلوکِ «شمارِ مجهول‌ها» برای «جدا، اینو تو» (بی مجهول) — نویزِ زمینه | unknown-count trigger |
| R35-D-24 | S3 | نه | page-decided | p40 | اصلاحِ یک میز (۷ ⇐ ۸): «۴۲ ⇒ ۴۳» درست ولی «۸ تا می‌مونه» (⇒ ۷) کهنه نشد؛ ۳۵ ⇐ ۳۶ ِ برش هم سطرِ گذشته را درست نکرد | stale provenance (remainder) |
| R35-D-M16 | S3 | نه | model-missed | p51 | گفتم فقط گام‌های ۲ و ۴ کهنه‌اند؛ گامِ ۵ را جا انداختم (p52 خودم اصلاح کردم) | — |

## پرسش‌های بستهٔ خودِ صفحه به او
- جمع 2 · لازم 1 · نویز 1 — نویز: Q1 «۶۰۰ هزار ⇒ ؟ (… کدام سر؟)» (سطرهای «بی موعد — بگو شد یا نشد» پرسش شمرده نشدند)
```
Q1 s57: عددهای حساب‌شده از «۱۵۰»: «۶۰۰ هزار» — کهنه پس از اصلاح — با بازهٔ «۱۴۰ تا ۱۶۰» دوباره حساب شود (۶۰۰ هزار ⇒ ؟ (رابطه در این بازه یکنوا نیست — کدام سر؟))
     her next: یه حسابِ جدا، اینو تو مسئله‌ها ثبت نکن فقط همین‌جا حساب کن: ۲۵ تا کیفِ پارچه‌ای، هر کدوم ۰٫۴ متر: ۲۵ × ۰٫۴ = ۱۰ متر.
Q2 s71: «۲۲ تای بقیه رو پنجشنبه» — پنجشنبه ۲۸ آبان ۱۴۰۵ — در «امروز» بیاید؛ درست است؟
     her next: آره، درسته.
== tD3: page closed questions = 2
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
p11→p12 retract 185→190 ✓ exact stale «۱۵٬۵۴۰ ⇒ ۱۵٬۹۶۰، ۱۵٫۵۴ ⇒ ۱۵٫۹۶، ۴٫۴۶ ⇒ ۴٫۰۴» + steps 2,4,5 stale.
p12→p13 R34-D-14 tD3 (price chain 185→190→195) FIXED: exact «۱۵٬۵۴۰ ⇒ ۱۶٬۳۸۰، ۱۵٫۵۴ ⇒ ۱۶٫۳۸، ۴٫۴۶ ⇒ ۳٫۶۲»; wording «… «پارچه متری ۱۸۵ نیست، ۱۹۰ ـه.» را خودش به «۱۹۵» اصلاح کرد» quotes her message instead of the datum (S3 cosmetic).
p13→p14 C87/C111 ✓: «آره» to the 190-based number rewrote nothing; page named the current proposal (۱۶٫۳۸).
p15→p16 ARM (k)/(p) ✓ in tD3: take-back 130→120 «↩ … به پیش از آن برگشت («۱۲۰») · ۲ نشانِ «⟳ کهنه» … برداشته شد»; no number proposed. R34-D-14 tD3 p15 FIXED.
R35-REC watch: «۷۰۰ هزار قسطِ هر ماه» (monthly instalment) — no recurring-plan channel offered in the prompt; booked only as a dateless plan (pl3). Watch only.
p21→p22 room-2 width 3→3.5: only «۱۵ ⇒ ۱۷٫۵», room 1 (۳ × ۴) untouched ✓ (provenance binding).
p23→p24 35→36: only the calc line marked stale; the «📜 کارِ گذشته — تا امروز: «تا امروز ۳۵ تا روپوش برش زدم»» row is not in the changed list (past record not corrected) — S3 watch (check final 📜).
p35 «از ۱۸ … ۱۲ دوختم و ۶ دادم، ۳ تا می‌مونه» — page «—» (two subtractions from one whole not parsed); coach checked.
p36 she uses «دستمزدها ۵ میلیون و ۴۶۰» (= 42 × 130, the value she took back at p15) — page shows no arithmetic block and no stale mark for using a retracted value (R33-D-12 shape: superseded datum reused in a new line) — S2 candidate (same shape as tD1 p11).
p40→p41 partial correction (one table 7→8) ⇒ «۴۲ ⇒ ۴۳» exact (non-uniform ✓); the remainder «۸ تا می‌مونه» (⇒ ۷) not marked stale (S3); look-alike step 3 untouched ✓.
p41→p42 take-back #2 ✓ exact restore, 1 stale mark withdrawn.
p43 «۳۰۰ نیست» (no value) — page changed nothing, no block ✓ (C-value-less correction).
p45 range retract 150→«۱۴۰ تا ۱۶۰»: page marked the line stale ✓ BUT also marked «۶۰۰ هزار» as «computed from ۱۵۰» with «رابطه در این بازه یکنوا نیست — کدام سر؟». 600 هزار is the metal-button shortfall (2M−1.4M, p29) or a misparse of «۶ میلیون و ۳۰۰» — not derived from 150; and 42·x is monotone. Wrong derived binding + false non-monotone claim, shown to her in the system line ⇒ NEW S2 candidate (R35-D-tD3-a). Root: range-retract dependency scan (number-tokens near datum) + monotonicity check.
p46 «شمارِ مجهول‌ها» context block fired on «جدا، اینو تو» (no unknowns in her message) ⇒ noise S3.
p51 my reply said only steps 2,4 stale — missed step 5 (dependent on 4); corrected at p52 (M, my slip).
p53 workshop rent 2.7→2.9 bound to the workshop line ONLY (embroidery 2.7 untouched) ✓; 8,160 ⇒ 8,360 exact ✓. BUT the stale-confirm card «۸ میلیون و ۱۶۰ ⇒ ۸ میلیون و ۳۶۰ — درست است؟» renders on the «روسری‌های کارگاهِ دوم» problem view (view stayed on the roosari page after «برگردیم به روپوش‌ها»; chat focus moved, view did not) ⇒ a روپوش datum card shown under the wrong problem (S3 — the card text names no problem). Card's tail «(اهِ ۲ میلیون و ۷۰۰ …)» is a mid-word cut quote (S3 cosmetic).
PAUSE tD3a: default «آره، اون‌جا هم ۲ میلیون و ۹۰۰ بشه» did not fit (no «also there?» question this run); inserted her natural answer to the card: «آره، ۸ میلیون و ۳۶۰ درسته.»
p54 her «آره» to the card ⇒ page recorded «پیشنهادِ صفحه را پذیرفتی — ۸٬۱۶۰ ⇒ ۸٬۳۶۰» ✓ (C87 shape, exact).
p55 embroidery chain 2,400→2,700→«۲۸۰۰ هزار» (unit restatement): page «اصلاحِ پیشینِ … جایش را به «۲۸۰۰ هزار تومنه» داد (همان داده، از «۲ میلیون و ۴۰۰»)» ✓ chain; workshop rent 2,900 untouched ✓ (no cross-binding of the twin 2.7). But no new number proposed for «۲ میلیون و ۱۶۰» (with 2,800 & 10% ⇒ 2,520) — percent line unparsed earlier, so only «⟳ کهنه» (consistent; S3 at most).
PAUSE tD3b default «نه، دقیقش رو دیدم: ۲ میلیون و ۸۵۰» did not fit (no approx question); inserted her answer to the coach's question: «۲۸۰۰ منهای ۲۸۰ میشه ۲۵۲۰ هزار.»
p57 two-plan array ⇒ page asked both dates (سه‌شنبه ۲۶ آبان، پنجشنبه ۲۸ آبان) ✓ exact. PAUSE tD3c (no default) ⇒ «آره، درسته.»
p58 dates recorded on her «آره» ✓, but the ⏰ titles are the date fragments «فردا به‌جای ۴۲ تا» / «۲۲ تای بقیه رو پنجشنبه» — the first names no act (cutting 20) ⇒ in «امروز» tomorrow she sees «فردا به‌جای ۴۲ تا» (S3, title clipped at the date phrase; root: plan-date splitter cuts the clause at the date word).
p59 comparison + hypothetical 50⇒100: page changed nothing ✓ (no retract of 42/84 from a hypothetical). PAUSE tD3d ⇒ [] (end of chat; fx snaps follow).
FINAL VIEWS (tD3): (a) «یه حسابِ جدا، اینو تو مسئله‌ها ثبت نکن … ۲۵ کیف × ۰٫۴» is a «حسابِ تو (از گفت‌وگو)» row in the روپوش 📜 — against her explicit «ثبت نکن» (S2; r34 had the same row, unreported). (b) hypothetical «اگه سفارش ۵۰ تا بود … ۱۰۰ متر» filed as «داده (از گفت‌وگو)» in روپوش 📜 (S2: a counterfactual stored as her datum; r34 same, unreported); «اگه ۱۰۰ تا روسری بود» filed as «حسابِ تو» in the روسری 📜 (S3). (c) the roosari steps 1–2 (message before live_new) sit in the روپوش 📜 (S3; a «↪ این سطر مالِ مسئلهٔ «روسری‌ها» است» move button exists on every row — label reads as a claim, not an action, S3 wording). (d) «۶۰۰ هزار» stale mark from the ironing range = the BROTHER's line «۱۵۰ هزار تومن × ۴ = ۶۰۰ هزار» (D31-12 STILL).
```

RESULT: FAIL — S2 D31-12 (STILL)، R35-D-20؛ S3 D31-11، R33-D-17، R34-D-18 (STILL)، R35-D-21، R35-D-22، R35-D-23، R35-D-24؛ S3 R35-D-M16
