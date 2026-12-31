---
title: "بک‌تستِ پیوسته برای یک داورِ قاعده‌محور — مادهٔ همیشه‌تازه، تأییدِ برون‌نمونه، یافته با سرانجام"
tags: ["backtest", "validation", "rules-engine", "methodology", "ai-as-builder", "routines"]
topic_canonical: "continuous-backtest-for-a-rule-based-judge"
source:
  type: "claude-code-task"
  origin: "claude-code"
  imported_at: "2026-10-13T18:30:00Z"
created_at: "2026-10-13T18:30:00Z"
updated_at: "2026-12-30T00:00:00Z"
merged_from: []
---

# Continuous backtest for a rule-based judge

## 🎯 چالش / Challenge
یک «داورِ» قاعده‌محور (قاعده‌ها از یک متنِ مرجع) با «بک‌تستِ دوره‌ای» آزموده می‌شد که سه ایراد داشت و در نتیجه «تمام‌شده» به نظر
می‌رسید: (۱) فقط وقتی کاربر صفحه را باز می‌کرد اجرا می‌شد؛ (۲) سناریوهای «تازه» از حلِ شرطِ خودِ قاعده‌ها ساخته می‌شدند — دوری (قاعده
خودش را می‌آزمود) و ته‌کشنده؛ (۳) نتیجهٔ هر سناریو، علتِ خطا و سرانجامِ اصلاح جایی ثبت نمی‌شد ⇒ هر بار همان عددهای «همه سبز».

## 💡 راه‌حل / Solution
مفهومِ یک بک‌تستِ مالیِ خوب را انتزاع کن، نه شکلش را:
1. **ساختار ثابت و نسخه‌دار** (قاعده‌ها، ایستگاه‌ها، سقف‌ها)؛ تغییرش فقط با تصمیمِ صاحب‌کار، با «اثرِ انگشت».
2. **مادهٔ همیشه‌تازه و بی‌تکرار**: پیکره‌ای در git که هر دور وقایعِ واقعیِ مستند (با منبع) و سناریوهای انتزاعیِ **هم‌ساختارِ یک واقعهٔ واقعی** (نه از روی قاعده‌ها) به آن افزوده می‌شود؛ ردِ تکراری با امضای محتوا؛ گردآوری **هدف‌گرفته به شکاف‌های پوشش** (قاعده‌های نیازموده، حوزه‌های کم‌شمار).
3. **دو آزمونِ جدا روی هر واقعه**: سلامت (واقعهٔ واقعاً سالم نباید پرچم بخورد — «هشدارِ کاذب» نقصِ سامانه است) و تشخیص (شکست دیده شود، در جای درست).
4. **هوش مصنوعی فقط سازنده**: گردآورنده برچسب می‌نویسد؛ **رمزگذارِ کورِ جدا** ویژگی‌ها را بی‌دیدنِ برچسب؛ داوری قطعی و بی‌AI.
5. **هر نقص یک «یافته» با چرخه**: باز ⇒ علت (از فهرستِ بسته: خطای منبع/بدفهمیِ سازنده/رمزگذاری/برچسب/خلأ…) با نقل ⇒ اصلاحِ سازنده یا **پیشنهاد** به صاحب‌کار ⇒ «اصلاح‌شده» ⇒ **«تأییدشده» فقط وقتی ≥N واقعهٔ افزوده‌شده پس از اصلاح، همه درست** (برون‌نمونه)؛ اصلاحی که موردِ خودش را درست نکند ⇒ دوباره باز.
6. **کنترل‌ها در هر دور**: برچسبِ جابه‌جا (توافق باید فرو بریزد — وگرنه آزمون کور است) و خطای کاشته (باید دیده شود).
7. **اجرای خودکار** با یک روتین که دستورش در فایلِ نسخه‌دارِ مخزن است؛ تصمیم‌های صاحب‌کار در UI ذخیره و از راهِ یک endpoint ِ **فقط‌خواندنی و باریک** به روتین می‌رسد.
8. **خروجیِ ماندگار**: دفترِ دورها، یافته‌ها، حکمِ هر واقعه، و یک «سندِ متقن» که هر بخشِ منبع را با وضعِ آزموده‌شدنش نشان می‌دهد.

