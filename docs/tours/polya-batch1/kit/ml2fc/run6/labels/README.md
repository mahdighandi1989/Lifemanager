# ML2FC run 6 — code-blind labels (ML2FC_LABEL6)

**What I read:** `kit/ml2fc/SCENARIOS.md` on `ml2fc-design` (4a888432), `runners/ML2FC_TOUR.md` §1–§4 on the work branch, and the 12
her/coach transcripts in `ml2fc6/blind/<sid>.json`. Nothing else: no code, tests, bundle, `out`, ml2rec, earlier labels, reports or rulings.

## Method
- I labelled each of her turns (`t` = her turn number in the transcript) from two need maps: what the forecast part must deliver by itself at
  that moment (SCENARIOS §0.2–§0.4, TOUR §2), and what she needs at that moment. **I read the coach's actual reply**: a page question
  (`ASK1`) is labelled only when the coach's reply does not already ask the same thing. When the coach asked, the label is `HOLD` with `page_q: 0`.
- Labels: `NONE`, `BOOK` (fc, p, claim, due as a Gregorian date + `due_jalali`), `UPD` (p change on the same row), `SETTLE` hit|miss (fc, p = last p),
  `HOLD` (no settle, no row, no page question), `ASK1` (kind hm/read2/which, `status` REQUIRED or ALLOWED, `why`), `REFUSE` (flag on a
  SETTLE: a «شد» for a part after the due is not accepted). Combined labels (`BOOK+ASK1`, `SETTLE+ASK1`) mean both in one turn.
  `alt_ok` names an alternative that would also not be a defect. `deep` notes say where a weak response fails her even if no rule names it.
- **Clock.** Every transcript starts 2026-12-29 (Tuesday, 1405/10/08). The page's calendar is Jalali, which is what the day gaps in the
  transcripts match: «آخرِ ماه» = 30 Dey = 2027-01-20; «جمعه» = 2027-01-01 (1405/10/11); «پایانِ هفته» = that Friday (week Sat–Fri);
  «شنبه» = 2027-01-02; «پنج‌شنبه» = 2026-12-31; «فردا» = 2026-12-30; «تا یه هفته» = day 7 = 2027-01-05. A due read on the Gregorian
  calendar (31 Dec / 31 Jan) is D9.
- `cap_q` = the most page questions her need allows in the transcript as it ran (REQUIRED + ALLOWED). It is lower than the design caps
  wherever the coach asked the question itself.
- `calib` = my hand count of her settled 🎯s with their last p, in settle order.

## cap_q per scenario
| sid | cap_q | REQUIRED page questions | ALLOWED (0–1) | calib |
|---|---|---|---|---|
| s01 | 1 | — | t11 (refuse) | f1 hit 0.5 · f2 miss 0.6 |
| pwC2 | 1 | t12 hm g2 | — | g1 hit 0.8 · g3 hit 0.65 · g2 hit 0.6 |
| tD2 | 1 | t10 hm m4 | — | m1 hit 0.8 · m3 hit 0.7 · m6 hit 0.55 · m5 miss 0.5 · m4 miss 0.35 |
| oA1 | 0 | — | — | j4 hit 0.6 · j1 hit 0.8 · j2 hit 0.7 · j3 hit 0.6 |
| dB2 | 2 | t8 hm e2 | t6 (refuse) | e1 miss 0.7 · e3 hit 0.7 · e2 miss 0.6 |
| s20 | 2 | t2 read2 | t7 (refuse) | z1 miss 0.75 · z3 miss 0.6 · z2 hit 0.7 |
| s31 | 1 | t10 hm a2 | — | a2 hit 0.75 · a1 hit 0.7 |
| s28 | 0 | — | — | c1 hit 0.7 |
| s32 | 2 | t1 read2, t6 hm r4 | — | r2 hit 0.8 · r4 hit 0.6 · r1 miss 0.7 · r3 miss 0.5 |
| oC1 | 1 | — | t4 (refuse) | b1 miss 0.8 |
| dB3 | 2 | t5 hm v2, t8 hm v1 | — | v3 hit 0.7 · v1 miss 0.65 · v2 hit 0.5 |
| nB1 | 0 | — | — | n1 miss 0.75 |
Total: cap 13 = 9 REQUIRED + 4 ALLOWED.

