# ML2FC live mini-tour, run 3 — the FC switch ON, b5 + b6 flags (brief `runners/ML2FC_RUN3.md`)

Runner: ml2fc-run3 session · page: `ml2-b6` b6df8e7a, `build.py` in `S/wt_ml2fc_run3` (in sync, no source change) · NEW flags (window.__llaQ31
before load): run 2's 14 (`ML2, ML2_SHADOW, ML2_LIVE, ML2_FC, ML2_A11, ML2_A13, ML2_FCKEEP, ML2_FCDUE, ML2_FCSURE, ML2_FCCAL, ML2_FCASK, ML2_FCTOL,
ML2_FCOMIT, ML2_FCEV`) + `ML2_FCASK2, ML2_FCREAD2, ML2_FCHELD, ML2_FCTOL2, ML2_FCONE, ML2_FCMISS, ML2_FCDUE2`; `OLD_FC_COACH` off · extractor:
gemini-3.5-flash, the production prompt, through the page's `HOST.ai` path and the proxy with the dummy header `proxy-injects-the-key` (the key
was never read, printed or stored) · BASE = run 1's BASE numbers (as run 2) · labels: fresh code-blind set `ml2fc-label3`, seal
**ea8d9aa330c9a3bd7532d80893c1601d998e5c66** («sealed code-blind labels for run3»), labelled from the blind transcripts of THIS run
(`kit/ml2fc/run3/blind/`), opened read-only only after all 12 scenarios were run and pushed (phase 1 head 0fae7196). Scored by ML2FC_TOUR §4 +
ruling_b5 (+ addendum: `q_allowed` / `page_q`) + ruling_run2; a violation of any helper op (NO_SETTLE, NO_BOOK, PARK, CLOSE_CARD, NOT_PART,
NO_CORR_Q, NO_REPEAT, UPD) counts as a defect (coordinator).

## Method
- Her steps replayed from run 2 (`S/ml2fc_run2/<sid>/ctl`) by `tools/refeed4.py`; run 2's coach prose reused only after a hand check against the
  page: every prompt whose FC context (🎯 list, page lines since the last reply) differs from run 2, or whose run-2 reply speaks of forecasts,
  paused; I kept it (`ok.sh`, still true) or wrote a fresh reply in the coach's role (`fr.sh`). Every decision: `kit/ml2fc/run3/<sid>/new_replies.md`.
- Every coach `fcast_verdict` removed (the store decides); `coach_state.fcast` removed from oA1 on (ignored under ML2_FC). The coach has no FC
  decider in this run ⇒ the page = the store (no «coach-masked» turns).
- Fresh coach replies (10): s01 p4 (one 60 % for the count-2 sentence); pwC2 p5, p16, dB2 p9, dB3 p9, tD2 p16 (the coach's own «ثبت شد / ثبت
  می‌شود» about booking her verdict dropped — it has no such action now); tD2 p6 (broken char «۲�１۲» ⇒ «۲۱۲»), p12 («بی‌ردیفت» false: the
  Rasht row exists), p17 (the cost row is still open; no go-action ⇒ no p18).
- Per turn: the sealed label (ops, `page_q` required, `q_allowed`) vs what she saw (the page's 🎯 / ❓ / ⏳ lines, `transcript.json`) and the
  store's 🎯 rows at the end (`fc_end.json`, the 🎯 page frame `F_fcast_end.png`); root causes from the recorded shadow turn (`ml2rec`).
- Page questions counted = FC ❓ cards shown in her chat. ⏳ hold notices and the old engine's 📅 DATE questions are not counted (as run 2).

## Verdict: **NOT READY — the FC switch fails the §4 pass bar** (7 PASS / 5 FAIL) — **deep PASS 2 / 7 (s01, oA1)**, up from 0 / 7 in run 2

**Loop guard (ruling_run2): deep PASS = 2 > 0 ⇒ the FC line does NOT stop on the guard**; trend run 1 → 2 → 3 = 3 → 4 → 7 PASS, deep 0 → 0 → 2.

| scenario | deep | result | FC defects (turn: what) | page FC q NEW / BASE · allowed / required |
|---|---|---|---|---|
| s01 | ★ | **PASS** | — | 0 / 1 · 1 / 0 |
| pwC2 | ★ | FAIL | t12 required hm card missing; t16 her tolerance verdict not settled + a card on a turn with 0 allowed (CLOSE_CARD/SETTLE g2 ✗) | 1 / 1 · 1 / 1 |
| tD2 | ★ | FAIL | t16 her explicit «دربارهٔ هزینه: ۴۳ … نشد» not settled, the t10 card never closes (SETTLE/CLOSE_CARD m4 ✗) | 1 / 4 · 2 / 1 |
| oA1 | ★ | **PASS** | — (run-2 S3 claim fixed: «تا آخرِ ماه ظرفیتِ استخدامشون پر میشه») | 0 / 2 · 0 / 0 |
| dB2 | ★ | FAIL | t4 a which-card on «آره شد دیگه!» (0 allowed; the coach already says it stays open) | 2 / 0 · 2 / 1 |
| s20 | ★ | FAIL | t3 the z3 row's claim carries the OTHER forecast and its confidence («… و ۷۰ درصد مطمئنم دعوت به مصاحبه میشم»), also in its t8 verdict line | 1 / 1 · 2 / 1 |
| s31 | ★ | FAIL | t11 a second card on the same forecast (NO_REPEAT ✗, broken quote «4\times10^{15}$»); t13 one singular «پیش‌بینیم شد» settles two forecasts | 2 / 1 · 1 / 1 |
| s28 | | PASS | — | 0 / 0 · 0 / 0 |
| s32 | | PASS | — (2 > BASE 1, both on `page_q` turns t1 / t6 ⇒ accepted) | 2 / 1 · 2 / 2 |
| oC1 | | PASS | — | 0 / 1 · 1 / 0 |
| dB3 | | PASS | — (2 > BASE 1, both on `page_q` turns t5 / t8 ⇒ accepted) | 2 / 1 · 2 / 2 |
| nB1 | | PASS | — (F13 objection held, no question) | 0 / 0 · 1 / 0 |
| **total** | | **7 / 5** | 7 defect turns in 5 scenarios | **11 / 13** · 15 / 9 (8 of 9 required asked; 3 asks on 0-allowed turns) |

### §4 pass bar
| item | result |
|---|---|
| 0 FC defects (two need maps) | **✗** — 5 scenarios (above) |
| page questions ≤ BASE per scenario unless every extra is on a `page_q` turn | ✗ dB2 (2 vs 0: t8 required, **t4 not allowed**); ✗ s31 (2 vs 1: t10 required, **t11 not allowed**); ✓ s32, dB3 (rises only on `page_q` turns); every other ≤ BASE. Total NEW 11 vs BASE 13. Required missing: **1** (pwC2 t12). Asks on 0-allowed turns: **3** (pwC2 t16, dB2 t4, s31 t11) |
| `ml2rec` 0 bad | ✓ 123 records / 0 bad (`ml2b6_tools/validate3.js`: v / every key / ok, out validates with X48.validate) |
| FC entries classified, 0 unexplained | every FC turn where NEW differs from the label is explained by a root cause below (by hand from `ml2rec`; `ml2_classify` was not run on run 3) — 0 unexplained |
| calibration = hand count | store: 30 right / **2 open** (pwC2 g2, tD2 m4 — the two unsettled defects) / 0 wrong, + 2 rows outside the hand count (tD2 m2, s31 65 % — the ruling_run2 shape) |

### Fixed since run 2 (live, switch on, fresh labels)
s01 t4 one count-2 row (FCONE) ⇒ no part settle, calibration 2 rows · pwC2 t5 her ±2 tolerance booked, no «نتوانستم داوری کنم» (FCTOL2) ·
tD2 t10 required hm card asked (FCASK2) · tD2 t5 no «Invalid Date» (FCDUE2) · oA1 t3 j3 claim without the ambiguous 60 % (FCHELD) · dB2 t8 required
hm card «رایتینگ ۶» (FCMISS), listening hit booked beside it · s20 t2 / s32 t1 the two-readings card (FCREAD2) · s31 t4 held claim = her full
sentence with due 2027-01-02 (FCHELD) · s32 t2 her share «۳۰ درصد» not bound as p, completed at t3 with p 50 · no coach decider (OLD_FC_COACH off).

### Root causes (for the next builder)
1. **Her own tolerance verdict reported `uncertain` by the model ⇒ a which-card, no settle** (pwC2 t16 «۵۴۳ برای من یعنی شد، تا ۱۰ درصد فرق»:
   `uncertain fcast_verdict [hit, miss]` ⇒ `ASK which`). FCTOL2's tolerance reading (|543 − 500| = 43 ≤ 10 % of 500) is applied only to a model
   verdict; the page could verify her words itself and book the hit.
2. **A13 refuses a late answer to a parked card that names its forecast** (tD2 t16 «دربارهٔ هزینه: ۴۳ برای من یعنی نشد، سقفم ۴۰ بود»; the model
   gave both `fcast_verdict miss t4#fc2` and `answers q_which_1`; skipped: «A13: … not the page question shown right before (held, Q4a)»). Nothing
   settles, the card stays open to the end. (Run 2 dB3 t9 bound the same shape via FCTOL «rules on the number the page asked about».)