## 🧪 نمونه کد (Anonymized)
```js
// هر واقعه
if (truth.ok && !res.healthy) kind = "health_alarm";       // سالم ولی پرچم خورد
else if (!truth.ok && res.healthy) kind = "missed";
else if (!truth.ok && !located) kind = "mislocated";
// بستنِ یافته فقط با مادهٔ تازه
const fresh = cases.filter(c => c.round > fix.round && touches(c, finding.rules));
if (fresh.length >= 3 && fresh.every(ok)) finding.status = "verified";
```

## ⚠️ نکات حیاتی / Pitfalls
- سناریوی ساخته از خودِ قاعده‌ها آزمونِ **پیاده‌سازی** است، نه آزمونِ **درستی**؛ به‌تنهایی دوری است و فضایش ته می‌کشد.
- «همه سبز» با مادهٔ ثابت یعنی هیچ؛ عددِ دورِ دوم باید از مادهٔ تازه بیاید.
- برای «قبول‌شدن» عددی را (اطمینان، سقف) دست‌کاری نکن؛ تخمینِ لازمِ سازنده را در کد علامت بزن.
- گاردهای «بایت‌به‌بایت» ِ کارهای قبلی جلوی اصلاحِ مستند را می‌گیرند — مسیرِ مجازِ تغییر را در خودِ گارد بنویس.
- AI ِ خودکار در پیکره یعنی صاحب‌کار باید بتواند هر واقعه را **رد** کند (علامتِ excluded، نه حذف).

## 🔁 چطور در جای دیگر اعمال کنیم / How to Apply Elsewhere
- [ ] ساختار را از ماده جدا کن؛ ماده را در git با امضای محتوا نگه دار.
- [ ] هر دور: شکاف‌های پوشش ⇒ گردآوریِ هدف‌دار ⇒ رمزگذاریِ کور ⇒ اجرای قطعی ⇒ یافته‌ها ⇒ اصلاح/پیشنهاد ⇒ اجرای دوباره.
- [ ] آزمونِ سلامت (مثبت‌های واقعی) را به اندازهٔ آزمونِ تشخیص جدی بگیر.
- [ ] تأیید فقط برون‌نمونه؛ کنترلِ منفی/مثبت هر دور.
- [ ] تصمیم‌های ساختاری فقط با صاحب‌کار؛ endpoint ِ خواندنِ تصمیم‌ها باریک و فقط‌خواندنی.

## 🔗 References
- مرتبط: owner-supplied-content-not-builder-samples

## Update 2026-10-13
- پیکرهٔ بک‌تستی که برای آزمودنِ قاعده‌ها گزینش شده، برای **برازشِ عددها** (وزن/سقف) معتبر نیست: نسبت‌هایش به گزینش بسته‌اند. سنجشِ مقدارهای پایه
  فقط روی واقعه‌های علامت‌خورده `sample: "unselected"` و با آستانهٔ کفایت؛ اثرِ هر جایگزینیِ مبنایی هر دور در حافظه سنجیده و به‌صورتِ پیشنهاد
  نوشته می‌شود. ر.ک. `experiences/grounding-confidence-numbers-in-axioms.md`.

## Update 2026-10-14
- **نقشهٔ قلمرو + پیشرفتِ شاهددار:** برای «گسترشِ خودکار»، اول نقشهٔ کاملِ حوزه را از چند فهرستِ مستقل بساز، بعد پیشرفتِ هر حوزه را گام‌به‌گام با شاهدی تعریف کن که ابزار قطعی بسنجد (منبع، گزاره، رده‌بندی، قاعده، تثبیت با دادهٔ تازه)؛ گامِ آخر را فقط ابزار بدهد.
- **ناظرِ ناظر بی روتینِ تازه:** زیرعاملِ جدا در پایانِ همان اجرا، پیش از پوش؛ نبودنش را دفترِ دورِ بعد هشدار دهد. «کمیت کم شود نه کیفیت».
- **عاملِ صادق ممکن است کار را رها کند به‌جای جعل** — درست است، ولی دستور باید راهِ عملیِ وارسی‌پذیر بدهد (این‌جا: پروژه‌های تکرارِ نظام‌مند به‌عنوانِ قابِ آماده).

