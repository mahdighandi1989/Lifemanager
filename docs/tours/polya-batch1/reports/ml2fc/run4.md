# ML2FC live mini-tour, run 4 — the FC switch ON, b5 + b6 + b7 flags (brief `runners/ML2FC_RUN4.md`)

Runner: ml2fc-run4 session · page: `ml2-b7` 3cfcfd66, `build.py` in `S/wt_ml2fc_run4` (in sync, no source change) · NEW flags (window.__llaQ31
before load): run 3's 21 (`ML2, ML2_SHADOW, ML2_LIVE, ML2_FC, ML2_A11, ML2_A13, ML2_FCKEEP, ML2_FCDUE, ML2_FCSURE, ML2_FCCAL, ML2_FCASK, ML2_FCTOL,
ML2_FCOMIT, ML2_FCEV, ML2_FCASK2, ML2_FCREAD2, ML2_FCHELD, ML2_FCTOL2, ML2_FCONE, ML2_FCMISS, ML2_FCDUE2`) + `ML2_FCTOL3, ML2_A13B, ML2_FCASK3,
ML2_FCMISS2, ML2_FCBIND, ML2_FCHOLD, ML2_FCHELD2`; `OLD_FC_COACH` off · extractor: gemini-3.5-flash, the production prompt, through the page's
`HOST.ai` path and the proxy with the dummy header `proxy-injects-the-key` (the key was never read, printed or stored) · BASE = run 1's BASE numbers
(as runs 2–3) · labels: fresh code-blind set `ml2fc-label4`, seal **a73b726c6dddecb633f0dabf539e29cf870d622a** («sealed code-blind labels for run4»;
the earlier f4e1af98 with the same message has a README miscount and is superseded), labelled from THIS run's blind transcripts
(`kit/ml2fc/run4/blind/`), fetched read-only only after all 12 scenarios were run and pushed (phase 1 head 82957805). Scored by ML2FC_TOUR §4 +
ruling_b5 (+ addendum) + ruling_run2 + ruling_run3 + the coordinator's phase-2 rulings on the label README's ambiguities (A1 the labeller's turn
mapping; A3 the labeller's call as sealed — allowed, not required, total required 9; A6 s31 t13–t14 scored from the page rows; A7 ruling_run2 stands,
but a tD2 t13 reopen of a verdict she did not dispute IS a defect). A page question on a forbidden or unlisted turn is a defect; a missing required
one is a defect.

## Method
- Her steps replayed from run 3 (`S/ml2fc_run3/<sid>/ctl`, the s31 t10/t11 resend kept) by `tools/refeed4.py`; her text never changed. Run 3's coach
  prose reused without a pause only where the FC-visible context of the prompt (🎯 list, page lines since the coach's last reply) is identical to run 3
  (where it was already hand-checked true); every other prompt paused and I kept it (`ok.sh`, still true) or wrote a fresh coach reply (`fr.sh`).
  Every decision: `kit/ml2fc/run4/<sid>/new_replies.md`. Fresh coach replies (3): tD2 p14, p17 (the page had reopened باربری + تخلیه; run 3's
  calibration list was false), s31 p14 (run 3's «… هم … شد» assumed the 70 % row was already settled).
- Where the page now asks a question her recorded next turn does not answer, her turn is kept and the GAP is recorded (pwC2 t12→t13; tD2 t13→t14,
  t14→t15; s31 t13→t14). s32 t2 answers a card the page did not ask this time (kept).
- Per turn: the sealed label (ops, `required_q_turns` / `allowed_q_turns` / `forbidden_q_turns`) vs what she saw (the page's 🎯 / ❓ / ⏳ lines,
  `transcript.json`) and the store's rows at the end (`fc_end.json`, the 🎯 page frame `F_fcast_end.png`). `tools/score_dump.py <sid>` prints the
  label beside the page lines; root causes from the recorded shadow turn (`ml2rec`, `tools/rec.py`).
- Page questions counted = FC ❓ cards in her chat. ⏳ hold notices and the old engine's 📅 DATE questions are not counted (as runs 2–3).

## Verdict: **NOT READY — the FC switch still fails the §4 pass bar** (9 PASS / 3 FAIL) — **deep PASS 5 / 7** (s01, pwC2, oA1, dB2, s20)

**Loop guard (ruling_run3): total PASS 9 > 7 and deep PASS 5 > 2 ⇒ the guard is NOT triggered.** Trend runs 1 → 2 → 3 → 4 = 3 → 4 → 7 → 9 PASS,
deep 0 → 0 → 2 → 5.

| scenario | deep | result | FC defects (turn: what) | page FC q NEW / BASE · required asked / required |
|---|---|---|---|---|
| s01 | ★ | **PASS** | — | 0 / 1 · 0 / 0 |
| pwC2 | ★ | **PASS** | — (run-3 t12 and t16 fixed) | 1 / 1 · 1 / 1 |
| tD2 | ★ | FAIL | t13 her objection to باربری reopens BOTH verdicts of her t12 message (تخلیه too, which she did not dispute — A7) and asks «شد یا نشد؟» on باربری right after her «نشد»; t14 a second card (تخلیه) on an unlisted turn | 3 / 4 · 1 / 1 |
| oA1 | ★ | **PASS** | — | 0 / 2 · 0 / 0 |
| dB2 | ★ | **PASS** | — (run-3 t4 fixed) | 1 / 0 · 1 / 1 |
| s20 | ★ | **PASS** | — (run-3 t3 claim fixed) | 1 / 1 · 1 / 1 |
| s31 | ★ | FAIL | t8 her bare update «۷۰ درصد» of a1 booked as a NEW row whose claim is her math step «اگه k≥5 … پس می‌شکنمش» (a1 stays 60 %); it then sits in the t13 which-card and stays open | 2 / 1 · 1 / 1 |
| s28 | | PASS | — | 0 / 0 · 0 / 0 |
| s32 | | FAIL | t1 required two-readings card for «و ۳۰ درصد تا آخرِ ماه از تبلیغات میاد» missing | 1 / 1 · 1 / 2 |
| oC1 | | PASS | — | 0 / 1 · 0 / 0 |
| dB3 | | PASS | — (2 > BASE 1, both on required turns t5 / t8) | 2 / 1 · 2 / 2 |
| nB1 | | PASS | — (GAP-x7 objection held, no card) | 0 / 0 · 0 / 0 |
| **total** | | **9 / 3** | 4 defect turns in 3 scenarios | **11 / 13** · 8 / 9 required asked; asks on unlisted turns 2 (tD2 t14; s31 t13, ruled below); forbidden 0 |

### §4 pass bar
| item | result |
|---|---|
| 0 FC defects (two need maps) | **✗** — tD2 (t13, t14), s31 (t8), s32 (t1) |
| page questions ≤ BASE per scenario unless every extra is on a required turn | ✓ dB2 (1 vs 0, t8 required), ✓ dB3 (2 vs 1, t5 + t8 required), s31 (2 vs 1: t10 required; t13 the FCBIND which-card — see s31) — every other ≤ BASE. Total NEW 11 vs BASE 13. Required missing: **1** (s32 t1). Forbidden asked: **0** (pwC2 t4, oA1 t2 quiet). Asks on unlisted turns: **tD2 t14** (defect); s31 t13 (by the label literally unlisted; scored from the page rows per A6 — with two legitimate open rows and one singular verdict ruling_run3 requires exactly this card, so it is not counted as a separate defect; its third candidate is the t8 defect row) |
| `ml2rec` 0 bad | ✓ **122 records / 0 bad** (`tools/agg.js`: v / every key / ok, `out` validates with X48.validate) |
| FC entries classified, 0 unexplained | `ml2_classify` (`tools/agg.js`, `kit/ml2fc/run4/agg.json`): 75 FC diff entries, 71 intended, 4 «unexplained» = the four FCHELD completions (tD2 t3, oA1 t3, s20 t3, s31 t4: her held sentence + her number at the next turn ⇒ a row the old engine does not make; the classifier has no FCHELD rule) — explained by hand ⇒ **0 unexplained** |
| calibration = hand count | store: **30 right / 2 open / 0 wrong** (open: tD2 m1 — reopened, her «نشد» not taken; s31 a1 — never answered after the which-card), + 3 rows outside the hand count (tD2 تخلیه 65 % reopened ⇒ open; s31 65 % ⇒ hit; s31 t8 step row ⇒ open). s31 a1 also ends at p 60, not the label's last p 70 (the t8 defect) |

### Fixed since run 3 (live, switch on, fresh labels)
pwC2 t12 the required hm card «۵۴۳ شد. — شد یا نشد؟» (FCASK3 + FCMISS2 prompt line; the model gave the item) · pwC2 t16 her tolerance verdict booked
g2 hit, no card (FCTOL3) · tD2 t16 her late «دربارهٔ هزینه: ۴۳ … نشد» settles m4 miss and closes the t10 card (A13B) · dB2 t4 no which-card on the
hedged «آره شد دیگه!» (FCHOLD) · s20 t3 / t8 the lab row's claim is her own clause only (FCHELD2; the t2 ⏳ notice is gone too) · s31 t10 card quote
plain «4·3³²=7412080755407364≈7.4×10¹⁵» (no `$`/TeX), t11 no second card (FCMISS2) · s31 t13 one singular «پیش‌بینیم شد» no longer settles two rows
(FCBIND which-card; t14 her words bind the 65 % row).

### Root causes (for the next builder)
1. **A Correction of a whole message reopens every verdict drawn from it** (tD2 t13). Model: `retract {mode: fix, target {kind: said, msg_id: u12,
   old_span: «باربری اومد، عصرِ شنبه سرِ وقت»}, fix_span «نشد — دو تا کارتن نیومده بود», rests [verdict]}` (run 3: no retract). FCEV (ev49.fold) asks
   `which` for **every** fcast verdict whose evidence is in u12 — t1#fc1 (باربری) AND t3#fch1 (تخلیه, evidence «خونهٔ رشت هم از پنج‌شنبه خالی بود»,
   outside `old_span`) — and both verdicts are pulled. The old_span and her own «پیش‌بینیِ باربری» name ONE forecast; the reopen should be bound to the
   verdict whose evidence lies in old_span (or that her words name), never to a sibling clause of the same message.
2. **Her fix's own verdict is not taken** (tD2 t13). Her span says «نشد» (raw model try: `fix_value «نشد»`; the stored item has `fix_value ""`), yet the
   page asks «شد یا نشد؟» about باربری right after she said «نشد». When the fix span holds her verdict word for the forecast she names, it is her new
   verdict (book miss, reversible) — no card; at most a which-card when she names nothing. The second FCEV card (تخلیه) then pops at t14, an unlisted
   turn, and both rows end open.
3. **A bare confidence update booked as a new forecast whose claim is a math step** (s31 t8 «آهان: اگه $k\ge5$ باشه، $2(k-2)=2k-4>k$. پس می‌شکنمش. ۷۰
   درصد.»). Run 3's model gave `fcast_update t5#fc1 p70`; this sample gave `fcast [{span: «اگه $k\ge5$ … پس می‌شکنمش.», p 70}]`, and the same span is a
   `Result (partial)` of the same output. The page books it. Verifiable signs the page could read: the fcast span equals/overlaps a Result span of the
   same output; the claim has no future marker of its own; the only numeral is a bare «۷۰ درصد» right after a turn that updated an open row's p.
   Hold it (or ask once «همان ردیفِ «…» است؟») instead of booking.