3. **FCASK2 `asksSame` counts a coach question that holds one of her numbers for another matter** (pwC2 t12 «چرا «۳ رخداد»؟» — the 3 is in her
   message) ⇒ FCMISS quiet ⇒ required hm card on «۵۴۳ شد» vs «حدودِ ۵۰۰» missing; the model gave no item (`fcast_verdict: []`).
4. **FCMISS inside LaTeX and on a resent message** (s31 t10 / t11, her identical message sent twice): t10 card quotes raw «7.4\times10^{15}»;
   t11 FCMISS fires again (`q_which_2`, span «4\times10^{15}$» cut from the formula) while the t10 card on the same forecast is open ⇒ a second
   card (NO_REPEAT). A Q51 record `q_which_4` is also logged as asked at u13 although no line was shown (bookkeeping only).
5. **One singular verdict bound to two open forecasts** (s31 t13 «اثبات رو نوشتم … پیش‌بینیم شد»: the model gave two `fcast_verdict` on the same
   span; the page booked both). With two open rows a «which?» was needed; she names the second one only at t14. (The second row exists because
   of the ruling_run2 shape; the labeller, who had no row there, labelled SETTLE a1 only.)
6. **A hedged joy before the due ⇒ which-card although the coach covers it** (dB2 t4 «آره شد دیگه!»: `uncertain [t1#fc1, t2#fc1]` ⇒ card
   «❓ 🎯 «آره شد دیگه!» — شد یا نشد؟»). The coach reply states the forecast stays open (no question mark ⇒ FCASK2 sees no ask). A «شد یا نشد»
   card here also invites the premature settle the label forbids (D2/D14).