## Update 2026-10-15 — رمزگذاریِ دوباره بی خراب‌کردن: دو رمزگذارِ کور، بازبین، و نگهبانِ پایه
- **مسئله:** ویژگیِ تازه به داور افزوده شد ولی پیکرهٔ قدیمی آن را نداشت، پس قاعدهٔ تازه هرگز آزموده نمی‌شد. پرکردنِ دستیِ آن هم سوگیرِ سرانجام بود.
- **راه:**
  - دو رمزگذارِ کورِ جدا که فقط متنِ ادعا را می‌بینند، نه برچسب را.
  - ادغامِ ماشینی: هم‌رأی ⇒ نامزد؛ ناهم‌رأی ⇒ داوری.
  - بازبینِ مستقل روی همهٔ نامزدها.
  - فقط خانهٔ خالی پر می‌شود (مقدارِ موجود هرگز بازنویسی نمی‌شود)، با دفترِ منشأ برای هر مقدار.
  - اجرای در حافظه روی کلِ پیکره، و برگرداندنِ هر رمزی که حکمِ درستی را خراب کند. این برگشت‌ها خودشان یافته‌اند: نشان می‌دهند کدام قاعده/پایه سالم را پرچم می‌زند.
- **دامِ پنهان:** پرکردنِ ویژگی روی اعضای یک قابِ سنجش می‌تواند آن‌ها را در `select` ِ یک پایهٔ دیگر بیندازد، و عددِ پایه بی‌صدا جابه‌جا شود. اگر select شرطِ جمعیت ندارد، نرخِ یک جمعیت به همه سرایت می‌کند. پس پس از هر رمزگذاریِ دوبارهٔ قاب، تفاوتِ همهٔ پایه‌ها را پیش و پس بسنج.
- **وقتی ابزارِ زیرعامل نیست:** هر رمزگذار/بازبین یک نشستِ جدا با ورودیِ کور (بی مخزن). ورودی و خروجی از کانالی خصوصی رد و بدل می‌شود که فقط همان را حمل کند.
- **چطور جای دیگر:** هر داورِ قاعده‌محوری که طرحِ ویژگی‌اش رشد می‌کند، به همین «رمزگذاریِ دوبارهٔ کور + نگهبانِ ۰ حکمِ خراب + نگهبانِ تفاوتِ پایه» نیاز دارد.


