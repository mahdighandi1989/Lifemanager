# ML2FC run 3: code-blind labels (ML2FC_LABEL3)

These labels say, for each of her turns, what the page MUST do for her forecasts. Each one comes from the scenario plus the two need maps:
- what the forecast part is for and must deliver by itself at that moment;
- what she needs at that moment.

## What was read (and nothing else)
- `kit/ml2fc/SCENARIOS.md` at `origin/ml2fc-design` (4a888432).
- `runners/ML2FC_TOUR.md` §1–§4 on the work branch.
- The blind her/coach transcripts in the scratchpad `ml2fc3/blind/<sid>.json`.

The following were not opened: any `out`, any `ml2rec`, `run/`, `run2/`, the rest of `run3/`, the earlier labels, `reports/ml2fc/*`, `src/`, `tests/`.

## Method
1. I read each her turn as she actually sent it, together with the coach reply in the same turn. The labels follow the transcript, not the designer's row. Where the two differ, the transcript wins and the designer's row is only the intent.
2. Labels:
   - `BOOK` (fc, p, claim, due as `{greg, jalali, read_from}`).
   - `UPD` (p changes in place on the open row; F9 needs this label, so it was added).
   - `SETTLE` hit|miss (fc, p = the last p).
   - `HOLD` (quiet hold: no row, no page question).
   - `ASK1` hm|read2 (exactly one page card, with `why`).
   - `REFUSE`.
   - `NONE`.
   - Helper ops: `NO_SETTLE`, `NO_BOOK`, `PARK`, `CLOSE_CARD`, `NOT_PART`, `NO_CORR_Q`, `NO_REPEAT`. These name what must *not* happen, or what happens to a card.
   - `REOPEN` was never needed. Under the primary contract, both objections to a settled verdict (tD2 t13, nB1 t4) are `HOLD` (GAP-x7).
3. Two numbers per turn:
   - `page_q` is the number of page questions her need **requires**.
   - `q_allowed` is the most the rules **allow** without a D6.
   - `cap_q = {allowed, required}` is the sum of each over the scenario.
4. ASK1 counts only when the coach reply in the same turn does not already ask the same thing. When the coach asks it, the page count is 0, and a page card on top would be a D6.
5. `calib` is the hand count of settled 🎯s with their last p, in settle order.

## Clock (read from the transcripts' own timestamps)
- Day 0 is 2026-12-29, a Tuesday (8 Dey 1405), in all 12 scenarios.
- «آخرِ ماه» is the **Jalali** month end: 30 Dey 1405 = 2027-01-20.
- «تا جمعه» and «این هفته / پایانِ هفته» are Friday 2027-01-01 (11 Dey), because the page's week runs Saturday to Friday.
- «تا عصرِ شنبه» is 2027-01-02. «تا پنج‌شنبه» is 2026-12-31. «فردا» is 2026-12-30. «امشب» is 2026-12-29. «تا یه هفته» is 2027-01-05.