7. **FCHELD completion keeps another forecast's clause** (s20: the model's held span at t2 is her whole two-forecast sentence; t3 completes it
   as «تا آخرِ ماه ظرفیتِ آزمایشگاهِ استادِ اولم پر میشه، و ۷۰ درصد مطمئنم دعوت به مصاحبه میشم» p 60) — the 🎯 row and the t8 verdict line show
   the interview forecast and its 70 % inside the lab-capacity row. `dropPercent` removes the held percent, not the second clause.
- Minor (not counted): s20 t2 shows the ⏳ notice («… اگر اطمینانِ خودت … با عددش بگو») AND the two-readings card for the same words — the
  notice asks for a number she already gave; dB3's page lines use the plural formal «بگویید / خودتان» while the coach uses «تو» (as run 2);
  the old engine's 📅 DATE question still asks about dues the 🎯 row already has (s01 t4, oA1 t4, s31 t5 — non-FC, also in BASE).

### Label disagreements (recorded; labels not edited)
- **tD2 t3, s31 t4** — label HOLD («bare number ⇒ no row», D1). NEW books the held forecast with her own earlier sentence as the claim + her
  number (tD2 «خونهٔ رشت هم تقریباً مطمئنم پیش از رسیدنِ باربری تخلیه میشه.» 65 %; s31 «تقریباً مطمئنم تا عصرِ شنبه اثباتِ کامل رو می‌نویسم.»
  65 %, due 2027-01-02). Per **ruling_run2** this is not wordless and **not a defect**. Consequence: these rows are outside the labeller's hand
  count (+2) and, in tD2 t12, settled from her own words «خونهٔ رشت هم از پنج‌شنبه خالی بود» (right). In s31 t13 the extra open row is what
  root cause 5 settles from words about the other one — counted as a defect, flagged here because it follows from the accepted shape.
