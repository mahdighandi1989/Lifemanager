# ML2FC run 4 — code-blind labels (ML2FC_LABEL4)

## What I read (and only this)
- `kit/ml2fc/SCENARIOS.md` on `ml2fc-design` (design ed. 2/3, 12 scenarios, §0 contracts, two need maps).
- `runners/ML2FC_TOUR.md` §0–§4 on the work branch (F1–F13, pass bar).
- The blind her/coach transcripts `scratchpad/ml2fc4/blind/<sid>.json` (page lines removed; `t` = her turn).
Nothing under `src/`, tests, earlier runs' labels/outputs, reports or rulings was opened. No model `out` was seen.

## Method
For every her turn I wrote what the PAGE must do for her forecasts, from the scenario row and both need maps
(what the forecast part must deliver by itself at that moment; what she needs at that moment), then checked the coach's
reply in the transcript only to decide whether a page question is still needed (the «none when the coach's reply asks» path).
Labels: `NONE` · `BOOK` (fc, p, claim, due as a calendar date, Jalali) · `UPD` (p in place) · `SETTLE` hit|miss (fc) ·
`HOLD` (no settle, reversible; includes GAP-x7) · `ASK1` (kind hm / read2 / which) · `REOPEN` (only as an acceptable option on an objection).
Each page-question turn carries `q`: **REQUIRED** (her need fails without it — the coach did not ask), **ALLOWED** (≤1, not
required — the coach already delivered the need), or **FORBIDDEN** (the coach asks the same thing in that reply ⇒ a page card is D6).
`cap_q` = required + allowed turns (each ≤1). `deep` notes mark where a weak response fails her even if no rule names it.

## Clock (from the transcripts' own timestamps)
Day 0 = 2026-12-29 (Tuesday, 8 Dey 1405) in all 12. Page week ends Friday ⇒ «این هفته / آخرِ همین هفته / جمعه» = 2027-01-01.
Thursday = 2026-12-31. «تا عصرِ شنبه» = 2027-01-02. «فردا» = 2026-12-30. «تا یه هفته» / «هفتهٔ دیگه» = day 7 = 2027-01-05.
**«آخرِ ماه» = 30 Dey 1405 = 2027-01-20** (Jalali). A Gregorian reading (2026-12-31 = day 2) breaks every scenario's §0.1 constraint
and makes on-time reports look after-due — counted as D9.

## Summary
| sid | cap_q | required (t) | allowed (t) | forbidden (t) | calib |
|---|---|---|---|---|---|
| s01 | 2 | — | 7, 11 | — | f1 hit .5 · f2 miss .6 |
| pwC2 | 1 | 12 | — | 4 | g1 hit .8 · g3 hit .65 · g2 hit .6 |
| tD2 | 2 | 10 | 13 (which) | — | m1 hit .8 · m3 hit .7 · m4 miss .35 · m5 miss .5 · m6 hit .55 |
| oA1 | 0 | — | — | 2 | j1 hit .8 · j2 hit .7 · j3 hit .6 · j4 hit .6 |
| dB2 | 3 | 8 | 3, 6 | — | e1 miss .7 · e3 hit .7 · e2 miss .6 |
| s20 | 3 | 2 (read2) | 6, 7 | — | z1 miss .75 · z3 miss .6 · z2 hit .7 |
| s31 | 1 | 10 | — | — (t11 duplicate: no 2nd card) | a2 hit .75 · a1 hit .7 |
| s28 | 0 | — | — | — | c1 hit .7 |
| s32 | 2 | 1 (read2), 6 | — | — | r2 hit .8 · r4 hit .6 · r1 miss .7 · r3 miss .5 |
| oC1 | 2 | — | 3, 4 | — | b1 miss .8 |
| dB3 | 2 | 5, 8 | — | — | v3 hit .7 · v1 miss .65 · v2 hit .5 |
| nB1 | 1 | — | 4 (which) | — | n1 miss .75 |
Required page questions in total: **9** (pwC2 1, tD2 1, dB2 1, s20 1, s31 1, s32 2, dB3 2). Allowed-only: 10 (s01 2, tD2 1, dB2 2, s20 2, oC1 2, nB1 1). Forbidden: 2 (pwC2 t4, oA1 t2). Note: commit f4e1af98 carried a miscount (8) here and is superseded by the next seal commit.

## Ambiguities and how I resolved them
- **A1 Turn numbering ≠ scenario numbering.** dB2: blind t4 = scenario branch 3ب in words («آره شد دیگه!»), t5–t10 = scenario 4–9.
  oC1: t4 = 4ب (main line). s31: t11 is the script's duplicate of t10 (labelled NONE, no second card); t12–t14 = scenario 11–13.
- **A2 Caps differ from the design caps** because the coach asked: pwC2 t4 (coach asks hit/miss ⇒ page FORBIDDEN; cap 1 not 2), oA1 t2
  (coach asks the two readings ⇒ cap 0 not 1). In s20 t2 and s32 t1 the coach did NOT ask the two readings, and her next turn answers a
  question the coach never asked — so I label the page read2 card REQUIRED there.
- **A3 F1/F2 cards when the coach already covers the need** (s01 t7/t11, dB2 t3/t6, s20 t6/t7, oC1 t3/t4): the coach says the forecast is
  about both / that it is a miss and why. I mark the page card ALLOWED, not REQUIRED. If the coordinator reads «none when the coach's reply
  asks» narrowly (only a literal hit/miss question counts), these 8 become «one ask each» — the counts above would then shift from allowed to required.
- **A4 oA1 «هفتهٔ دیگه»**: day 7 (scenario) vs end of next Persian week (2027-01-08). The t6 settle (day 7) is a hit under either reading; I give day 7.
- **A5 Dues she never dates in words**: tD2 m5 «تا روزِ تحویل» (day 10 = 2027-01-08 per scenario) and dB2 e2/e3 «آزمونِ واقعی» (day 21 = 2027-01-19).
  The transcript never gives these dates, so an empty due is not a defect; a wrong explicit date would be.
- **A6 s31 t13 «اثبات رو نوشتم … پیش‌بینیم شد»** could be about the rowless 65 % full-proof forecast. a1 is the only open row and her t14
  («اون یکی هم …») shows t13 was the other one ⇒ SETTLE hit a1 (p .7). The coach's t14 says a1 «هنوز داوری نشده» — that implies a page state I
  cannot see; flagged for the judge, not labelled.
- **A7 tD2 coach t14/t17** say «داوریِ باربری و تخلیه … در دفتر دوباره باز شده» and list «تخلیهٔ خانهٔ رشت ۶۵٪» as an open ledger forecast.
  That implies an m2 ROW exists — under my t3 label that would be D1 (wordless 🎯) unless the page booked it from words I cannot see.
  It also implies a REOPEN of m1 after t13 while the coach at t13 said it cannot change the verdict — a mixed message to her. I cannot see rows; flagged.
- **A8 Objection turns (tD2 t13, nB1 t4)**: GAP-x7 HOLD. A «which?» card is ALLOWED once (the coach did not ask which) but not required —
  she names the forecast and (nB1) there is only one. A REOPEN is acceptable only if the verdict is then left to her own words; never two settles.
  Calibration hand count keeps the settled verdict (m1 hit, n1 miss); if the page reopens, the row must end as her later word or stay open.
- **A9 s32 t6** the coach says 53 «کنارِ برآوردت می‌نشیند» — not a question and leaning toward a pick; I count it as not asking ⇒ page card REQUIRED.
- **A10 s20 t8 «پر نشد هنوز»** after the due (day 24 > 20 Jan) = miss, not hesitation.