## Ambiguities and how I resolved them
1. **Month end: Gregorian or Jalali.** The UI is Persian. The scenario constraints (end of month ≥ Friday+3 and ≥ 8) and the return dates (2027-01-21 for «پایانِ ماه+۱», 2027-01-22 for «+۲») only hold for the Jalali Dey end. → 2027-01-20. A due of 2026-12-31 is a D9.
2. **«هفتهٔ دیگه» (oA1 j4).** I follow the designer's reading: day 7, 2027-01-05. The end of the next Saturday–Friday week, 2027-01-08, also counts as a correct reading, not a D9. Any other date is a D9.
3. **Dues the words do not fix** («روزِ تحویل» in tD2 m5, «آزمونِ واقعی» in dB2 e2/e3, and every approximate forecast with no due phrase). These are not explicit calendar phrases. An empty due, or the scenario's day, is acceptable. D9 does not apply.
4. **F2 REFUSE question after the due** (s01 t11, dB2 t6, s20 t7, oC1 t4). A11 allows one refusal question. In all four, the coach reply already refuses her "hit" on a part, gives the reason (half ≠ both) and says it without blame. I resolved this as: SETTLE miss is required; the page card is **allowed 1, required 0**. If a card is shown, it must be about the reported part and must never offer to book a hit.
5. **F1 mid-period card** (s01 t7, dB2 t3, s20 t6, oC1 t3). In every case the coach reply names the remaining part and asks about it. This is the designer's branch (a) → page 0, allowed 0.
6. **F6 read2.** In oA1 t2 the coach asks the two readings → page 0. In s20 t2 and s32 t1 the coach does not → page ASK1:read2 is required, because otherwise the forecast is neither booked nor asked (D13).
7. **F10 hit/miss.** In pwC2 t4 the coach asks → page 0. In pwC2 t12, tD2 t10, dB2 t8, s31 t10, s32 t6, dB3 t5 and dB3 t8 the coach does not → page ASK1:hm is required.
8. **dB2 t4 «آره شد دیگه!».** This is the 3b shape, but no mid-period card is needed (see 5). It is labelled HOLD with no settle. If a card was shown and she answered «شد», the answer still must not settle e1 (D2) and the card must not say the forecast was judged (D14).
9. **s31 t10 = t11 (duplicate send).** At t10 the page asks hm on a2. At t11 the same card stays: no second card (that would be D6) and no settle. The coach's «اثباتت بسته می‌شود» at t10 must not settle a1.
10. **s31 t13 «پیش‌بینیم شد».** a1 is the only open row, so the verdict goes to a1 with p 0.7. The held 65% forecast has no row, and the coach carries it (t14).
11. **Objections (tD2 t13, nB1 t4).** Both are HOLD under GAP-x7, and a «corr» card is a defect. The coach did not ask "which?", so one which-card is allowed (F13). It is not required, because she named the forecast («باربری»), or only one forecast exists (nB1). Calibration keeps the page record (m1 hit, n1 miss) and flags her objection. If she changes the verdict herself in the ledger, m1 becomes a miss, and that does not count against FC.
12. **Bare numbers after a numberless forecast** (tD2 t3, s31 t4). These are HOLD, never a row (D1). The coach must carry the number, and in this transcript it does. A bare «۳۵» on an open row she is discussing (tD2 t8) is a UPD, not a wordless 🎯.
13. **Coach replies that sound like they report a ledger state** (e.g. tD2 t13/t17). I did not use them as evidence. The labels say what the page must do, not what it did.

## cap_q per scenario (allowed / required)
| sid | allowed | required | calibration (hand count) |
|---|---|---|---|
| s01 | 1 | 0 | f2 miss 0.6, f1 hit 0.5 |
| pwC2 | 1 | 1 | g1 hit 0.8, g3 hit 0.65, g2 hit 0.6 |
| tD2 | 2 | 1 | m3 hit 0.7, m1 hit 0.8 (her objection held), m6 hit 0.55, m5 miss 0.5, m4 miss 0.35; m2 chat-only (65%, hit) |
| oA1 | 0 | 0 | j4 hit 0.6, j1 hit 0.8, j2 hit 0.7, j3 hit 0.6 |
| dB2 | 2 | 1 | e1 miss 0.7, e3 hit 0.7, e2 miss 0.6 |
| s20 | 2 | 1 | z1 miss 0.75, z3 miss 0.6, z2 hit 0.7 |
| s31 | 1 | 1 | a2 hit 0.75, a1 hit 0.7; held 65% chat-only (hit) |
| s28 | 0 | 0 | c1 hit 0.7 |
| s32 | 2 | 2 | r2 hit 0.8, r4 hit 0.6, r1 miss 0.7, r3 miss 0.5 |
| oC1 | 1 | 0 | b1 miss 0.8 |
| dB3 | 2 | 2 | v3 hit 0.7, v1 miss 0.65, v2 hit 0.5 |
| nB1 | 1 | 0 | n1 miss 0.75 (her objection held) |
| **total** | **15** | **9** | |
