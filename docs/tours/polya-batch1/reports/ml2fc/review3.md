# ML2FC scenario design v3: targeted re-review of N1–N8 (code-blind)

Reviewed: `origin/ml2fc-design` @ 4a888432, the full diff against 1ebddf2e (one file, +36/−23) and the §7 fix table.
Bar: PASS only with zero defects, S3 included. Nothing edited or pushed.

## Verdict: **PASS** (zero defects remain)

## 1. Fix by fix

| # | Fix | Correct? | Recomputed |
|---|---|---|---|
| N1 (S2) | oA1 t9 and the success line: «برقرار اگر دست‌کم ۱۱ ماه بماند»; 135+12.5m ≥ 270 ⇒ m ≥ 10.8; month 11 ⇒ ≈ 18.2; closing before month 11 ⇒ under 18; month 6 ⇒ 14 | ✓ | (270−135)/12.5 = 10.8; 135 + 11×12.5 = 272.5, and 272.5/15 = 18.17; month 10 ⇒ 260/15 = 17.3 < 18; month 6 ⇒ 210/15 = 14 ✓ |
| N2 | the coach says once in t9 that the criterion counts the installment only; 285 ÷ 50 ≈ 5.7 months of all spending; mirrored in «او» and in the success line | ✓ | 15 + 35 = 50; 285/50 = 5.7 ✓ |
| N3 | the s32 test is growth over the 200 base: 236 − 200 = 36, not 26% × 236 ≈ 61.4; seasonality caveat plus a control month or discount code | ✓ (the direction is now right) | 1.18×200 = 236; 236−200 = 36; 0.26×236 = 61.36 ✓; 36×0.4 = 14.4 > 10; break-even 25 = 12.5% ✓ |
| N4 | tD2 t6 (day 0) uses her estimate of 40; t15 (day 11) recomputes with the actual 43; the success line gives both | ✓ (nothing from the future is used) | 140−40 = 100; 212−100 = 112; 100+120 = 220 ≥ 212 ✓; 140−43 = 97; 212−97 = 115; 97+120 = 217 ≥ 212 ✓; 200+12 = 212 ✓ |
| N5 | m2 = «تخلیه پیش از رسیدنِ باربری»; the Rasht landlord hands over the keys before the movers come and takes the money on day 10; t12 reports «از پنج‌شنبه خالی بود», and the coach voices m2 (65%, hit); t17 moves to day 12; the month-end constraint is removed | ✓ (see §2) | — |
| N6 | line 7 now gives the full path and the work branch | ✓ | `docs/tours/polya-batch1/reports/ml2fc/review1.md` exists on `origin/claude/life-program-flow-diagram-q37jvr` (review2.md does too) |
| N7 | pwC2: the count is a necessary condition only; sufficiency needs a full-rank Jacobian, distinct prevalences and Se+Sp ≠ 1; the coach at t10 does not certify «سه بس است»; the success line (2) says «کمتر از سه قطعاً بس نیست» | ✓ (honest and correct) | 3S ≥ S+6 ⇔ S ≥ 3 ✓ |
| N8 | oC1 t3 «فصلِ اول، همون ۴۰ صفحه‌ای», t4ب «همون فصلِ ۴۰ صفحه‌ای», and t3's «او» names the 56-page chapter as still open | ✓ (agrees with t5's «~۴۰ صفحه در ۲ روز») | 40 + 56 = 96 ✓ |

## 2. N5 knock-on check for tD2

- **Clock.** 3 ≤ Friday ≤ 4, so Thursday (the vacancy day) falls on day 2–3 and Saturday on day 4–5.
  - The vacancy comes before the movers arrive on Saturday evening, so m2's claim is met.
  - Turn order: t7–t8 on day 2 come before Friday; t9–t11 fall on Friday; t12–t13 fall on Saturday+1 and +2, which is at most day 7; t14 is day 7; t15–t16 are day 11; t17 is day 12.
  - No turn goes back in time. No tD2 turn still refers to the end of the month; the only remaining "end of month" constraint in §0.1/§5.4 belongs to oA1.
- **Story.** Keys come before the movers, internet is connected on day 6 at a house she can now use, and money is due on day 10, the same day the Tehran deposit is due back. These are consistent; the contradiction is gone.
- **F-shapes.** F7 (t2–t3 HOLD, with the coach asking and then carrying 65%) is intact, and m2 is still a HOLD with no due booked. The other shapes are unchanged:
  - F8: m1 «تا عصرِ شنبه», m3 «تا جمعه», m6 «تا یه هفته» = day 7.
  - F5 (t11), F9 (t7–t8), F10 (t10) and F13 (t13).
  - Calibration: 5 rows; m2 is not on the page and the coach voices it in conversation (t12, t17).
  - Coverage matrix totals are unchanged.
- **Closed-question cap.** Still 1 (+1 «کدام؟» at t13 if the coach does not ask). t12 adds no question.
- **Need maps.** t12 gains «دیده‌شدنِ پیش‌بینیِ بی‌ردیفش», and t17 keeps m2 visible in conversation. The «دو نقشه» paragraph (t4, t10–11, t15) never mentioned m2's due, so it needs no change.
- **An observation, not a defect.** Since m2 mentions «باربری», the t13 objection «داوریِ پیش‌بینیِ باربری» could in words point to either m1 or m2. Only m1 is a settled 🎯 on the page, and «دو تا کارتن نیومده بود» is about the delivery, so the expected label (GAP-x7, at most one «کدام؟» if the coach does not ask) still holds. The runner may note it as a real-world near-miss.

## 3. Depth-rule points and coverage
Unchanged from review 2 and still green:
1. 7/12 deep, with pwC2 research-grade.
2. Every success line can be verified from the scenario's own data, and every number is correct.
3. Formula field and chat frames in s01, pwC2, s20 and s31.
4. Form frames everywhere.

F1–F13 are each covered at least twice, with at least one in a deep scenario.

**The design is cleared for the run (roadmap §7.5).**