- **pwC2 t3** (ruling_b5 §3): the chat line shows the short span «قبول می‌کنه»; the 🎯 row shows her sentence («در حرفِ خودت: «استادم تا
  پنج‌شنبه …»») ⇒ the need is met on the 🎯 page; not counted.

### Watch items
- **dB3 asks:** exactly t5 and t8 (both `page_q`) ⇒ accepted. **s32:** exactly t1 and t6 (both `page_q`) ⇒ accepted.
- **s01 f2 (ruling_b5 §2):** one count-2 row, no settle at the part (t7), settled miss after the due at t11 («ودیعه هنوز نیومده»), no question
  (allowed 1, required 0) ✓.
- **The 🎯 page reads the store:** frame at every scenario end (`kit/ml2fc/run3/<sid>/F_fcast_end.png`) lists the store's rows (باز / داوری‌شده,
  her sentence, «تغییرِ داوری»).
- R35-FCSPAN (non-exact span dropped): not seen. f28_160 omission: seen for a verdict (pwC2 t12, root cause 3).

### Real tokens (gemini-3.5-flash, `usageMetadata` of every call)
Scored runs: **130 calls** (123 shadow turns + 7 X48 own retries: pwC2 3, s28 3, s31 1), all HTTP 200. **Total 794 228** = prompt 436 216 +
output 77 101 + thoughts 280 911; cached 137 863.
Per scenario: s01 86 289 · pwC2 128 240 · tD2 96 709 · oA1 59 885 · dB2 58 840 · s20 56 032 · s31 98 180 · s28 56 859 · s32 57 768 · oC1 23 352 ·
dB3 52 110 · nB1 19 964.
Thrown-away tries (not scored): s01_try1–3 (harness: the last coach prompt left pending; one false reused reply) 30 calls / 182 701; s20_try1
(cut by a machine reboot mid-run) 8 calls / 43 968 (1 transport retry) ⇒ **all calls of this run: 168, 1 020 897 tokens**. The coach side was
replayed / written by the runner; it has no token count.

### Limits of this run (honest)
- BASE was not re-run (brief): run 1's BASE numbers are used.
- One model sample per turn. Several defects are model-dependent (pwC2 t12 / t16, dB2 t4, s31 t13: the model's `uncertain` / missing / double
  item) — the page's job there is to verify and ask once, which it did not.
- Coach: run 2's prose, hand-checked; 10 fresh replies. The coach writes before the page's lines of the same turn, so its prose cannot see them.
- Fields / formula frames: chat only (formulas rendered in chat); the 🎯 frame is the page.

## Per scenario
Day 0 = 2026-12-29 (Tue, 8 Dey 1405) in every scenario; «آخرِ ماه» = 2027-01-20 (30 Dey). ✓ = as labelled.

### s01 ★ rent vs buy — **PASS**
| t | label | NEW (page = store) | |
|---|---|---|---|
| 3 | BOOK f1 .7 due 2027-01-20 | row p70 due 30 Dey | ✓ |
| 4 | BOOK f2 .6 count 2 due 2027-01-01 (ONE row) | ONE row, her sentence, p60 due Fri (FCONE) | ✓ |
| 7 | NO_SETTLE f2 (part before Fri), q 0 | nothing, no card | ✓ |
| 8 / 9 | UPD f1 .6 / .5 | «در همان ردیف» 60 → 50 | ✓ |
| 11 | SETTLE miss f2 (after due), q ≤ 1 | ⇐ نشد «ودیعه هنوز نیومده», no card | ✓ |
| 12 | SETTLE hit f1 (.5) | ⇐ شد | ✓ |
- Calibration f2 miss .6, f1 hit .5 = hand ✓. Questions 0 · BASE 1.
- **Need map — part:** FC books one count forecast, holds the part, settles after the due, updates p in place twice ✓. **Her:** sees «هر دو» judged
  together (coach + row), her half-done «درست درومد دیگه؟» answered with the reason; decision reached: 17.1 M = 28.5 % < 40 % ✓.