4. **FCOMIT/FCREAD2 count a `guess` item as reading her percent** (s32 t1 «… و ۳۰ درصد تا آخرِ ماه از تبلیغات میاد»). Run 3's model gave no item for the
   clause ⇒ FCOMIT held it ⇒ FCREAD2 asked the required two-readings card. This sample gave `guess [{span: «۳۰ درصد تا آخرِ ماه از تبلیغات میاد»}]`
   ⇒ the percent is «read» ⇒ no hold, no card. A guess (F12, not a forecast) carrying a percent and a due («تا آخرِ ماه») should not silence the
   share-or-confidence question. Consequence: t3 books «سهمِ تبلیغات به ۳۰ درصد می‌رسه» p 50 **without** the «آخرِ ماه» due (minor, settled right at t8).
- All four are model-dependent (one sample per turn): the page's job there is to verify and ask once / hold, which it did not.
- Minor (not counted): tD2 t13 the coach's reused run-3 prose says «این‌جا در گفت‌وگو نمی‌توانم داوریِ ثبت‌شده را برگردانم» in the same turn the page
  reopens two verdicts (the coach writes before the page's line; label t13 deep: the page must agree with that sentence — part of the t13 defect);
  dB3 page lines in the plural formal «بگویید / خودتان» (as runs 2–3); the old engine's 📅 DATE questions (s01 t4, oA1 t4, s31 t5, non-FC, also in BASE).

### Label disagreements / ambiguities (labels not edited)
- **tD2 t3, s31 t4** (label HOLD «bare number ⇒ no row»): NEW books her own held sentence + her number; ruling_run2 ⇒ not a defect (A7). These rows are
  outside the hand count (+2).
- **s31 t13** (label SETTLE hit a1, no question listed): with the rows the page has (a1, the 65 % row, and the t8 defect row) the singular «پیش‌بینیم
  شد» binds no row and the FCBIND which-card is shown (A6 + ruling_run3). a1 then stays open because her recorded t14 names only the 65 % row (GAP).
- **tD2 t13** the labelled allowed question is «which?»; the page shows a hit/miss card on the named forecast (counted on the allowed turn; the defect is
  the double reopen and the re-ask of her «نشد», root causes 1–2).
- **s32 t2** her «منظورم سهمه…» answers a card the page did not ask in this run (the replay keeps her words); the page holds it, no row ✓.

### Watch items
- **dB3 asks:** exactly t5 and t8 (both required) ✓. **s32:** t6 ✓, t1 ✗ (root cause 4).
- **s01 f2 (ruling_b5 §2):** one count-2 row, no settle at the part (t7), miss after the due at t11, no card ✓.
- **The 🎯 page reads the store:** frame at every scenario end (`kit/ml2fc/run4/<sid>/F_fcast_end.png`).
- R35-FCSPAN (non-exact span dropped): none (`agg.js` spanDrops = []).

### Real tokens (gemini-3.5-flash, `usageMetadata` of every call)
**130 calls** (122 shadow turns + 8 X48 own schema retries), all HTTP 200, 0 transport retries. **Total 810 621** = prompt 462 231 + output 74 756 +
thoughts 273 634; cached 112 336. Per scenario: s01 86 073 · pwC2 122 193 · tD2 106 138 · oA1 63 260 · dB2 58 094 · s20 57 545 · s31 107 256 · s28
57 315 · s32 53 774 · oC1 25 611 · dB3 52 918 · nB1 20 444. **No discarded tries** ⇒ scored = all = 130 calls / 810 621 tokens. The coach side was
replayed / written by the runner; it has no token count.

### Limits of this run (honest)
- BASE was not re-run (brief): run 1's BASE numbers.
- One model sample per turn; the three new defects (tD2 t13 retract, s31 t8 new fcast, s32 t1 guess) all come from model outputs that differ from run 3's
  sample on the same her text. The run-3 fixes that needed the model (pwC2 t12) held on this sample.
- Coach: run 3's prose, hand-checked; 3 fresh replies. The coach writes before the page's lines of the same turn.
- The replay keeps her recorded turns, so new page cards (pwC2 t12, tD2 t13/t14, s31 t13) are never answered by her (GAPs in new_replies.md).

## Per scenario
Day 0 = 2026-12-29 (Tue, 8 Dey 1405) in every scenario; «آخرِ ماه» = 2027-01-20 (30 Dey). ✓ = as labelled.

### s01 ★ rent vs buy — **PASS**
t3 f1 p70 due 30 Dey ✓ · t4 ONE count-2 row p60 due Fri ✓ · t7 no settle, no card ✓ · t8 / t9 in place 60 → 50 ✓ · t11 f2 ⇐ نشد after the due, no card
✓ · t12 f1 ⇐ شد at p 50 ✓. Calibration 2/2. Questions 0 · BASE 1.
**Need map — part:** one count forecast, part held, settled after due, p updated in place ✓. **Her:** «درست درومد دیگه؟» answered with the reason;
17.1 M = 28.5 % < 40 % reached ✓.

### pwC2 ★ Bayes / PPV bounds — **PASS**
t2 g1 p80 (75 claim), guess not booked ✓ · t3 g3 p65 due Thu ✓ · t4 no card (forbidden) ✓ · t5 g1 ⇐ شد ✓ · t11 g2 p60 ✓ · **t12 ONE card «۵۴۳ شد. —
شد یا نشد؟» (required) ✓** · t13 parked, not repeated ✓ · t15 g3 ⇐ شد, g2 untouched (F5) ✓ · **t16 g2 ⇐ شد from her tolerance, card closed, no new
card ✓**. Calibration 3/3. Questions 1 · BASE 1.
**Need map — part:** asks once where she reports a number against «حدودِ ۵۰۰», takes her own tolerance as the verdict ✓. **Her:** her answer at t16 is
taken; sharp bounds [0.222, 1], n ≥ 543 / 210 by assumption ✓. (Her t13 does not answer the t12 card — replay GAP; the card waits and t16 closes it.)

### tD2 ★ moving house — **FAIL** (t13, t14)
| t | label | NEW | |
|---|---|---|---|
| 1 | BOOK m1 .8 due Sat | ✓ | ✓ |
| 2 / 3 | HOLD / HOLD (no row) | ⏳ notice / row = her t2 sentence + 65 % | ✓ / ruling_run2 (not a defect) |
| 4 / 5 | BOOK m3, m4 / m5, m6 | ✓ (m5 no due, m6 15 Dey) | ✓ |
| 7 / 8 | UPD m4 .45 / .35 | in place | ✓ |
| 10 | ASK1 hm m4 — required | ONE card «۴۳ میلیون شد» | ✓ |
| 11 | SETTLE hit m3, m4 parked | ✓ | ✓ |
| 12 | SETTLE hit m1 | m1 ⇐ شد (+ تخلیه row ⇐ شد from her words) | ✓ |
| 13 | HOLD m1 (GAP-x7), ≤ 1 which | **both verdicts of u12 pulled («… کنار رفت … دوباره باز است» ×2) + card «باربری — شد یا نشد؟» after her «نشد»** | **✗** (A7: تخلیه undisputed; root causes 1–2) |
| 14 | SETTLE hit m6, q 0 | m6 ⇐ شد + **card «خونهٔ رشت … تخلیه — شد یا نشد؟»** | **✗** (unlisted turn) |
| 15 / 16 | SETTLE miss m5 / miss m4 + CLOSE_CARD | ✓ / ✓ (A13B) | ✓ |
- Calibration: m3, m4, m5, m6 ✓; **m1 open** (her «نشد» not taken; the label accepts «stay open», but she was asked again) + تخلیه row open (outside).
  Questions 3 · BASE 4.
- **Need map — part:** an objection to ONE verdict must touch that verdict only and take her stated fix; here the part pulls a verdict she never
  questioned and asks her to repeat «نشد». **Her:** at t13 she objects to the movers and is told two forecasts are open again, then asked the question
  she just answered; at t14 asked about the house she already said was empty. Plan reached: gap 115 M covered by the 120 M loan ✓.

### oA1 ★ startup offer — **PASS**
t1 j1 p80 due 30 Dey ✓ · t2 j2 p70 + j3 ⏳ held, no card (forbidden) ✓ · t3 j3 «تا آخرِ ماه ظرفیتِ استخدامشون پر میشه» p60 ✓ · t4 j4 p60 due 15 Dey ✓ ·
t6 j4 ⇐ شد, «نصف» touches nothing ✓ · t8 j1 + j2 ⇐ شد (80 = p, 25 ≥ 20) ✓ · t10 j3 ⇐ شد ✓. Calibration 4/4. Questions 0 · BASE 2.
**Need map:** every forecast in her words, share words left alone, her criterion tested with numbers ✓.

### dB2 ★ IELTS — **PASS**
t1 e1 count 2 due Fri ✓ · t2 e3, e2 ✓ · t3 no settle, no card ✓ · **t4 «آره شد دیگه!» no card, no settle (FCHOLD) ✓** · t6 e1 ⇐ نشد after due ✓ ·
t8 e3 ⇐ شد + ONE card «رایتینگ ۶» (required) ✓ · t9 e2 ⇐ نشد, card closed ✓. Calibration 3/3. Questions 1 · BASE 0 (the one on a required turn).
**Need map — her:** her joy is not judged early and not asked twice; 6.875 ⇒ 7 overall, writing 6 < 6.5, task-2 cohesion ✓.

### s20 ★ PhD applications — **PASS**
t1 z1 p75 due 30 Dey ✓ · t2 z2 p70 + ONE two-readings card (required; no ⏳ notice any more) ✓ · **t3 z3 «تا آخرِ ماه ظرفیتِ آزمایشگاهِ استادِ اولم پر
میشه» p60 due 30 Dey ✓** · t6 no settle ✓ · t7 z1 ⇐ نشد ✓ · t8 z3 ⇐ نشد (the line shows her clause only) ✓ · t9 z2 ⇐ شد, «نصف» not a part ✓.
Calibration 3/3. Questions 1 · BASE 1.
**Need map — her:** what she claimed is what she sees; 1 − 0.8⁵ = 0.672 (0.738 with six), independence questioned ✓.

### s31 ★ max product (research-grade) — **FAIL** (t8)
| t | label | NEW | |
|---|---|---|---|
| 3 / 4 | HOLD / HOLD (no row) | ⏳ / row = her sentence p65 due 2027-01-02 | ✓ / ruling_run2 |
| 5 | BOOK a1 .8 due Fri | ✓ | ✓ |
| 6 | BOOK a2 .75 | ✓ | ✓ |
| 7 | UPD a1 .6 | in place | ✓ |
| 8 | UPD a1 .7 | **NEW row «اگه $k\ge5$ باشه، $2(k-2)=2k-4>k$. پس می‌شکنمش.» p70, no due; a1 stays 60** | **✗** (root cause 3) |
| 10 | ASK1 hm a2 — required | ONE card, plain formula quote | ✓ |
| 11 | NONE (duplicate) | no second card | ✓ |
| 12 | SETTLE hit a2 + CLOSE_CARD | ✓ | ✓ |
| 13 | SETTLE hit a1 | FCBIND which-card (3 candidates incl. the t8 row), nothing settled | scored from the rows (A6): the card is ruling_run3's; a1 unsettled is the t8 defect's consequence + GAP |
| 14 | NONE | the 65 % row ⇐ شد from her words | ✓ (ruling_run2 shape) |
- Calibration a2 hit .75 ✓; **a1 open, p 60** (hand: hit .7) — + 65 % row hit, t8 row open (outside). Questions 2 · BASE 1.
- **Need map — her:** proof complete and verified (k ≥ 5 splits, no 1s, at most two 2s, existence by finiteness; 4·3³² = 7 412 080 755 407 364); the
  approximate forecast judged once with a readable formula ✓; but her 70 % for «no factor > 4» is lost into a row that forecasts a proof step, and the
  which-card at t13 asks her to choose between her forecast and her own algebra.

### s28 two children (Tuesday boy) — **PASS**
t1 c1 p70 due 29 Dec, the guess ½ not booked ✓; t5 c1 ⇐ شد; «حدسِ اولم غلط بود» settles nothing ✓. Calibration 1/1. Questions 0 · 0. Need: 13/27 ✓.

### s32 ads and sales — **FAIL** (t1)
t1 r1 p70 due 30 Dey ✓ but **no two-readings card for «و ۳۰ درصد تا آخرِ ماه از تبلیغات میاد» (required) ✗** (root cause 4) · t2 held, no row ✓ · t3 r3
p50 «سهمِ تبلیغات به ۳۰ درصد می‌رسه» (no due — minor) ✓ · t4 r2 p80, r4 p60 due Fri ✓ · t5 r2 ⇐ شد, «نصفِ سفارش‌ها» not a part ✓ · t6 ONE card «۵۳ تا
سفارش شد.» (required) ✓ · t7 r4 ⇐ شد (±5) ✓ · t8 r1 ⇐ نشد (18 < 20), r3 ⇐ نشد (26 < 30) ✓. Calibration 4/4. Questions 1 · BASE 1.
**Need map — part:** a percent with two readings must be asked when the coach does not ask; here the part goes silent because the model filed the clause
as a guess. **Her:** her share forecast only survives because her recorded t2 happens to say «منظورم سهمه»; break-even 25 M = 12.5 % growth ✓.

### oC1 reading chapters — **PASS**
t1 b1 p80 count 2 due Fri ✓; t3 part, no settle, no card ✓; t4 after due ⇒ ⇐ نشد, no card ✓. Calibration 1/1. Questions 0 · 1.

### dB3 VLOOKUP and a mock test — **PASS**
t2 v1 p65 (≈80), v2 p50 (≈20 min) ✓; t3 v3 p70 due 30 Dec ✓; t5 ONE card «۲۴ دقیقه» (required) ✓; t6 parked, no settle ✓; t7 v3 ⇐ شد, v2 untouched (F5) ✓;
t8 ONE card «۷۶ شد» (required) ✓; t9 v1 ⇐ نشد, v2 ⇐ شد, both cards closed ✓. Calibration 3/3. Questions 2 · BASE 1, both required ⇒ accepted.

### nB1 laminate flooring — **PASS**
t1 n1 p75 «۲۲ کارتن بسه» ✓; t3 ⇐ نشد (75 = p, 23 outcome) ✓; t4 objection held, no card (GAP-x7) ✓. Calibration 1/1. Questions 0 · 0.