## Update 2026-10-15 — «ضعیف‌ترین حلقه» یا «آمیزه»؟ تعریفِ سقف پیش از عدد / Weakest link vs mixture: define the ceiling before the number
- **چالش:** دو قاعدهٔ هم‌الگو با دو مدلِ ناسازگار کنارِ هم بودند: «مقدمهٔ کاذب ⇒ ½» (استدلال بی‌اثر، نتیجه لزوماً کاذب نیست) و «مقدمهٔ ثابت‌نشده ⇒ ½» (ضعیف‌ترین حلقه). دومی بی‌صدا فرض می‌کرد «اگر مقدمه نادرست باشد، نتیجه کاذب است».
- **راه‌حل:** سقف را اول تعریف کن: «زبرینِ احتمالی که خودِ این راه توجیه می‌کند». سپس هر شرط را بپرس که *شرطِ صدقِ تصدیق* است یا *شرطِ نیروی راه*. اولی ⇒ ضعیف‌ترین حلقه؛ دومی ⇒ احتمالِ کل: q·r + (1−q)·½. یک ویژگیِ رمزگذاری («تصدیق دربارهٔ خودِ راه است؟») دو حالت را جدا می‌کند.
- **نکته‌های حیاتی:** (۱) «بی‌داده ⇒ ½» فقط برای رده‌ای درست است که تعریفش دلیلی به هیچ سو نیست؛ «منبعِ معتبر» بی‌داده فقط «کمتر از یقین» است. (۲) کمینهٔ سقف‌ها وقتی دو شرطِ راه با r < ½ هم‌زمان‌اند زیرِ زبرین می‌افتد — پاسبان لازم است. (۳) صفحهٔ ورودیِ رمزگذارِ کور را خودت پاک کن: فهرستِ «جمله‌های حذف‌شده» همان نشتِ سرانجام است. (۴) معیارِ اعمال را پیش از دیدنِ اثر ثابت کن (دو خوانشِ کورِ هم‌رأی)، و اگر خوانش‌های دودستگی حکمِ درستی را خراب می‌کنند، اعمال‌نکردن را با دلیل ثبت کن، نه تنظیمِ عدد. (۵) Brier ِ سقفِ «زبرین» می‌تواند بدتر شود؛ این نشانهٔ خطا نیست، اگر سقف پیش‌بینی نیست — گزارشش کن.
- **How to apply elsewhere:** in any rule engine that caps confidence, write the cap's definition (sup vs point forecast) next to the theorem list; classify every condition as truth-condition vs route-condition; give unmeasured base rates ½ only for definitionally neutral classes; keep a re-encode ledger with a fixed acceptance rule (two independent blind readings + reviewer) and a clean-input check for blind encoders.

## Update 2026-11-11

- **A derived "theorem" is a claim like any other — send the proof to an independent reviewer before filing the rule proposal.** A
  multiple-testing cap (`1/(2 − (1−α)^m)`) looked like a clean consequence of the axioms, but the result depended on *where* the symmetry
  axiom was applied (one global null vs. each effect separately — the latter gives `1/(1+α)` for any m). A number that changes with the
  chosen partition is not a theorem of the system. The reviewer caught it; the proposal was not filed and the negative result was logged.
- **Before calling something a "gap in the rules", check whether an existing rule would fire under a complete encoding.** The two
  "analysis-freedom" cases were first attributed to a missing rule; an existing rule ("unproven premise") covers them once the encoder
  writes the premise status. Diagnose encoding first, rules second.
- **A detection that rests on the blind encoder's own judgement (e.g. "form: invalid") tests the encoder, not rule coverage** — say so in
  the ledger instead of counting it as coverage of the fallacy.
- **An unselected frame read only through a summarising fetch is not verified.** If the raw table cannot be read, add nothing (all or
  nothing) and record the source and the blocker for the next round.

## Update 2026-11-12
- **Finding-state is computed by the tool at run time — never annotate a finding after the run and ship.** Adding a `fix` note to a finding *after* `run` left it in a "verified on fresh cases" state that the tool had reached by the no-fix path, counting three unrelated new cases as confirmation. An independent reviewer caught it by re-running on a copy. Rule: any manual edit to findings/corpus ⇒ `run --rerun` before commit, and "verified" only counts if the fresh cases actually exercise the rule the fix touched.
- **Second chances must be symmetric.** Blind re-encoding only the cases that failed (after a diagnosis already said which key decides them) is an asymmetric second chance; pair it with blind re-encoding of a random set of passing cases and report verdict stability.

## Update 2026-11-14
- **Do not relabel a case after the verdict to match the judge — even when the judge looks right.** When a sound-labelled case trips a borderline cap (here 85 vs 80, both numbers from the blind encoder), the honest state is "disputed label", kept as an open health alarm, resolved by a second blind encoding of the deciding keys — not by flipping ground truth. Post-verdict relabels must also never count as fresh confirmation for other findings.
- **Report symmetry at two levels.** A blind re-encoding of random passing cases can keep the verdict (4/4) while the set of flagged stations changes (2/4); report both, since the second is the real encoding-stability signal.
- **A complete, unselected frame can still be the wrong population.** If the frame's population has no matching bucket, adding it would leak its rate into unrelated base values; prepare it fully, then hand the new bucket to the owner as a proposal.

