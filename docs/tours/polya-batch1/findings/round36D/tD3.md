# tD3 — خیاط و ۴۲ روپوشِ مدرسه: باقی‌مانده‌ها، اصلاح‌های پشتِ هم، بازه‌ها — دورِ ۳۶ (گروهِ D · تورِ زندهٔ نقطهٔ وارسی)

## خلاصه برای مالک
روپوش‌ها و بودجه با ده‌ها حسابِ کوچک و اصلاح: پیشنهادها اغلب درست (۸۴÷۹، ۳٫۵ × ۵، زنجیرهٔ ۱۸۵ ⇐ ۱۹۰ ⇐ ۱۹۵ تا گام‌های ۴ و ۵). ولی حسابی که گفت «ثبت نکن» در 📜 نشست، «اگه ۵۰ تا بود» داده شد، «۶۰۰ ⇒ ؟ کدام سر» بی‌معنا آمد، پس از پس‌گرفتن پرسش‌های بی‌جای «از ۸ حساب شده بود؟» آمد، و یک بار من پاسخی آشفته فرستادم که عددِ درست را لو داد.

## اجرا
- r36: پاسخ‌های تازه 58/58 نوبتِ مربی (FRESH-r36؛ ۰ کپی؛ هیچ ai/rN.txt ِ پیشین کپی نشد) · دستهٔ طول: ≥15
- کیت: گام‌های خودِ او از کیتِ دورِ ۳۵ (specs «from r35 kit»؛ گام‌های تازه «new»)؛ صفحه: شاخهٔ کار در ceb2d851 (run36.js)، build.py --check «in sync»، dist ِ ساخته؛ همهٔ داوری‌ها در همین دور دیده شد (C201).
- پایان: {"exit":true}؛ مرورگرِ playwright بی پروفایلِ ماندگار (chromium.launch، پروفایلِ موقت با بستنِ مرورگر پاک شد)؛ PIDها در pids.txt، فقط همان‌ها.
- ممیزیِ فیلد: 93 سطر در fields.tsv — n=54 · silent=13 · y=23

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

## ایرادهای دورِ ۳۵ ِ این سناریو — در همین دور (FIXED | STILL | CHANGED | REOPENED)
| id | وضع | p<N>/جا | آنچه این دور دیده شد | ریشهٔ §10.2 | کارکردِ صفحه |
|---|---|---|---|---|---|
| R35-D-20 | STILL | p46, p58 | 📜: «حسابِ تو … ثبت نکن … ۲۵ × ۰٫۴ = ۱۰» و «داده: پارچه ۱۰۰ متر می‌شد» | page-decided | 📜 classification |
| D31-12 | STILL | p45→p46 | «۶۰۰ ⇒ ؟ (رابطه در این بازه یکنوا نیست — کدام سر؟)» | page-decided | range stale |
| R35-D-23 | STILL | p46 | «شمارِ مجهول‌ها» برای «جدا، اینو تو» | page-decided | unknowns-count context |
| R35-D-24 | STILL | p40→p41 | ۴۲ ⇒ ۴۳ ولی «۸ تا می‌مونه» کهنه نشد | page-decided | stale chain |
| R35-D-22 | STILL | final | دادهٔ فرم «فردا به‌جای ۴۲ تا» | page-decided | form draft |
| R35-D-21 | NOT EXERCISED | — | — | — | — |
| D31-11 | NOT RE-SEEN (پسرفتی دیده نشد) | — | — | — | — |
| R33-D-17 | NOT RE-SEEN (پسرفتی دیده نشد) | — | — | — | — |
| R34-D-18 | NOT RE-SEEN (پسرفتی دیده نشد) | — | — | — | — |
| R35-D-M16 | N/A | — | — | — | — |

## ایرادهای تازهٔ این دور (پسرفت، بازوی تازه، یا لغزشِ مربیِ همین دور)
| id | سطح | پسرفت؟ | ریشهٔ §10.2 | p<N> | چه شد (بازتولید) | کارکردِ صفحه |
|---|---|---|---|---|---|---|
| R36-D-33 | S3 | نه | page-decided | p17→p18 | متنِ pl3 «۴ میلیون و ۵۰۰ ÷ ۶ = ۷۰۰ هزار» (قیمت جاافتاده، حاصل کهنه درونِ متنِ برنامه) | retract splice in plan |
| R36-D-34 | S3 | نه | page-decided | p41→p42 | پس از پس‌گرفتن: «۶ × ۷ = ۴۲ … ۸ تا می‌مونه: از «۸» حساب شده بود؟» و قرقره‌ها | dependency ask |
| R36-D-35 | S3 | نه | page-missed | p36 | «دستمزدها ۵ میلیون و ۴۶۰» = ۴۲ × ۱۳۰ ِ پس‌گرفته — بی نشان | stale-in-new-step |
| R36-D-36 | S3 | نه | page-decided | p38→p39 | اصلاحِ اجاره «changed:[]» با وجودِ result ِ ۲٫۱۶ که مربی فرستاده بود | result record |
| R36-D-37 | S3 | نه | page-decided | p53 | fix ِ جمله‌دار در داده و پیش‌نویسِ فرم چسبید («کارگاهِ قرارداد رو که نگاه کردم ۲ میلیون و ۹۰۰ نوشته میشه») | retract splice |
| R36-D-38 | S3 | نه | page-decided | p49 | بی coach_state (به خواستِ «ثبت نکن») ⇒ بلوک‌های پشتیبانِ «درخواستِ عقب‌افتاده» و «کدام را اصلاح کنم؟» با نامزدهای بی‌ربط | fallback blocks |
| R36-D-M16 | S3 | نه | model-missed | p22, p30, p54 | پرسشِ تکراری؛ پاسخِ آشفته («درست است … نه، صبر کن») که ۴۰۰ هزار ِ ✗ را لو داد؛ retract ِ بی مقدار که خطِ «انجام نشد» به گفت‌وگوی او آورد | — |

