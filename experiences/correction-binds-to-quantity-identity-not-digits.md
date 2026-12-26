---
title: "اصلاحِ کاربر به هویتِ کمیت بسته می‌شود، نه به رقم — و سطرِ خودش هرگز بازنویسی نمی‌شود"
tags: ["corrections", "text-substitution", "quantity-identity", "data-provenance", "tutoring", "llm-tool-output"]
topic_canonical: "correction-binds-to-quantity-identity-not-digits"
source:
  type: "claude-code-task"
  origin: "claude-code"
  imported_at: "2026-12-19T12:00:00Z"
created_at: "2026-12-19T12:00:00Z"
updated_at: "2026-12-26T16:00:00Z"
merged_from: []
---

# Correction binds to quantity identity, not digits

## 🎯 چالش / Challenge
کاربر در گفت‌وگو یک داده را اصلاح می‌کند («بنزین ۴ میلیون و ۲۰۰ نبود، ۴ میلیون و ۵۰۰ بود»). یک مدل زبانی جفتِ «پیشین ⇐ تازه» را
گزارش می‌کند و برنامه آن را روی رکوردهای ذخیره‌شده (صورتِ مسئله، داده‌ها، سطرهای حسابِ خودِ کاربر، پیش‌نویس‌ها) می‌نشاند.
وقتی جای مقدارِ پیشین با **رقم‌هایش** در متن پیدا می‌شود، شش رده خطا پیدا می‌شود که همه یک ریشه دارند:

- تکهٔ رقمیِ کمیتِ مرکب: «۲ میلیون و ۴۰۰ ⇒ ۷۰۰» هر «… و ۴۰۰» ِ دیگری را هم عوض می‌کند («۳ میلیون و ۴۰۰»، «۱ میلیون و ۴۰۰ می‌مونه»).
- رقمِ همسانِ کمیتِ دیگر: «گلدانِ دوم ۸ سانت» عددِ «۸» ِ فهرستِ ساعت‌های نور را عوض می‌کند؛ «دبیِ پمپ ۲ لیتر» عددِ «۲ لیتر» ِ آبِ درختچه را.
- شمارهٔ فهرست: «۲٪ نه ۱٪» شمارهٔ «۱)» را عوض می‌کند و درصد همان می‌ماند.
- حاصلِ رابطهٔ نوشته: «کارتن ۳۰ تا» عددِ «= ۳۰ تا» ِ جمعِ دیگری را عوض می‌کند.
- فعلِ جملهٔ اصلاح به مقدار می‌چسبد: «صفحه ۸×۸ بود» ⇒ «روی صفحهٔ ۸×۸ بود بی دو گوشه».
- **سطرِ درستِ خودِ کاربر** («۴٫۲ + ۱٫۵ = ۵٫۷») با مقدارِ تازه بازنویسی و سپس «✗» می‌شود — کارِ درستش در دیدِ خودش غلط است.

## 💡 راه‌حل / Solution
1. **جفت تا مرزِ کمیت گسترده شود.** هستهٔ تفاوتِ دو متن (پیشوند/پسوندِ مشترک) به دستورِ کمیت گسترش می‌یابد: `N [بزرگی] (و N [بزرگی])*`؛
   عددی که بی «و» پس از واژهٔ بزرگی می‌آید («۳۲۰ هزار: ۲۵ × …») کمیتِ دیگری است. فعلِ ربط/گذشتهٔ جملهٔ اصلاح («بود/است/ـه») از مقدارِ تازه
   و واژهٔ دستوریِ پس از مقدارِ پیشین («که») از جفت کنار می‌روند.
2. **رقمِ تنهای مدل هویتش را از حرفِ کاربر یا تکهٔ نقل‌شده می‌گیرد.** اگر جملهٔ کاربر کمیت را کامل‌تر نام می‌برد («۲٪ … نه ۱٪»، «۸ سانت»)
   جفت از جملهٔ اوست؛ وگرنه از همان یک رقم در تکهٔ نقل‌شده با قیدِ نرخ و یکایش («دقیقه‌ای ۲ لیتر»).
3. **نگهبانِ هر جایگزینی** (در هر راهی که متن را عوض می‌کند، نه فقط یکی): عددِ مقصد نباید (الف) دنبالهٔ «N <بزرگی> و» ِ کمیتِ دیگری باشد،
   (ب) پیش از بزرگی‌ای باشد که مقدارِ پیشین ندارد، (ج) شمارهٔ فهرست «۱)» باشد، (د) حاصلِ رابطهٔ نوشته باشد، (ه) یکایش (پس از خودش یا یکای پایانیِ
   فهرستش) از خانوادهٔ دیگری باشد، (و) در متنی که تکهٔ نقل‌شده را دارد، بیرون از همان تکه باشد.
4. **سطرِ خودِ کاربر هرگز بازنویسی نمی‌شود.** سطری که حسابی نوشته یا رابطه‌ای گفته («=»، «میشه»، «می‌مونه»، «پس») و کمیتِ بسته‌شده (به هویت)
   در آن است، با واژه‌های خودش و نشانِ خودش می‌ماند و یک سطرِ «⟳ کهنه — با <تازه> ⇒ <پیشنهادِ دقیق>» می‌گیرد؛ وقتی خودش با مقدارِ تازه دوباره
   حساب کرد، همان سطر در لحظهٔ نمایش «✓ دوباره حساب کردی» می‌شود. فقط رکوردِ تنها-داده (خودِ داده) با تاریخچه عوض می‌شود.