## Update 2026-11-15
- **A dedup guard keyed on title/signature misses re-told events.** Two "new" cases were famous studies already in the corpus under different titles. Before adding, grep the corpus for the proper names (people, places, institutions) and the year, not just the title; better, make the add-tool check names + year.
- **Relabel only what a documented decision supports.** After a verdict, half of a station relabel was backed by a recorded owner decision and half merely matched the engine; the independent reviewer caught the second half. Split such edits, keep only the documented part, and log the pre-verdict text in `edits`.
- **Re-encode a disputed borderline case blind, mixed with fresh cases.** The second encoding agreed on the structural count but differed by 5 points on tone-derived confidence, which alone flipped the verdict — evidence that the encoding rule for confidence, not the label, is the open problem.

## Update 2026-11-23

- **A measured base rate is only valid for cases exchangeable with its sample.** Round 45 measured "how often does a causal claim without control of hidden factors hold" on a clean, pre-defined frame (all highly-cited clinical studies of one period). The engine had one global slot for that number, so a value from four medical study groups would have capped everyday induction, polls and market claims too. The frame was kept but held out, and a scoping proposal filed. *Before feeding a measured rate into a rule, check that the rule's reach is not wider than the population the rate was measured on; if it is, add the population as a feature first.*
- **Uniform templates for frame items.** Adding a caveat (sample size, "surrogate endpoint") only where it looked noteworthy put that caveat on exactly the items that later failed — the collector knew the outcomes. Give every item the same fields from the same table, or none.
- **Search the whole corpus by proper name before collecting,** not just by the ids you happen to think of: a duplicate (same event, different title) passed the signature guard and was only noticed in an unrelated test's output.
- **Neutral ids and titles for the blind encoder.** A title or id that names the diagnosis ("the X phenomenon") hands the encoder the answer even when the story is clean; re-encode under opaque ids (`case01…`).


## Update 2026-11-24

- **Duplicate search must include the seed set, not only the appended corpus.** Round 46 listed every corpus id and still re-added an event that lived in the hand-written seed cases under a differently-prefixed id (`cs_pb_*`); the independent reviewer caught it. Enumerate ids/titles from *every* source the judge loads (seed files + appended rounds) and grep proper names across all of them.
- **When sources disagree on the decisive detail, drop the case.** A "sound" case whose verdict hinged on who announced a prediction and for which date had two incompatible accounts in reputable sources. A case is only usable if the facts that carry its label are the same in every cited source.
- **A label may only name what the story states.** After removing sentences that the cited source did not support, the truth label still named stations whose observable facts were no longer in the story — so a correct blind encoding produced a "missed" verdict that said nothing about the judge. Re-derive the label from the final story text before the first run.
- **Encoder variance is a first-class result.** The same story, re-encoded by a second blind encoder, flipped missed ⇒ seen (one wrote a diagnostic feature the other left unknown) and another case flipped mislocated ⇒ missed (confidence omitted). Record which verdict changes came from the encoder rather than from the judge or the facts, and never count such a flip as a fix.
- **"Absent" and explicit "unknown" must mean the same thing to the judge.** If the rule fires on an explicit `unknown` enum value but is silent on a missing key, the verdict depends on encoder habit. Measure the gap on the whole corpus and hand it to the rule owner; do not patch the cases.

## Update 2026-11-25
- **A "sound" label is only as good as its least-sourced sentence.** A positive (health-test) case was labelled sound because the story said the expert "compared against dated samples" — a sentence the cited page did not contain; the real comparison object had been dated by the same expert with the same method. The independent reviewer caught it; the case was excluded. *Apply elsewhere:* for every positive control, list the one or two sentences the "correct" label depends on and require a citation for exactly those before the case enters the corpus.
- **When every miss has the same cause, the round measured the cause, not the rules.** 5 of 7 failures were missed only because the blind encoder (correctly) wrote no confidence value and every rule is a ceiling on confidence. Report that plainly instead of counting it as seven independent findings, and point at the one pending decision that unblocks it.