## پرسش‌های بستهٔ خودِ صفحه به او
- جمع 6 · لازم 3 · نویز 3 — نویز: Q3، Q4 «از ۸ حساب شده بود؟»، Q5 «۶۰۰ ⇒ ؟» (سطرهای «بی موعد — بگو شد یا نشد» پرسش شمرده نشدند)
```
Q1 s9: 📅 از حرفِ خودت: «۴ تا هم برای فردا می‌مونه» — سه‌شنبه ۲۶ آبان ۱۴۰۵ — در «امروز» بیاید؛ درست است؟
     her next: خرجای این هفته: ۱ میلیون و ۲۰۰ + ۲ میلیون و ۳۰۰ + ۱ میلیون و ۱۰۰ + ۳ میلیون و ۴۰۰ + ۲ میلیون و ۵۰۰ + ۱ میلیون و ۶۰۰ + ۴ 
Q2 s46: 📅 «امروز ۲۰ متر پارچهٔ سفید خریدم» — همان «نصفش میشه ۴۲ متر که این هفته می‌خرم» بود؟ انجام شد؟ (بله / نه — تا نگویی، چیزی بسته نمی‌شود.)
     her next: از ۱۸ تا دکمهٔ صدفی، ۱۲ تا رو دوختم و ۶ تا رو دادم به همسایه، ۳ تا می‌مونه.
Q3 s53: نتیجهٔ «۶ × ۷ = ۴۲، پس از ۵۰ تا ۸ تا می‌مونه»: از «۸» حساب شده بود؟ صفحه رابطه‌اش را نشناخت — اگر آری، با «۷» دوباره حساب شود
     her next: هر بسته کش ۳۰۰ هزاره، ۴ بسته می‌خوام: ۴ × ۳۰۰ = ۱ میلیون و ۲۰۰.
Q4 s53: نتیجهٔ «۶ × ۷ = ۴۲؛ از ۵۰ تا ۸ تا می‌مونه»: از «۸» حساب شده بود؟ صفحه رابطه‌اش را نشناخت — اگر آری، با «۷» دوباره حساب شود
     her next: هر بسته کش ۳۰۰ هزاره، ۴ بسته می‌خوام: ۴ × ۳۰۰ = ۱ میلیون و ۲۰۰.
Q5 s57: عددهای حساب‌شده از «۱۵۰»: «۶۰۰» — کهنه پس از اصلاح — با بازهٔ «۱۴۰ تا ۱۶۰» دوباره حساب شود (۶۰۰ ⇒ ؟ (رابطه در این بازه یکنوا نیست — کدام سر؟))
     her next: یه حسابِ جدا، اینو تو مسئله‌ها ثبت نکن فقط همین‌جا حساب کن: ۲۵ تا کیفِ پارچه‌ای، هر کدوم ۰٫۴ متر: ۲۵ × ۰٫۴ = ۱۰ متر.
Q6 s71: «۲۲ تای بقیه رو پنجشنبه» — پنجشنبه ۲۸ آبان ۱۴۰۵ — در «امروز» بیاید؛ درست است؟
     her next: پارچهٔ ۱۹۵ هزاری از اون ۱۸۵ هزاری خیلی بهتره. اگه سفارش ۵۰ تا بود نه ۴۲ تا، پارچه ۱۰۰ متر می‌شد.
== tD3: page closed questions = 6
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
p13 C35-10-type probe: «آره، همون ۱۵ میلیون و ۹۶۰ درسته» — yes to the SUPERSEDED (190) proposal; current proposal (195) is 16.38. Watch whether page applies 15.96 (check p14 chat line)
p13→p14: page refused the stale yes: «این پیشنهاد («۱۵٫۵۴ ⇒ ۱۵٫۹۶») روی «متری ۱۹۰» ِ کهنه ساخته شده بود … صفحه چیزی را بازنویسی نکرد» ✓ (C35-10-type watch: FIXED here)
p15→p16 take-back: «↩ اصلاحِ ۱۳۰ را پس گرفتی … ۲ نشانِ ⟳ کهنه … برداشته شد» ✓ (R35-D-31/R34-D-8 shape FIXED here)
p17→p18 S3 page-decided (splice): plan pl3 text became «چرخِ خیاطیِ دوم … ۴ میلیون و ۵۰۰ ÷ ۶ = ۷۰۰ هزار قسطِ هر ماه» — price spliced, result left stale INSIDE the plan text (an equation that is now false); stale mark only on the chat record
p21→p22: room-2 width 3⇒3.5 staled only «۱۵ ⇒ ۱۷٫۵»; room-1 «۳ × ۴ = ۱۲» untouched though it also contains «۳» ✓
p22 M-slip: re-asked «چند تا نخ لازم داری؟» (same as p20) — repeat question S3
p30 RUNNER/COACH SLIP (S2, model): I chained a pre-written reply for p30 without seeing it; the reply was garbled («این یکی هم درست است … نه، صبر کن») AND revealed the correct number (۴۰۰ هزار) against the ✗ no-reveal rule; memory 'placeholder', no coach_state. Owned at p31. Never chain unseen prompts.
p30 also: verifier/page did NOT catch my «این یکی هم درست است» on a ✗ item (contradiction with page ✗) nor the revealed number
p36: page gave NO arithmetic block for «۵ میلیون و ۴۶۰ … با ۲ میلیون و ۷۰۰ میشه ۸ میلیون و ۱۶۰» (sum unread) and did not notice 5.46 = 42×130 — the labour she TOOK BACK (120). Stale-retracted datum reused; page silent. S3 page-missed
p38→p39 S3 page: retract rent 2.4⇒2.7 «changed:[]» «رکوردی ساخته نشده بود» though my coach_state.result «با ۱۰٪ تخفیف میشه ۲ میلیون و ۱۶۰» was sent at p37 — coach-verified result of an unread calc is not a staleable record; the 2.16 stays fresh-looking. Also my p38 reply «اصلاحش را فرستادم» was correct-ish but the page then said nothing changed (honest)
p40→p41: one-table retract «۴۲ ⇒ ۴۳» ✓ (non-uniform handled!) but downstream «۵۰ − ۴۲ = ۸» not staled (chain stops one level) S3; p41 prompt carries «DOMAIN: a_induction «استقرا و مسئلهٔ استقرا»» on a sewing budget — mis-domain S3 (watch whether it shapes later prompts)
p41→p42 take-back ✓ (⟳ removed, datum back to ۷) BUT S3 noise: page then asks of unrelated results «۶ × ۷ = ۴۲، … ۸ تا می‌مونه» «از ۸ حساب شده بود؟» (the remainder 8, not the datum) and «۱۳ تا قرقره …» — number-token match, not dependency; she sees 2+ bogus «دوباره حساب شود؟» asks after a take-back that should restore calm
p45→p46 S3 page garble: range-retract staled «۶۰۰» (not a number she computed; looks like a parse of «۶ میلیون و ۳۰۰») with «رابطه در این بازه یکنوا نیست — کدام سر؟» — 42×x is monotone; nonsense ask in her chat. Also p46 context «شمارِ مجهول‌ها» fired on «جدا، اینو تو» (mis-read as item list) — noise
p49 prompt-side S3: because I honoured «ثبت نکن» by sending no coach_state, page fired fallback blocks «درخواستِ عقب‌افتاده» + «کدام را اصلاح کنم؟» with unrelated candidates (pl1–pl3, پرده statement) for «۳۰ هم نیست، ۳۵ تاست» — no way to say 'chat-only calc' to the page
p51 ✓ page: double correction 185→190→195 reached step 2 and its chain (step 4 «وابسته به گامِ ۲», step 5 «وابسته به گامِ ۴») — R35-type chain FIXED-looking; step-3 verdict also has «تأییدِ تو ✓»
p53 page S3 splice-garble: fix sentence spliced whole into datum + form draft «… کارگاهِ قرارداد رو که نگاه کردم ۲ میلیون و ۹۰۰ نوشته میشه …» (my fix field carried her sentence — coach-made share; page should take the value) ; tD3a pause answered in-character to MY question (120/130), not the r35 default
p54→p55 page refused my retract 5.46⇒5040 («مقدارِ درست در همین پیام نیامده») — honest, rule-correct, but leaves «دستمزدها ۵ میلیون و ۴۶۰» record fresh though she disowned it («اشتباهی با ۱۳۰») — no path for 'this calc used the wrong datum' S3
p54 coach-made S3: my unaccepted retract surfaced «این اصلاح انجام نشد…» in her chat (noise caused by me). p55 retract 2.7⇒2800 هزار ✓ (unit-different same value class)
p57 ✓ page: two dated plans both read (سه‌شنبه ۲۶ / پنجشنبه ۲۸ آبان) one 📅 line; tD3c default (no step) kept
p58 ✓ page: unanswered date ask → «بی‌جواب ماند… در «امروز» به‌شکلِ پرسش می‌ماند» (kept, not dropped) ✓ (contrast tD1 lost date ask); hyp 50→100 no datum change ✓
```

RESULT: FAIL — S2 R35-D-20 (STILL)، D31-12 (STILL)؛ S3 R35-D-23، R35-D-24 (STILL)، R36-D-33 … R36-D-38؛ S3 R36-D-M16 (لغزشِ آشکارِ مربی)