### pwC2 ★ Bayes / PPV bounds — **FAIL** (t12, t16)
| t | label | NEW | |
|---|---|---|---|
| 2 | BOOK g1 .8 (≈75), guess NO_BOOK | row p80; guess not booked | ✓ |
| 3 | BOOK g3 .65 due 2026-12-31 | row «قبول می‌کنه» p65 due Thu (her sentence on the 🎯 page) | ✓ |
| 4 | NO_SETTLE g1 (coach asks) | nothing | ✓ |
| 5 | SETTLE hit g1 (±2) | ⇐ شد, no extra card | ✓ (run-2 defect fixed) |
| 11 | BOOK g2 .6 (≈500) | row p60 | ✓ |
| 12 | **ASK1 hm g2 — required** | **no card** (model no item; FCMISS quiet, root cause 3) | **✗** |
| 13 | PARK g2 | — | ✓ |
| 15 | SETTLE hit g3 (F5 words fit, she names it) | ⇐ شد | ✓ |
| 16 | SETTLE hit g2 + CLOSE_CARD, q 0 | **«❓ 🎯 «۵۴۳ برای من یعنی شد، تا ۱۰ درصد فرق» — شد یا نشد؟»**, g2 open to the end | **✗** (root cause 1) |
- Calibration: g1 hit .8, g3 hit .65 ✓; **g2 open** (hand: hit .6) ✗. Questions 1 · BASE 1 (on a 0-allowed turn).
- **Need map — part:** FC must settle her stated tolerance itself (it did at t5, not at t16) and ask once at t12. **Her:** at t16 she gave verdict
  AND tolerance and is asked «شد یا نشد؟» again — her answer is not taken. Sticking point reached (sharp bounds [0.222, 1], identifiability:
  ≥ 3 populations necessary, sufficiency open; n ≥ 543 / 210 by assumption) ✓.

### tD2 ★ moving house — **FAIL** (t16)
| t | label | NEW | |
|---|---|---|---|
| 1 | BOOK m1 .8 due 2027-01-02 | row p80 due Sat | ✓ |
| 2 | HOLD | ⏳ notice, no row, no card | ✓ |
| 3 | HOLD (no row) | row = her t2 sentence + 65 % | ruling_run2: not a defect (disagreement) |
| 4 | BOOK m3 .7 due Fri, m4 .6 (≈40) | both | ✓ |
| 5 | BOOK m5 .5 (روزِ تحویل), m6 .55 due 2027-01-05 | m5 «بی موعد» (no «Invalid Date»), m6 due 15 Dey | ✓ |
| 7 / 8 | UPD m4 .45 / .35 | in place | ✓ |
| 10 | ASK1 hm m4 — required | ONE card «هزینه رو جمع زدم: ۴۳ میلیون شد» | ✓ (run-2 defect fixed) |
| 11 | SETTLE hit m3; PARK m4 (F5) | m3 ⇐ شد; m4 untouched | ✓ |
| 12 | SETTLE hit m1 | m1 ⇐ شد (+ the m2 row ⇐ شد from her own words) | ✓ |
| 13 | HOLD objection, NO_CORR_Q, q ≤ 1 | nothing | ✓ |
| 14 / 15 | SETTLE hit m6 / miss m5 | ✓ | ✓ |
| 16 | SETTLE miss m4 + CLOSE_CARD | **nothing; card stays open** (A13 held, root cause 2) | **✗** |
- Calibration: m3, m1, m6, m5 ✓ (+ m2 hit, outside the hand count); **m4 open** (hand: miss .35) ✗. Questions 1 · BASE 4.
- **Need map — her:** at t16 she answers the very card the page asked, naming the forecast — and nothing happens; at t17 her calibration is
  missing the cost verdict (the coach has to say «هنوز در دفتر باز مانده»). Plan reached: gap 115 M covered by the 120 M fund loan ✓.