5. **اثبات با مجموعهٔ ویژگیِ مستقل.** یک سازندهٔ مستقل (که کدِ صفحه را نمی‌بیند) برای هر داده اصلاح، همسایهٔ هم‌رقم، اصلاحِ دوم … می‌سازد؛ موتورِ خودِ
   صفحه روی همان پیامِ منبع سنجیده می‌شود (کدام کمیت بسته شد، کدام متنِ هم‌رقم دست نخورد، کدام سطرِ خودش نگه داشته شد) — جدا از بازپخشِ اجراهای واقعی.

## 🧪 نمونه کد (Anonymized)
```js
// guard every text substitution, whichever path produced it
function substitutionAllowed(text, at, end, oldValue, herSentence) {
  if (isTailOfOtherCompound(text, at, oldValue)) return false;   // "... 3 million and |400|"
  if (isListMarker(text, at, end)) return false;                  // "|1|) a disease ..."
  if (isWrittenResult(text, at)) return false;                    // "18 + 12 = |30|"
  if (unitFamily(text, end) && unitFamily(text, end) !== namedUnit(herSentence)) return false;
  return true;
}
// her own calculation line: keep words + mark, add a stale line with the exact proposal
if (isClaimLine(line) && containsBoundQuantity(line, pair)) event.lines.push(`⟳ stale — with ${pair.n} ⇒ ${exactProposal}`);
```

## ⚠️ نکات حیاتی / Pitfalls
- یک نگهبان در یک تابعِ جایگزینی کافی نیست: سه راهِ دیگر (جایگزینیِ درجا، رونوشت‌برداریِ عددی، جایگزینیِ قدیمی) همان رقم را دوباره پیدا می‌کنند.
  نگهبان را **روی نتیجه** بگذار (چه عددی در متن عوض شد؟) نه فقط روی روشِ یافتن.
- گسترشِ «N و M» بی واژهٔ بزرگی کمیت نمی‌سازد («۶ و ۸»).
- `\b`/کلاسِ حروفِ عربی: «٪» در بازهٔ `ء-ی` است؛ عددِ پیش از «٪» با مرزِ حرفی دیده نمی‌شود و جایگزینی به رقمِ دیگری (شمارهٔ فهرست) می‌رود.
- سطرِ نگه‌داشته باید در لحظهٔ نمایش دوباره داوری شود (بازحسابِ خودش)، نه یک بار برای همیشه ذخیره.

## 🔁 چطور در جای دیگر اعمال کنیم / How to Apply Elsewhere
- [ ] هر مقدار هنگامِ ثبت هویت دارد: عبارتِ اسمی، یکا، نقش (داده/نرخ/شمار/حاصل/شمارهٔ فهرست).
- [ ] اصلاح به هویتی بسته می‌شود که عبارتِ کاربر نام می‌برد؛ هیچ یا بیش از یک ⇒ «کدام؟».
- [ ] هر راهِ تغییرِ متن یک نگهبانِ مشترک روی «چه عددی عوض شد» دارد.
- [ ] نوشتهٔ خودِ کاربر تغییرناپذیر است؛ وابسته‌ها «کهنه» با پیشنهاد، نه بازنویسی.
- [ ] مجموعهٔ ویژگیِ مستقل (همسایهٔ هم‌رقم برای هر داده) + بازپخشِ اجراهای واقعی؛ هیچ کدام به‌تنهایی.

## 🔗 References
- مرتبط: `model-reports-state-page-validates`، `exact-arithmetic-check-of-a-persons-written-work`، `frozen-session-fixtures-turn-by-turn-reproduction`

## Update 2026-12-26 — rebuild the family as ONE module after id-by-id patching stalls (Pólya REBUILD37 «engine37»)
- **Challenge.** Six rounds of per-id fixes in the correction/take-back/stale engine (a27/a38/a45) each closed ≈ 20 ids and opened as many in paths not reached before; the PASS count stayed flat (25–26 of ~115). The defects shared one root: a decision made where the code happened to be, from equal digits or the first matching clause, instead of from a record the page itself had made.
- **What worked.** (1) An inventory of every recorded instance of the family (555 rows over rounds 31–36) and a spec that names each decision and its single owner function. (2) A new module that owns the decisions and is called from the old entry points; one flag restores every old path. (3) Each decision reads provenance the page already holds: the pending closed ask (a take-back of a value that was only asked about changes nothing), the refused-note (a refusal for «quote not found» is re-sendable like «quote from the current message»), the clause the MODEL quoted (locates the corrected occurrence; equal digits elsewhere in the same message are other quantities), the model's explicit `rests: []`, a mind event's recorded span (a class key like `ans` names a kind, not every record of it), the step's derivation record (a take-back changes the value its rewritten steps were built on), and the unit's definition (1 min = 60 s). (4) A dev loop that snapshots the store after replaying a frozen run once and re-sends only the target turn (seconds instead of minutes per try).
- **What bit us.** A snapshot taken on one build and replayed on another hides earlier-turn changes — the final proof must replay the whole run. Two copies of the same ledger (story and story item) count twice in a user-facing line; dedupe by step number. A test that "passes" by `|| true` is not a look-alike.

### How to Apply Elsewhere
- When per-defect fixes in one subsystem stop moving the outcome metric, stop patching: inventory every recorded instance, write one contract, and rebuild the deciding paths behind a single opt-back flag.
- Locate the changed item by the reporter's quote, never by the first equal token; an equal token elsewhere is a different quantity until a record links it.
- A pending question is a record: undoing an answer that was never given must withdraw the question and change nothing else.
- A reverted value is a change too: everything that was built on the value being reverted is stale.
- Normalise units by definition before any proportional recompute.