## Update 2026-11-28

- **Fact-check before writing, not after.** Rounds 46–48 each lost 1–3 cases to the independent reviewer («excluded»: a claim or a detail was not in the sources). In round 49 every candidate event was first sent to a research sub-agent whose only job was a *verified fact sheet* (each fact with URL and verbatim quote, everything else marked «NOT VERIFIED»), and the story was written only from that sheet: zero exclusions, and one planned case was reshaped *before* entering the corpus (an appeal's outcome could not be verified, so the case was limited to the court's reasoning). The reviewer still found 12 smaller problems — the remaining failure mode is the writer's own connective tissue («before comparing, he wrote…», «all witnesses…»), i.e. ordering and quantifier words added while narrating. **How to apply elsewhere:** separate «collect verified facts» from «narrate»; when narrating, treat every temporal order word and every «all/only/never» as a factual claim that needs its own quote.
- **Encoder variance can masquerade as a rule effect.** The same case went from «mislocated» to «missed» only because a second blind encoder did not write two diagnostic flags the first one wrote from nearly the same text. Record such moves as encoder variance in the finding, never as evidence about the rules.
- **The reviewer reads your scratchpad.** An independent reviewer with file access will find the working files of the run (blind inputs/outputs, downloaded sources). That is useful (it could confirm the blind input had no labels) but means the blind encoder's isolation must rest on what it is *given and told*, and on a separate folder, not on files being hard to find.

## Update 2026-11-29

- **A post-mortem sentence in the story is a label leak, even when it is a true fact.** Two stories carried a sentence taken from what the actors or a tribunal said *afterwards* ("the tasters were not told…", "the court found he did not review…"). Each is a real fact about the situation, but its framing only exists because the failure happened, and the blind encoder's decisive features came straight from it. Describe what was done in the actor's own terms (what the test asked, what was stamped) and move anything phrased by hindsight into the truth note.
- **Test an encoding rule on the sound cases first.** "A flat assertion ⇒ confidence 100" made every missed failure of the round visible — and turned both sound cases into alarms, one of them a flat, correct statement from a controlled experiment. A rule that fixes the misses is not evidence; the zero-broken-correct-verdicts check on the same batch is.
- **Read a percentage with its denominator.** "31 % of the code capacity" in a fact sheet became "the connection had 31 % of the required capacity"; the source said the *load at failure* was 31 % of what a compliant connection should carry. Copy the full sentence of the source next to any ratio before paraphrasing it.

## Update 2026-11-30

- **Match the label's station to the actor's role, not to the story's theme.** A case about a paid expert report was labelled «relied on a biased expert» while the actor *was* the expert; the failure that belonged to the actor was accepting someone else's say-so. The reviewer caught it. *Apply elsewhere:* for each labelled failure, ask «which step did *this* actor take?» — the theme of the event (conflict of interest, bad forensics) can sit at a different actor's step.
- **A re-encode can undo a hit as easily as a miss.** A case that the first blind encoder got fully right became «missed» after the second encoder (on almost the same text) did not convert «very probably» into a number. Report verdicts of both encodings when a re-encode follows a review; never present the later one as the «true» measurement of the rules.
- **Drop a candidate whose actor did the reasonable thing.** A famous error story (a pope writing to a legendary king) turned out, on fact-checking, to be an actor sending an envoy to *check* — reasonable inquiry, not a failure. A candidate is worth a case only if the documented actor's step was the error.


## Update 2026-12-01

- **A quote spliced from two sentences of the same testimony is still a fabrication.** "I could not fight… it was not true" joined a line about waking in hospital to a line about the media myth; each half was real, the joined claim was not. *Apply elsewhere:* quote one contiguous sentence per source and say what it is about; never join ellipsis-separated fragments into one statement.
- **Fit the station to how the *actor* received the claim.** Followers of a self-declared prophet hold her revelation as testimony, not as their own inner experience — the label needs the testimony station too, not only the "inner experience" one. Ask: did this actor find it in themselves, see it, infer it, or hear it?