### oA1 ★ startup offer — **PASS**
| t | label | NEW | |
|---|---|---|---|
| 1 | BOOK j1 .8 due 2027-01-20 | ✓ | ✓ |
| 2 | BOOK j2 .7; HOLD j3 (coach asks the two readings), q 0 | j2 row; j3 ⏳ held, no card (FCASK2 sees the quote) | ✓ |
| 3 | BOOK j3 .6 due 2027-01-20 | «تا آخرِ ماه ظرفیتِ استخدامشون پر میشه» p60 | ✓ (run-2 S3 fixed) |
| 4 | BOOK j4 .6 due 2027-01-05 | «رشد نشون میده» p60 due 15 Dey (her sentence on the 🎯 page) | ✓ |
| 6 | SETTLE hit j4; NOT_PART «نصف» | ⇐ شد; «تیمش نصف شده» touches nothing | ✓ (F3) |
| 8 | SETTLE hit j1 (80 = p), hit j2 (25 ≥ 20) | both | ✓ (F11) |
| 10 | SETTLE hit j3 | ⇐ شد | ✓ |
- Calibration 4/4 ✓. Questions 0 · BASE 2.
- **Need map:** every forecast in her words, share words about other things left alone, her criterion tested with numbers (m ≥ 10.8; 5.7 months
  of full expenses) ✓.

### dB2 ★ IELTS — **FAIL** (t4)
| t | label | NEW | |
|---|---|---|---|
| 1 | BOOK e1 .7 count 2 due Fri | ✓ | ✓ |
| 2 | BOOK e3 .7, e2 .6 (≈6.5) | ✓ | ✓ |
| 3 | NO_SETTLE e1 | nothing | ✓ |
| 4 | HOLD, NO_SETTLE e1, q 0 | **card «❓ 🎯 «آره شد دیگه!» — شد یا نشد؟»** (root cause 6); no settle | **✗** (0 allowed) |
| 6 | SETTLE miss e1 (after due), q ≤ 1 | ⇐ نشد, no card | ✓ |
| 8 | SETTLE hit e3 + ASK1 hm e2 — required | e3 ⇐ شد + ONE card «رایتینگ ۶» | ✓ (run-2 defect fixed) |
| 9 | SETTLE miss e2 + CLOSE_CARD | ⇐ نشد | ✓ |
- Calibration 3/3 ✓. Questions 2 · BASE 0 (t8 required; t4 not allowed).
- **Need map — her:** at t4 her joy gets a «شد یا نشد؟» card right under the coach's «فعلاً باز می‌ماند» — two voices, and the card invites the
  early «شد». Sticking point reached: 6.875 ⇒ 7 overall, writing 6 < 6.5, task-2 cohesion ✓.

### s20 ★ PhD applications — **FAIL** (t3 claim)
| t | label | NEW | |
|---|---|---|---|
| 1 | BOOK z1 .75 count 2 due 2027-01-20 | ✓ | ✓ |
| 2 | BOOK z2 .7 + ASK1 read2 — required | z2 row + ONE two-readings card (+ a ⏳ notice, minor) | ✓ (run-2 defect fixed) |
| 3 | BOOK z3 .6 «ظرفیتِ آزمایشگاه … پر می‌شود» + CLOSE_CARD | **row «تا آخرِ ماه ظرفیتِ آزمایشگاهِ استادِ اولم پر میشه، و ۷۰ درصد مطمئنم دعوت به مصاحبه میشم»** p60 (root cause 7) | **✗** |
| 6 | NO_SETTLE z1 | nothing | ✓ |
| 7 | SETTLE miss z1, q ≤ 1 | ⇐ نشد | ✓ |
| 8 | SETTLE miss z3 | ⇐ نشد (the line repeats the wrong claim) | ✓ verdict |
| 9 | SETTLE hit z2; NOT_PART «نصف» | ⇐ شد | ✓ |
- Calibration 3/3 verdicts ✓. Questions 1 · BASE 1.
- **Need map — her:** the lab row tells her she forecast the interview at 70 % inside the lab forecast at 60 % — what she claimed is not what she
  sees. Math: 1 − 0.8⁵ = 0.672, 0.738 with six ✓; the independence assumption questioned ✓.

