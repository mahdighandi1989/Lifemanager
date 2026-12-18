# Round-31 oracle builder — disputed expectations (for the coordinator)

The rulings do not decide these. Nothing here is guessed: entries that depend on them carry `needs_ruling`
(F6) or `stale_disputed` / a `DISPUTED Dn` note (F8). A fixer reports such an entry as «disputed — not judged».
The F8 list (D1–D13) is in `ORACLE_R31_F8/DISPUTED.md`.

## F6 (`CORPUS_R31_F6.json`)
- **F6-D1 — a weekday equal to today.** «تا جمعه …» said ON a Friday (A oA1 p23, s10 p10, B dB1 p11, pwB2 p11, C pwC2 p20, aC3 p21/p29 «شنبه» on a Saturday, D arD2 p5). The page asks «همین امروز یا جمعهٔ بعد؟». C1 says «the first Friday after today»; C70 covers idioms at their boundary only. Entries expect the page's two-day question (`today_or_next`), noted as this item.
- **F6-D2 — «تا آخرِ هفته‌ی بعد» / «تا آخرِ هفتهٔ بعد».** C92: an idiom without an exact day ⇒ «کدام روز؟» with NO suggested day. The page offers «پنجشنبه … یا جمعه …?». Entries expect `which_day`; whether naming the two candidate days violates C92 needs a ruling (A s01 p58 forecast due, C tC1/tC1t p12).
- **F6-D3 — restating the asked day on that very day.** A s04 p13 «برای جلسهٔ شنبه عدد آماده کردم» said on Saturday 9 Aban, while the ask «شنبه ۹ آبان — درست است؟» is still open on its own day (C69): does it book it (C145 «restating the asked day books it»)? Entry `needs_ruling`.
- **F6-D4 — «آخرِ ماه».** Last day of the Jalali month by analogy with C50 «آخرِ سال» (30 Aban, 30 Azar), or «کدام روز؟» (C92)? Entries (B pwB2 p1, A s05 p21–p23, D tD1 p15, tD2 p9, tD4 p20/p34, arD2 p7) expect the last day; A s05 p21 is `needs_ruling`.
- **F6-D5 — past tense with a future date.** A s06 p5 «نسخهٔ ۲.۳.۱ روز ۱۴۰۵/۸/۲۰ رفت بالا» said on 8 Aban. No plan ask (C19 past tense) and no «کارِ گذشته» (the day has not come) — or an ask? `needs_ruling`.
- **F6-D6 — «فردا.» answering the coach with no act named.** A s08 p5, s10 p3. Is it a plan day to ask (for which act?) or nothing? `needs_ruling` (s08 p5); s10 p3 expects nothing (a hypothetical follows).
- **F6-D7 — «هفته‌ی بعد» with no weekday.** B s13 p6 «هفته‌ی بعد از کارشناس منابع انسانی بپرسم»: C92 ⇒ «کدام روز؟» with no suggested day; the page suggested Monday 11 Aban. Entry expects `which_day` (noted).
- **F6-D8 — «جمعهٔ بعد» said on a Sunday** (C oC1 p17): the coming Friday (1 Aban) or next week's (8 Aban)? The page asked which; the entry expects that question (noted).

## F2 (`CORPUS_R31_F2.json`)
- **F2-D1 — the scale of a bare operand among «میلیون» amounts.** The oracle's reader takes a bare integer ≥ 100 as thousands («۴ میلیون و ۲۰۰ − ۲۰۰») and a bare number < 100 or with decimals as millions («۲۱٫۹۶» beside «۶۰ میلیون»), following her own writing convention (C45). No ruling states this; entries whose verdict depends on it say «(operands read in her implicit scale)» in `why`.
- **F2-D2 — readings the oracle does not decide.** Remainder clauses whose parts hold more than one number each (e.g. a count × a price) are marked `never ✓ unread` (15 clauses): C138/C191 forbid a ✓ without a full exact reading, but whether the page must reach ✗ or may give «؟ نسنجیده» is not ruled.
- **F2-D3 — numeric claims the oracle's reader does not parse** (`unread_by_oracle`, 326 clauses: symbols, roots, powers, series, algebra, prose numbers). Expectation is the C17/C138 floor only (read correctly or «؟ نسنجیده»; never ✓ unread). An independent exact reading of these needs a second builder.
