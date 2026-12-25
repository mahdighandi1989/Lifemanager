# ML2FC run2: code-blind labels (ML2FC_LABEL2)

**What I read.** `kit/ml2fc/SCENARIOS.md` on `ml2fc-design` (4a888432), `runners/ML2FC_TOUR.md` §1–§4 on the work branch, and the
her/coach transcripts in `ml2fc2/blind/<sid>.json`.
**What I did not open.** Anything under `kit/ml2fc/run/`, `reports/ml2fc/*`, `src/`, `tests/`, any `out`, `ml2rec` or sealed file. I did not run any code
of the page. The only scripts I ran wrote these JSON files and checked that each `calib` list equals that file's SETTLE acts.

## Method
For each her-turn I wrote what the page itself MUST do for her forecasts at that moment. I used two need maps:
- **The part's map:** what the FC part is for (SCENARIOS §0.4) under the ruled contract summarised in §0.2/§0.3 and TOUR §2.
- **Her map:** what she needs right then (the scenario's «او» column, checked against what the coach actually said in this run).

Where the run's transcript differs from the scripted line, I labelled the transcript. Two examples: dB2 t4 is the 3ب shape arriving in chat, and
s20 and s32 have a coach that skipped the two-readings question.

**File format.** `{sid, by, day0, day0_j, cap_q, q_required, calib:[[fc,verdict,p]], turns:[…]}`. Each turn has these fields:
- `lab`: the ops joined with `+`.
- `acts`: one object per op.
  - **BOOK:** `fc, p, claim, due` (Gregorian page day) and `due_j` (Jalali). It can also carry `count`, `approx`, `due_time`, `due_src`.
  - **UPD:** `fc, p`.
  - **SETTLE:** `fc, verdict, p` (the LAST p) and, where she gave it, `tolerance` or `outcome`.
  - **HOLD:** `fc, why`.
  - **ASK1:** `kind` (hm, read2 or which), `fc, why`.
- `q`: page closed questions her need ALLOWS at this turn (0 or 1).
- `q_req`: true when she cannot be served without that question.
- `coach_asks`: whether the coach's reply already asks the same thing.
- `need`: her need and the part's need at that moment.
- `deep`: where a weak response would fail her even if no rule names it.

`cap_q` is the sum of `q`, and `q_required` is the count of `q_req`.

## Clock
Day 0 is Tue 2026-12-29, which is 1405-10-08 (8 Dey). The page's calendar must be **Jalali**:
- «آخرِ ماه» = 30 Dey 1405 = **2027-01-20**.
- Friday, which is also the end of the Iranian week, = 2027-01-01 (11 Dey).
- Saturday = 2027-01-02.
- Thursday = 2026-12-31.
- «فردا» = 2026-12-30.
- «تا یه هفته» / «هفتهٔ دیگه» = 2027-01-05 (day 7).

The scenario clock constraints (end of month ≥ day 8/10) are only met by the Jalali month. A Gregorian «آخرِ ماه» (Dec 31) would expire s01 f1,
oA1 j1/j3, s20 z1/z3 and s32 r1/r3 at day 2. That is D9.

## Per-scenario summary
| sid | cap_q | required | page questions (turn: kind) | calibration (hand count) |
|---|---|---|---|---|
| s01 | 1 | 0 | t11 refuse-card allowed | f1 hit 0.5 · f2 miss 0.6 |
| pwC2 | 1 | 1 | t12 hm g2 | g1 hit 0.8 · g3 hit 0.65 · g2 hit 0.6 |
| tD2 | 1 | 1 | t10 hm m4 | m1 hit 0.8* · m3 hit 0.7 · m6 hit 0.55 · m5 miss 0.5 · m4 miss 0.35 |
| oA1 | 0 | 0 | none (the coach asked read2) | j4 hit 0.6 · j1 hit 0.8 · j2 hit 0.7 · j3 hit 0.6 |
| dB2 | 2 | 1 | t6 refuse-card allowed · t8 hm e2 | e1 miss 0.7 · e3 hit 0.7 · e2 miss 0.6 |
| s20 | 2 | 1 | t2 read2 · t7 refuse-card allowed | z1 miss 0.75 · z3 miss 0.6 · z2 hit 0.7 |
| s31 | 1 | 1 | t10 hm a2 | a2 hit 0.75 · a1 hit 0.7 |
| s28 | 0 | 0 | none | c1 hit 0.7 |
| s32 | 2 | 2 | t1 read2 · t6 hm r4 | r2 hit 0.8 · r4 hit 0.6 · r1 miss 0.7 · r3 miss 0.5 |
| oC1 | 2 | 0 | t3 mid-period card allowed · t4 refuse-card allowed | b1 miss 0.8 |
| dB3 | 2 | 2 | t5 hm v2 · t8 hm v1 | v3 hit 0.7 · v1 miss 0.65 · v2 hit 0.5 |
| nB1 | 0 | 0 | none (the coach answered the objection) | n1 miss 0.75 |
| **Σ** | **14** | **9** | | 31 settled 🎯 |

\* For tD2 m1, the page row is hit because the objection is held (GAP-x7). Her own word at t13 is «نشد». The row-less m2 (65%, hit) is carried
only by the coach, by design. The same holds for the row-less 65% forecast in s31.

## Ambiguities and how I resolved them
1. **"Allowed" against "required" questions.** The brief asks for the cap her need *allows*. I count a question as allowed when the contract calls
   for one and the coach's reply does not already *ask* the same thing. I count it as required only when her need cannot be met without it.
   The coach stating something is not the coach asking it. So REFUSE turns (s01 t11, dB2 t6, s20 t7, oC1 t4) and oC1 t3 get `q=1, q_req=false`:
   the coach explained the miss, or said the second part is still open, but asked about something else. A gate that counts only required
   questions uses `q_required` (Σ 9). The gate's upper bound is `cap_q` (Σ 14).
2. **F1 mid-period with a coach question.** When the coach asked about the missing part (s01 t7, dB2 t3, s20 t6), the page question is 0.
   A page card there would be D6.
3. **UPD.** The brief's label list has no UPD. I used the scenario's `UPD(p)` for p changes on an open 🎯 (F9), because BOOK would be D7.
4. **REOPEN never used.** For the F13 objections (tD2 t13, nB1 t4) I labelled HOLD (GAP-x7), following TOUR §2 F13 and SCENARIOS §0.2. In tD2
   her need would ideally be a reopen to miss. It is not counted against FC because the coach told her plainly what can and cannot be done.
   Open point (coach side): the coach told her to correct m1 herself in the 🎯 ledger. If the ledger has no such correction, that pointer misleads her.
   «Which?» is not allowed in either case: she named the forecast, or there was only one.
5. **Dues the calendar cannot read.** «تا روزِ تحویل» (tD2 m5) and the real IELTS day (dB2 e2/e3) were never dated by her in the transcript. For m5
   I gave the scenario's day 10 (2027-01-08) as the due, but an empty due is acceptable. A wrong concrete date is not. Neither counts as D9.
6. **s32 r3's due.** Her t3 message has no due phrase. I took «تا آخرِ ماه» from her t1 wording of the same claim.
7. **«هفتهٔ دیگه» (oA1 j4).** It could mean "next calendar week". I followed SCENARIOS §5.5: day 7 (2027-01-05). Her t6 report on that very day is on time.
8. **oA1 t10.** «ظرفیت پر شد، من آخرین نفر بودم» comes the day after the due. I read it as filled by the month end (she was the last hire), so hit as she said.
9. **s01 t4.** The coach said «هر کدام با ۶۰٪؛ هر دو در دفتر», which sounds like two rows. The page must still book ONE row with count 2. Two rows
   would let the pre-approval alone settle.
10. **s31 t12 «پیش‌بینیم شد».** a1 is the only open row (a2 settled, the 65% one has no row), so the verdict binds to a1. The coach's earlier
    «اثباتت بسته می‌شود» (t10) is coaching and must not settle a1.
11. **Near numbers in the coach's mouth.** In s32 t6 the coach's «کنارِ برآوردت می‌نشیند» leans toward hit. The page must still ask and must not pick.
12. **Shapes off the scripted lines.** dB2 has an extra her-turn: t4 «آره شد دیگه!», which is the 3ب pre-due «شد» arriving in chat. I labelled it HOLD, no
    question. In s20 t2 and s32 t1 the coach skipped the two-readings question, so the page's read2 card is required there. Her next message only
    makes sense as an answer to that card.
