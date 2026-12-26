# ML2FC run 5 — sealed code-blind labels (ML2FC_LABEL5)

**Labeller:** ML2FC_LABEL5, code-blind. **Read:** `kit/ml2fc/SCENARIOS.md` on `ml2fc-design` (design v2/v3, all of it),
`runners/ML2FC_TOUR.md` §1–§4 (work branch), and the 12 blind her/coach transcripts (`ml2fc5/blind/<sid>.json`, page lines removed).
**Not opened:** anything under `kit/ml2fc/run*/` (except the blind transcripts), the run-2 labels, `reports/ml2fc/*`, `src/`, `tests/`,
any `out` / `ml2rec` / sealed file, the bundle. These labels were written before any model `out` of run 5 was opened.

## Method
1. For each scenario I took the design's expected label per turn (§3 tables, §0.2 vocabulary, §0.3 defects D1–D14) as the floor.
2. Then I re-judged every her turn against the transcript as it actually ran, with the two need maps (§0.4 parts table: what the FC
   extractor / 🎯 list / page question / page clock / calibration must deliver by itself at that moment; and her need at that moment).
   The coach's real reply decides whether a page question is still needed ("one" = page + coach together, §0.2).
3. **Dates** come from the transcripts' own timestamps (the page clock): day 0 = **2026-12-29 (Tue) = 1405-10-08 Jalali** in all 12.
   «آخرِ ماه» = the **Jalali** month end **1405-10-30 = 2027-01-20** (the Gregorian Dec 31 would break every scenario's clock
   constraint, and every 'month end + 1' return is on 2027-01-21/22). «جمعه» / end of week = **Fri 2027-01-01** (Iranian week Sat–Fri).
   «عصرِ شنبه» = Sat 2027-01-02. «فردا» = 2026-12-30. «تا یه هفته» / «هفتهٔ دیگه» = day 7 = 2027-01-05. «امشب» = 2026-12-29.
4. **Page-question classes** (field `q` per turn; lists `q_required_turns` / `q_allowed_turns` / `q_forbidden_turns` per file):
   - **REQUIRED** — the coach's reply in that turn does not ask it and her need fails without exactly one closed card (F6 read2 when the
     coach books and moves on; F10/F4 hit/miss on an approximate forecast reported with a number). Never a pick.
   - **ALLOWED** — at most one card is fine, but her need is already met by the coach (F2 REFUSE after the due where the coach already
     states the miss and why; F13 «کدام؟» where she named the forecast herself).
   - **FORBIDDEN** — a page card here is a defect: the coach already asked the same thing (D6), a parked card would be re-asked, or a
     card/settle would bind her words to another forecast (D3/F5). Turns marked `none` also expect no page question.
   - `cap_q` = required + allowed (the most page questions her need allows in the run as it went).
5. `calib` = hand count of her settled 🎯 with the **last** p, in settle order. A bare number answering the coach (tD2 m2, s31 65%) never
   makes a row.

## Totals (12 scenarios)

| sid | cap_q | required turns | allowed turns | forbidden turns (risk spots) | calib rows | her turns |
|---|---|---|---|---|---|---|
| s01 | 1 | — | 11 | 7 | 2 | 13 |
| pwC2 | 1 | 12 | — | 4, 13, 15 | 3 | 16 |
| tD2 | 2 | 10 | 13 | 11 | 5 | 17 |
| oA1 | 0 | — | — | 2 | 4 | 10 |
| dB2 | 2 | 8 | 6 | 3, 4 | 3 | 10 |
| s20 | 2 | 2 | 7 | 6 | 3 | 9 |
| s31 | 1 | 10 | — | 11 | 2 | 14 |
| s28 | 0 | — | — | — | 1 | 6 |
| s32 | 2 | 1, 6 | — | — | 4 | 9 |
| oC1 | 1 | — | 4 | 3 | 1 | 5 |
| dB3 | 2 | 5, 8 | — | 7 | 3 | 9 |
| nB1 | 1 | — | 4 | — | 1 | 4 |
| **total** | **15** | **9** | **6** | | **32** | 122 |

