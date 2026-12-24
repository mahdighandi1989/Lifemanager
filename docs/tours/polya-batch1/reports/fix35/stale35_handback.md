# Round 35 fixer «stale35» — staleness propagation and proposals (FIX35)

## ▶ RESUME
- **State: DONE.** Branch `fix35-stale35`, code head a68f420e (bundle `lla.aa71209ca5.js`), docs/report head = this commit. Local commits only; never pushed.
- Evidence: `S/stale35/` — BASE, NEW (13-run dumps), diff.md, cls_*.txt (per-run sys-line set diff), T_*.log (tests), qcount.js, base.html / new13.html.
- Nothing pending in this card. R33-D-15 (assigned late by the coordinator) not done — next cycle (see below).

## Gates (all on new13 = final code)
test_tour1_r35_stale35 12/12 NO ERRORS (red on base.html: 8 named checks fail, all ids); bind_oracle 373/373; r33_stale 16/16; r33_take, r33_fcast, r33_bigint, r34_disp (22 blocks), r32_corr (17 runs); r17_coach; r22–r30 correction tests and r26–r29 correction banks; r31_f8_pilot; r31_propagate — all green. `build.py --check` in sync; docs gate 14 passed.

## Replay (BASE = a94f8a8b vs NEW, 13 round-34 runs, 2330 turns; 383 changed turns in 11 runs; 0 unexplained)
| Run | Class | What |
|---|---|---|
| A_s08 | intended | A34-13: answer correction lists no numbers; take-back no longer marks the 7/11 proof «بر ۱۴ بنا بود» |
| A_s09 | intended | A34-5: 16640 stale, no number, label «۳۲ تا» |
| A_s01 | intended + 1 side effect | A34-33: 21.96, 0.37, 30 stale with 22.57 / ≈0.38 / 29.5M (text «با «۱۸٫۵ میلیون»»); 18.5⇒19 now lists 7 numbers ⇒ 23.18 / 0.39; side effect: «؟ کدام پیشنهاد را پذیرفتی؟» at «آره، همون ۲۳٫۱۸ درسته» (two items share 23.18; accept28 path, not mine) |
| A_s03 | intended | A34-16 + label «۴۸» |
| A_s04 | intended | labels «۵», «۱۱ میلیارد», «۶ نفر»; A33-16b «۲ ⇒ ۳» ⇒ no number |
| B_nB3 | intended | B34·D9 9,800; labels |
| D_tD1 | intended | R34-D-13 24.64 / 20,944; R33-D-11 contradictory «۳ میلیون ⇒ ۳ میلیون و ۶۰۰» ⇒ no number (3000 هزار ⇒ 3960 هزار kept) |
| C_s23 | intended | C29-14 1.75 ⇒ ≈1.36; C32-5 «۳ ⇒ ۳» (p16), «۳ ⇒ ۳٫۶»; all wrong numbers («۲٫۴», «۴», «۲٫۶۷», «۸ ⇒ ۸٫۵», «۸ ⇒ ۹٫۵») gone — «۳»/«۸» stale without number |
| C_pwC1, D_tD3 | intended | labels only (replaced value: «۲٫۵ هکتار», «۶ میلی‌متر», «۱۹۰») |
| A_s07 | environment | 4 turns: record ids/ms and 🎯 list order in eval output; no sys change (A31-33 as base) |
| A_pA2, D_pwD1 | unchanged | |
`r.e` storage-size/ids changes in A runs = environment (ids, ms timestamps) or side effect (stored provenance fields at035/src035/blk35 make records longer).

## Closed questions to her (distinct lines in the 13 NEW vs BASE dumps)
«از … حساب شده بود؟» 2 ⇒ 1; ❓ 8 ⇒ 8; «این‌جا هم عوض شود؟» 6 ⇒ 6; «کدام …؟» 20 ⇒ 21 (A_s01 accept28). Total 36 ⇒ 36. New non-question lines «بی پیشنهاد — …»: 6.

## Per id
| Id | Result | Proof |
|---|---|---|
| A34-5 | FIXED | r35 A_s09 (+ S35_ORPH/S35_LAB two-sided) |
| A34-13 | FIXED | r35 A_s08 (+ S35_ANS) |
| A34-33 | FIXED (216 not reached) | r35 A_s01 (+ S35_AMT) |
| A34-16 | FIXED | r35 A_s03 (+ S35_ORDRES) |
| B34·D9 | FIXED | r35 B_nB3 (+ S35_HELD) |
| R34-D-13 | FIXED | r35 D_tD1 (+ S35_PREV) |
| C29-14 | FIXED | replay C_s23 p12 (probe; no test) |
| C32-5 | PARTLY (no wrong number; p21/p22 «۳» no number, not 4.8/5.33) | replay C_s23 |
| C32-7 | PARTLY («۸ ⇒ ۸٫۵» gone; «۸» still listed, no number) | replay C_s23 |
| C29-10 | NOT FIXED («۵۴ میلیون ⇒ ۶۰ میلیون» still; S35_MAG showed no effect in replay) | replay C_pwC1 |
| C28-14, C29-10/C30-15 | NOT FIXED | not reached |
| A33-16b | PARTLY (wrong «۲ ⇒ ۳» gone; still listed) | replay A_s04 |
| A31-33 | OPEN (as base) | ruling: model `calc` provenance |
| A33-17, A33-20 | NOT FIXED / not reached | |
| R33-D-15 | NOT DONE — next cycle | coordinator assignment came after the final gates |