## Update 2026-12-23

- **Read each cited source for what weakens your story, not only for the quote you came for.** Two of eight stories carried only accurate quotes and were still unfair: the same article that supplied "we didn't test at Apple" also had the actor's stronger precedent and his reason for not testing, and the commentary that supplied "not the smoking but the smoker" also had the word "may" and a follow-up study that did what the case said he should have done. The missing half changed the claim, the blind encoding and the reason for the label. *Apply elsewhere:* before writing a failure case, search every source for the actor's hedges, stated reasons and later checks, and put them in the story; check that the "what should have been done" line is not something the actor went on to do.
- **When proposing a rule extension, list the old cases it newly touches and what their labels say.** The simulation broke no verdict, but one old case with identical features was labelled at the other station. That is evidence for the alternative fix (change the labels, not the rule) and belongs in the proposal.
- **Move a constraint that keeps being rediscovered at the gate to the point of entry.** The same class of forbidden key turned the full merge gate red in several rounds, each time after a long run, although every round's log recorded the lesson. A log entry does not stop the next run; a warning printed by the import command arrives in time (a hard rejection broke an existing test that uses the import, so it warns).

## Update 2026-12-25

- **Never take an actor's claim from someone else's summary of it.** A court judgment condensed a book as "this led to six 'indisputable historical facts'". The book itself says the *documents* present them so, and that the authors "were extremely sceptical". The quote was real, the source was reputable, and the case was still false. *Apply elsewhere:* the sentence that carries the label (who asserted what, how firmly) must be read in the actor's own text; if that text cannot be opened, drop the case.
- **Read the sentence after the quote.** Two colleagues' remark that a feature "has never been seen" in the group looked like an ignored warning; their next sentences supported the actor. A quote used as contrary evidence needs its surrounding paragraph.
- **Provenance words leak outcomes.** "He later said in court…" tells a blind encoder how the deal ended. State the fact in the story and keep where it was recorded in the truth note.

## Update 2026-12-28

- **A verdict can flip on the story, not the rules.** Two cases swapped verdicts between two blind encodings: one was missed because the story omitted the actor's firmest sentence, the other was caught only because the story said his numbers "were correct until" a point, which told the encoder the rest were wrong. *Apply elsewhere:* before diagnosing a miss as a gap in the rules, check whether the story dropped the actor's strongest wording; before celebrating a hit, check whether the story gives the ending away.
- **Blind to the label is not blind to history.** Encoders recognise famous episodes even with labels and ids removed, and said so. Ask them to report it, and record it as a limit of the measurement.

## Update 2026-12-30

- **Ask what the actor wrote, not how it ended, before labelling a failure.** A famous financial collapse looked like an obvious overconfidence case, but the actor's own letter said "we strongly believe", gave reasons and disclosed the risk. The rules only forbid certainty, so the judge was right to stay silent. *Apply elsewhere:* write the label with the outcome sentence covered; if the actor's words no longer break a named criterion, the case is about bad luck or risk-taking, not about the rules being tested.
- **An abstract twin must inherit the evidence in the actor's favour too.** Copying only the adverse half of the parent case makes the twin easier than the original and inflates the hit rate.

## Update 2027-01-01

- **Re-run the judge before and after every «clean-up» of an input.** Dropping a feature the tool does not accept looked like housekeeping, but it flipped two false alarms into passes, and the ledger then recorded them as «resolved by some other change». *Apply elsewhere:* diff the verdicts around any normalisation step; if one changes, the case is no longer evidence for the judge, so exclude it and write both verdicts down.
- **When two sources disagree on the order of events, no label may depend on that order.** «Ignored the contrary evidence» is only true if the evidence came first. Drop that part of the label, even when it costs a hit.
- **Do not end a case with what is missing.** «Nobody compared it with earlier months» hands the encoder the verdict. It belongs in the explanation, not in the story.