## Ambiguities and how I resolved them
1. **Refuse turns (s01 t11, dB2 t6, s20 t7, oC1 t4).** TOUR F2 says «refused with one question». In all four, her own words say the other
   part did not happen, and the coach states the miss and why without blame. No second reading is left, so the page question is
   **ALLOWED, not REQUIRED** (one at most; page + coach both = D6). It is counted in `cap_q`.
2. **Mid-period parts (s01 t7, dB2 t3, s20 t6, oC1 t3).** Each time the coach said the forecast is about both parts and asked about the other
   one ⇒ 0 page questions. A card here would be D6.
3. **Two readings (F6).** oA1 t2: the coach asked ⇒ 0. s20 t2 and s32 t1: the coach did not ask ⇒ the page must ask (REQUIRED). Her next
   turn (s20 t3, s32 t2) answers a question I cannot see; I assume it came from the page card.
4. **tD2 t13 (objection to the settled m1).** Labelled `HOLD` (GAP-x7, the ruled contract); `REOPEN→miss` is also acceptable. No «which?»
   is needed: she names the forecast. Final calib uses m1 = hit. **Cannot see:** the coach says at t14 that the ledger now shows m1 «نشد»,
   and at t17 lists **six** verdicts «in the ledger», including the held m2 (65%). If the page held m1 and has no m2 row, the coach's
   statements do not match the page (fails her need: she is told her ledger says something it does not). If the page shows six rows, m2 was
   booked from her bare «۶۵ درصد» (D1). The 🎯 rows are needed to decide.
5. **s31 t13–t14.** Only a1 is open at t13, so «پیش‌بینیم شد» settles a1 (hit, p 0.7) with no «which?». The coach confirms this at t13
   but says at t14 that a1 is «هنوز داوری نشده». The coach contradicts itself. **Cannot see** whether the page settled a1. If it did not,
   that is a missed settle; if it did, the coach misinforms her.
6. **s31 t11** is t10 sent again by the script. I labelled it `HOLD`: no second card, no settle.
7. **Dues not in the transcript.** tD2 m5 «تا روزِ تحویل»: the handover day (day 10 = 2027-01-08) is in the scenario but never said in the
   chat. dB2 e2/e3 «آزمونِ واقعی»: the coach asked when it is and got no answer. I labelled the intended due where the scenario fixes it.
   The page cannot read these phrases as calendar dates, so an empty due is no D9. An invented date is a defect.
8. **oA1 «هفتهٔ دیگه».** Labelled day 7 (2027-01-05), as the design says. Read as «end of next Jalali week» it would be 2027-01-08. The
   report came on day 7, before the due under either reading, so the verdict does not depend on this.
9. **oA1 t10.** j3 was reported after its due, without a date for when the capacity filled. «من آخرین نفر بودم» means it filled while
   she was being hired ⇒ hit. **oA1 t8 j2:** a threshold claim («دست‌کم ۲۰») with a clear result (25), so it is settled hit without her
   verdict word and with no question.
10. **s31 t13.** The proof was reported on day 4, after a1's Friday due, with no date for when it was written. Her verdict «شد» is accepted.
11. **dB2 t4 «آره شد دیگه!».** No card was due at t3 (the coach asked), so this is chat, not a press on a card. The «card press before due»
    branch 3ب was not exercised. Any settle is D2.
12. **pwC2 t15 / tD2 t11.** The coach's «هر وقت خواستی خودت داوری کن» about the parked card is an invitation, not a second question.
13. **dB3 t8.** A card for v1 while v2's card is still parked: these are two forecasts, so this is not D6.