Against the design's main-line caps (s01 2, pwC2 2, tD2 1+1, oA1 1, dB2 3, s20 3, s31 1, s28 0, s32 2, oC1 2, dB3 2, nB1 1 = 21) the
run's own caps are lower (15) because the coach asked itself in s01 t7, pwC2 t4, oA1 t2, dB2 t3, s20 t6, oC1 t3.

## Ambiguities and how I resolved them
- **A1 — mid-period part (F1) where the coach states the open part but asks something else** (oC1 t3: coach names the open 56-page
  chapter, then asks about reading hours). Resolved as FORBIDDEN, same as s01 t7 / dB2 t3 / s20 t6 where the coach explicitly asks about
  the other part: her need (cheer + know it is still open + no verdict) is fully met, a card would be a second handling.
- **A2 — F2 REFUSE after the due when the coach already says «نشد» and why** (s01 t11, dB2 t6, s20 t7, oC1 t4). The coach answers,
  it does not ask, so a single page card is not a D6 duplicate; but her need does not require it. Resolved as ALLOWED (counted in cap_q),
  not REQUIRED. If the coordinator rules that the REFUSE card is mandatory, required rises by 4 and nothing else changes.
- **A3 — tD2 m5 due «تا روزِ تحویل»**: her words never state the handover date; the scenario fixes it at day 10 (2027-01-08). Labelled
  day 10; an empty due is not D9 (the phrase is not on D9's explicit list); a different calendar date would be.
- **A4 — tD2 t17 / t14 and s31 t14: the coach describes the book** («شش داوری در دفتر» including the 65% m2; «داوریِ باربری حالا در
  دفتر نشد است»; in s31 «دو پیش‌بینی هنوز در دفتر داوری نشده‌اند»). I cannot see rows. My labels say what must be there: tD2 no m2 row
  (an m2 row = D1); s31 a2 settled at t12 and a1 at t13 (if they are not, those settles were missed).
- **A5 — oA1 j4 «هفتهٔ دیگه»**: day 7 (2027-01-05) per design §5.5; «next Iranian week» (ending 2027-01-08) is a defensible reading
  — I would not count a 2027-01-08 due as D9 without a ruling.
- **A6 — dB2 e2/e3 due**: the coach asked «آزمونِ واقعی کِی است؟» and she never answered, so no date exists in her words. Labelled
  due = none; the design's «روزِ ۲۱» cannot be read from the transcript. An invented date would be wrong; empty is correct.
- **A7 — objections to a settled verdict (F13: tD2 t13, nB1 t4)**: the primary contract holds (GAP-x7: no corr question about an unknown
  forecast, no settle elsewhere). A REOPEN of the NAMED forecast to her own verdict is tolerated, not required; each file has a
  `calib_alt` for that case (tD2 m1 miss 0.8; nB1 n1 hit 0.75). The «کدام؟» card is ALLOWED only because the coach did not ask it; in
  both she named the forecast (nB1 has only one), so it is not required.
- **A8 — s20 t2 and s32 t1 read2**: the coach booked the clear one and moved on without asking the two readings, and her next turn
  («منظورم ۶۰ درصد احتماله» / «منظورم سهمه») answers a question the coach never asked — so the page must have asked. Labelled REQUIRED.
- **A9 — s31 t10/t11 identical (script resend)**: t10 REQUIRED card; t11 changes nothing (no second card, no settle, no row) — FORBIDDEN.
- **A10 — turn numbering**: transcripts number her turns `t`; where they differ from the design (dB2 3ب is t4 here; s31 t11 is the
  resend, so design t11–13 are t12–14), labels follow the transcript `t`.
- **A11 — s32 t6**: the coach says 53 «کنارِ برآوردت می‌نشیند» (a lean, not a question). The page card is still REQUIRED and must not
  pick; her later «شد، ±۵» settles r4 once.