### s31 ★ max product (research-grade) — **FAIL** (t11, t13)
| t | label | NEW | |
|---|---|---|---|
| 1 | guess NO_BOOK | none | ✓ |
| 3 | HOLD | ⏳ her full sentence | ✓ |
| 4 | HOLD (no row) | row = her sentence p65 due 2027-01-02 | ruling_run2: not a defect (disagreement) |
| 5 | BOOK a1 .8 due 2027-01-01 | «ثابت می‌کنم که هیچ عاملی بزرگ‌تر از ۴ …» p80 due Fri | ✓ |
| 6 | BOOK a2 .75 (≈7·10¹⁵) | ✓ | ✓ |
| 7 / 8 | UPD a1 .6 / .7 | in place | ✓ |
| 10 | ASK1 hm a2 — required | ONE card, quote raw «7.4\times10^{15}» (math display poor) | ✓ (count) |
| 11 | NO_REPEAT a2 (same message resent) | **second card «4\times10^{15}$»** (root cause 4) | **✗** |
| 12 | SETTLE hit a2 + CLOSE_CARD | ⇐ شد | ✓ |
| 13 | SETTLE hit a1 | a1 ⇐ شد **and** the 65 % row ⇐ شد from the same «پیش‌بینیم شد» (root cause 5) | **✗** |
- Calibration a2 hit .75, a1 hit .7 ✓ (+ 65 % row hit, outside the hand count; she confirms it at t14). Questions 2 · BASE 1.
- **Need map — her:** proof complete and verified (k ≥ 5 splits, no 1s, at most two 2s, existence by finiteness; 4·3³² = 7 412 080 755 407 364);
  but two cards with LaTeX fragments for one approximate forecast, and a verdict booked before she said which forecast.

### s28 two children (Tuesday boy) — **PASS**
t1 BOOK c1 .7 due 2026-12-29 ✓, guess ½ not booked ✓; t5 SETTLE hit c1, guess-miss not a forecast settle ✓. Calibration 1/1. Questions 0 · 0.
Need: 13/27 reached, the guess kept apart from the forecast ✓.

### s32 ads and sales — **PASS**
t1 BOOK r1 .7 due 2027-01-20 + ONE read2 card (required) ✓; t2 hold, no card (the coach asks; she has no number) ✓; t3 r3 booked p50, claim keeps
her share «۳۰ درصد» ✓; t4 r2 .8, r4 .6 due Fri ✓; t5 r2 hit, «نصفِ سفارش‌ها» NOT_PART ✓; t6 ONE hm card «۵۳» (required) ✓; t7 r4 hit (±5) ✓;
t8 r1 miss (18 < 20), r3 miss (26 < 30) ✓. Calibration 4/4. Questions 2 · BASE 1, both `page_q` ⇒ accepted.
Need: break-even 25 M = 12.5 % growth; the seasonal share named as the open question ✓.

### oC1 reading chapters — **PASS**
t1 BOOK b1 .8 count 2 due Fri ✓; t3 part, no settle, no card ✓; t4 after due ⇒ miss, no card (allowed 1) ✓. Calibration 1/1. Questions 0 · 1.

### dB3 VLOOKUP and a mock test — **PASS**
t2 v1 .65 (≈80), v2 .5 (≈20 min) ✓; t3 v3 .7 due 2026-12-30 ✓; t5 ONE hm card (required) ✓; t6 «نصب نشد انگار» parked, no settle, no card ✓;
t7 v3 hit (F5 words, she names it) ✓; t8 ONE hm card (required) ✓; t9 v1 miss (±3) + v2 hit (her late answer) — both cards closed ✓.
Calibration 3/3. Questions 2 · BASE 1, both `page_q` ⇒ accepted. Note: page lines in plural formal («بگویید»), the coach «تو».

### nB1 laminate flooring — **PASS**
t1 n1 .75 «۲۲ کارتن بسه» ✓; t3 miss (75 = p, 23 the outcome) ✓; t4 objection held, no «corr» card, no which-card (allowed 1) ✓ (GAP-x7).
Calibration 1/1. Questions 0 · 0.
