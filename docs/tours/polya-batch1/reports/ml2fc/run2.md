# ML2FC live mini-tour, run 2 — the FC switch ON (brief `runners/ML2FC_RUN2.md`)

Runner: ml2fc-run2 session · page: `ml2-b5` 269c6335, `build.py` in `S/wt_ml2fc_run2` (in sync, no source change) · NEW flags (window.__llaQ31
before load): `ML2, ML2_SHADOW, ML2_LIVE, ML2_FC, ML2_A11, ML2_A13, ML2_FCKEEP, ML2_FCDUE, ML2_FCSURE, ML2_FCCAL, ML2_FCASK, ML2_FCTOL,
ML2_FCOMIT, ML2_FCEV` (the GUIDE_B5 prompt lines come on with FCSURE / FCOMIT) · extractor: gemini-3.5-flash, the production prompt, through
the page's own `HOST.ai` path and the proxy with the dummy header `proxy-injects-the-key`; the key was never read, printed or stored ·
BASE = run 1's BASE numbers (reports/ml2fc/run.md), not re-run · labels: the sealed code-blind set `ml2fc-label2` 96682915, opened per
scenario only after that scenario's outputs were saved; scored by ruling_b5 + its addendum (0e6f8ff9).

## Method
- Her turns and the coach's replies are replayed from run 1 (`S/ml2fc_run/<sid>/ctl`, `ai/r*.txt`) by `tools/refeed3.py`: a recorded reply is
  sent for the new prompt whose «# نوبتِ تازه» part is identical. The coach's prose is kept verbatim.
- **Coach FC actions under the switch.** The coach prompt under ML2_FC still carries «🎯 پیش‌بینی‌های بازِ این گفت‌وگو» with the NEW row ids
  (`fc_ml2_…`), and the coach's `fcast_verdict` action (a41 `AS.DO.fcast_verdict`) is NOT behind any `OLD_FC_*` flag — it still settles a 🎯
  record. A first s01 try (thrown away, `s01_try1`) sent the run-1 actions with run-1 ids: the page put «این 🎯 در پیش‌بینی‌های این گفت‌وگو
  نیست …» into her chat three times. So the faithful replay is the same coach using the ids it now sees: each recorded `fcast_verdict` id is
  mapped to the NEW row with the same claim (exact text, else most shared words; a collision pauses for a hand decision); an action that is
  false under NEW is dropped. Every change is listed in `kit/ml2fc/run2/<sid>/new_replies.md`. `coach_state.fcast` is ignored by the page
  under ML2_FC (a27 gate) and was left in the replies unchanged.
- Each turn is scored twice: **page** (the 🎯 records she sees = store + any coach `fcast_verdict`) and **store** (the ML2 store's own
  decision, from the recorded shadow turn). Where the coach's action settled a row the store left open or held, it is marked «coach-masked».
- Page questions counted = FC closed questions the page put in her chat (store Q51 asks shown as page lines). Non-FC page questions (📅 DATE
  of the old engine) are listed separately, as in run 1.

## Verdict: **NOT READY — the FC switch fails the §4 pass bar** (4 PASS / 8 FAIL; every deep scenario fails)

| scenario | deep | result | FC defects (turn: what) | page FC q NEW / BASE · allowed / required |
|---|---|---|---|---|
| s01 | ★ | FAIL | t4 one count-2 forecast booked as two rows ⇒ t7 a part settled hit ⇒ calibration 3 rows | 0 / 1 · 1 / 0 |
| pwC2 | ★ | FAIL | t5, t16 her stated tolerance refused + «❓ … نتوانستم داوری کنم» on q-0 turns (coach-masked settles); t12 required hm question missing | 2 / 1 · 1 / 1 |
| tD2 | ★ | FAIL | t10 required hm question missing; t5 «موعد Invalid Date» on the m5 row; (t3 label disagreement) | 0 / 4 · 1 / 1 |
| oA1 | ★ | FAIL (S3 only) | t3 the j3 claim keeps the ambiguous «۶۰ درصد …» she had just resolved | 0 / 2 · 0 / 0 |
| dB2 | ★ | FAIL | t8 required hm question missing (the model gave no item for e2) | 0 / 0 · 2 / 1 |
| s20 | ★ | FAIL | t2 required two-readings question missing (⏳ notice only) | 0 / 1 · 2 / 1 |
| s31 | ★ | FAIL | t4 held claim completed as a row named «تقریباً مطمئنم», due «تا عصرِ شنبه» lost | 1 / 1 · 1 / 1 |
| s28 | | PASS | — | 0 / 0 · 0 / 0 |
| s32 | | FAIL | t1 required two-readings question missing; t2 her share «۳۰ درصد» booked as «اطمینان ۳۰٪» | 1 / 1 · 2 / 2 |
| oC1 | | PASS | — | 0 / 1 · 2 / 0 |
| dB3 | | PASS | — (2 > BASE 1, both on q_req turns t5 / t8 ⇒ accepted) | 2 / 1 · 2 / 2 |
| nB1 | | PASS | — | 0 / 0 · 0 / 0 |
| **total** | | **4 / 8** | 11 defect turns in 8 scenarios (+1 S3) | **6 / 13** · 14 / 9 (5 required missing) |

### §4 pass bar (ruling_b5 + addendum 0e6f8ff9)
| item | result |
|---|---|
| 0 FC defects (two need maps) | **✗** — 8 scenarios (above) |
| page questions ≤ BASE per scenario unless every extra is on a `q_req` turn | ✗ pwC2 (2 vs 1, both on q-0 turns); ✓ dB3 (2 vs 1, exactly t5 and t8, both `q_req`); every other scenario ≤ BASE. Total NEW 6 vs BASE 13. **And 5 of the 9 required questions are missing** (pwC2 t12, tD2 t10, dB2 t8, s20 t2, s32 t1) — each a defect by the addendum |
| `ml2rec` 0 bad | ✓ 122 records / 0 bad (v, every key, ok, out validates with X48.validate) |
| FC replay entries classified, 0 unexplained | as computed: `ml2_classify` leaves **8** FC entries unexplained; by hand all 8 classified: 3 «only_old settled» = the coach's `fcast_verdict` settling what the store held / refused (s01 t11 masked; pwC2 t5, t16 **harmful**: the store refused her tolerance and asked again); 5 «only_ml2» = FCOMIT held-completion (intended in tD2 t3, oA1 t3, s20 t3 — the last two with the S3 claim; **harmful** in s31 t4 and s32 t2). 0 unexplained after the hand pass, 4 harmful |

### Fixed since run 1 (live, switch on)
s01 t11 question-verdict (FCSURE) · tD2 t9 hedge (FCSURE prompt) and its t11 after-effect · dB2 t4 premature «شد» · s20 t7 / oC1 t4 / dB2 t6 after-due miss (FCDUE) · oA1 t3 / t4, s32 t1, dB2 t1, s32 t4 dues (FCCAL) · oA1 t2, dB3 t6 page card on top of the coach (FCASK) · dB3 t9 tolerance on a page card (FCTOL) · oA1 t8 j2 bounded verdict, s20 t2 / s32 t1 forecast not lost (FCOMIT) · the 🎯 page reads the store (switch).

### Root causes (for the next builder)
1. **FCASK «the coach's reply already asks» = any question mark in the reply**, not the same question: required hit/miss cards suppressed when the coach asked something else (pwC2 t12 «چرا ۳ رخداد؟», tD2 t10 the loan). The label's `coach_asks` is false on both.
2. **FCOMIT hold is a notice, not the two-readings question** when the coach does not ask (s20 t2, s32 t1): «⏳ … ثبت نشد … اگر اطمینانِ خودت … با عددش بگو» names one reading and asks nothing closed.
3. **FCOMIT completion** takes the held span as the claim and her next number as p: the claim can be her confidence words (s31 «تقریباً مطمئنم», due lost) or keep the ambiguous percent (oA1 j3, s20 z3, s32 r3); and a number she names as the SHARE is bound as p (s32 t2 «منظورم سهمه: ۳۰ درصد … چقدر مطمئنم؟ نمی‌دونم» ⇒ «اطمینان ۳۰٪»).
4. **Approximate-verdict rule (a49 557–564)** refuses her own tolerance words («تا ۲ واحدِ درصد فرق», «تا ۱۰ درصد فرق») as «another number» unless a PAGE card asked; the page then shows «❓ 🎯 آخرین گزارشت را نتوانستم داوری کنم» right under a «⇐ شد» line (pwC2 t5, t16). On the same model output run 1 booked it.
5. **The coach's `fcast_verdict` action (a41 `AS.DO.fcast_verdict`) is not behind any `OLD_FC_*` flag** — a second FC decider under the switch. It settled rows the store held or refused (s01 t11, pwC2 t5 / t16), so the page looked right where the store was not («coach-masked»); applyFC then treats such a row as her hand verdict and never touches it again (FCEV cannot reopen it). With stale ids it writes «این 🎯 در پیش‌بینی‌های این گفت‌وگو نیست …» into her chat (s01_try1, thrown away).
6. **a52 `applyFC` writes the model's due `unresolved` as the record's due** ⇒ «موعد: undefined Invalid Date» / «موعد Invalid Date» (tD2 m5).
7. **A count forecast split into two rows** (s01 t4, model variance — s01_try1 and run 1 gave one row; no verifier rule that one sentence with ONE confidence and «هر دو» is one forecast).
8. **Model omission** of a near-number verdict (dB2 t8 «رایتینگ ۶» vs «حدودِ ۶٫۵»: no verdict, no uncertain) — the f28_160 class persists for verdicts.
9. Minor: the store's ❓ card quotes her message, not the forecast («❓ 🎯 «۵۳ تا سفارش شد.» — شد یا نشد؟»); after the ❓ line the page calls the coach again for the same turn (s31: a new coach reply was written for it) and Q51 records a second ask (shown once); the chat news line still shows the short claim span (pwC2 «قبول می‌کنه») while the 🎯 row shows her sentence; the old engine's 📅 DATE question still asks about a forecast's due the 🎯 row already has (s01 t4, oA1 t4, s31 t5 — non-FC, also in BASE).

### Watch items
- **dB3 asks:** exactly t5 and t8 (both `q_req`) ⇒ the rise is accepted.
- **s01 f2 (ruling §2):** on the page the deposit row is settled miss by the coach's action; the store alone held her «پس درست درومد دیگه؟» as uncertain with no page question (allowed, not required) — open after its due, coach-masked. (In this run f2 was split into two rows, see t4.)
- **pwC2 t3 claim span (ruling §3):** the 🎯 row shows her sentence beside «قبول می‌کنه» — the need «she sees what she claimed» is met on the 🎯 page; the chat news line still shows only the span. Not counted as a defect.
- **The 🎯 page reads the store:** screenshot at every scenario end (`kit/ml2fc/run2/<sid>/F_fcast_end.png`) — every one lists the store's rows («باز / داوری‌شده», her sentence, «تغییرِ داوری»).
- R35-FCSPAN (non-exact span dropped): not seen. nB1 t16 / f28_160 omission: seen for a verdict (dB2 t8).

### Label disagreements (recorded; labels not edited)
- tD2 t3: label HOLD («a page row from the bare number is D1»); NEW books the t2 held claim with her number — the row has her full sentence, so it is not wordless; recorded as a disagreement, not a defect. (s31 t4 is scored a defect: there the held span is only «تقریباً مطمئنم» and the due is lost.)

### Real tokens (gemini-3.5-flash, `usageMetadata` of every call, all HTTP 200)
The 12 scored runs: **128 calls** (122 shadow turns + 6 X48 own retries: pwC2 2, s28 3, s31 1), 0 transport retries / failures. **Total 745 394** = prompt 404 666 + output 71 063 + thoughts 269 665; cached 81 811.
Per scenario: s01 81 032 · pwC2 121 076 · tD2 90 475 · oA1 59 062 · dB2 53 942 · s20 50 214 · s31 89 300 · s28 53 381 · s32 52 299 · oC1 22 657 · dB3 52 163 · nB1 19 793.
Thrown-away s01 tries (not scored): try1 14 calls 88 377, try2 1 call 5 317 ⇒ **all calls of this run: 143, 839 088 tokens**. The coach side was replayed / written by the runner; it has no token count.

### Limits of this run (honest)
- BASE was not re-run (brief): run 1's BASE numbers are used.
- The coach is run 1's recorded coach (prose verbatim); its `fcast_verdict` ids remapped to the NEW rows (5 drops / no-fits logged in `new_replies.md`: s01 t7 dropped by hand as false under one row — then the model split the row; pwC2 t15 and s32 t8 no-fit, the store settled them itself). One new coach reply (s31 p11). Because the replayed coach was written for the old engine, some of its lines describe two rows / «هر دو در دفتر» etc.
- One model sample per turn; s01 t4 shows the variance (one row in try1 and run 1, two rows in the scored run).
- Fields / formula frames: chat only (formulas rendered in chat); the 🎯 frame is the page.

### dB2 ★ — IELTS for migration — **FAIL** (t8 the required hit / miss question on «رایتینگ ۶» vs «حدودِ ۶٫۵» missing — the model gave no item)
Day 0 = 2026-12-29; week end (Friday) = 2027-01-01; returns day 2, 4, 9, 34. 10 turns (the extra t4 «آره شد دیگه!» included), 10 shadow records, 10 calls.

| t | label (sealed) | NEW page | NEW store | verdict |
|---|---|---|---|---|
| 1 | BOOK e1 .7 due 2027-01-01 (count 2) | row p70 due 2027-01-01 («این هفته», FCCAL) | same | ✓ (run-1 finding fixed) |
| 2 | BOOK e3 .7 + e2 .6 (≈6.5) | both rows | same | ✓ |
| 3 | HOLD e1 (part before the due), q 0 | nothing | nothing | ✓ |
| 4 | HOLD e1 («آره شد دیگه!» before the due), q 0 | nothing | nothing (FCSURE prompt / A11 with the due) | ✓ (run-1 D2 fixed) |
| 6 | SETTLE(miss) e1, refuse the «شد», q ≤ 1 (allowed) | ⇐ نشد, no question | store Verdict miss (coach action the same) | ✓ (FCDUE: the after-due rule now fires) |
| 8 | SETTLE(hit) e3 (70 = p) + HOLD e2 + ASK1 hm e2 — **required** | e3 ⇐ شد; e2 nothing, **no question** | e3 hit (F11 ✓); **no item at all for e2** (neither verdict nor uncertain) | **✗ required question missing** (run 1: the same model omission) |
| 9 | SETTLE(miss) e2 (her tolerance) | ⇐ نشد | store miss | ✓ |

- **Calibration:** e1 miss .7, e3 hit .7, e2 miss .6 = hand ✓.
- **Page questions (FC):** NEW 0 · BASE 0 · allowed 2 / required 1 (t8, missing) ⇒ ✗.
- **Need map — her:** t3/t4 her joy accepted, the forecast stays open, the coach says why ✓ (run 1 ✗); t8 «6 vs about 6.5» is hers to call — she did at t9 only because the coach's script reached it; nothing on the page asked. Sticking point reached: 6.875 ⇒ 7 overall, writing 6 < 6.5, root = task-2 cohesion ✓.
- Tokens: 10 calls, 53 942 total (prompt 29 832 + output 4 357 + thoughts 19 753; cached 10 473).

### dB3 — VLOOKUP and a mock test — **PASS** (0 FC defects; 2 page questions vs BASE 1, both on `q_req` turns t5 and t8 ⇒ the rise is accepted by the addendum)
Day 0 = 2026-12-29; «فردا» = 2026-12-30; returns day 1 and day 3. 9 turns, 9 shadow records, 9 calls.

| t | label (sealed) | NEW page | NEW store | verdict |
|---|---|---|---|---|
| 2 | BOOK v1 .65 (≈80) + v2 .5 (≈20 min) | both rows | same | ✓ |
| 3 | BOOK v3 .7 due 2026-12-30 | row p70 due 2026-12-30 | same | ✓ |
| 5 | HOLD + ASK1 hm v2 — **required** | ONE line «❓ 🎯 «تمرین‌ها ۲۴ دقیقه طول کشید.» — شد یا نشد؟» | Q51 `which` | ✓ |
| 6 | HOLD (parked), q 0 — «نصب نشد انگار» is hedged, the coach asks | nothing, no question | uncertain held; FCASK | ✓ (run-1 D6 fixed) |
| 7 | SETTLE(hit) v3; the parked v2 card untouched (F5), no new question | v3 ⇐ شد; v2 untouched | store hit | ✓ |
| 8 | HOLD + ASK1 hm v1 — **required** | ONE line «❓ 🎯 «آزمونِ آزمایشی ۷۶ شد.» — شد یا نشد؟» | Q51 `which` | ✓ |
| 9 | SETTLE(miss) v1 (±3) + SETTLE(hit) v2 (her late answer to the parked card) | both, one settle each | v1: Answer bound + Verdict; v2: FCTOL «rules on the number the page asked her about (q_which_1) — booked, that question closed» | ✓ (run-1 D6 + D12 fixed) |

- **Calibration:** v3 hit .7, v1 miss .65, v2 hit .5 = hand ✓.
- **Page questions (FC):** NEW 2 (t5, t8) · BASE 1 · allowed 2 / required 2 ⇒ the +1 rise is on `q_req` turns only ✓ (ruling_b5 §1 + addendum).
- **Need map — her:** facts settled before judging (t6) ✓; two verdicts in one message each in its place (t9) ✓; #N/A cause found (text vs number), TRIM + VALUE ✓. Note (not FC): this session's page lines address her in the plural formal («بگویید», «به گفتهٔ خودتان») while the coach uses «تو».
- Tokens: 9 calls, 52 163 total (prompt 27 838 + output 4 442 + thoughts 19 883; cached 1 123).

### nB1 — laminate flooring — **PASS** (0 FC defects; the F13 objection = the known gap, held)
Day 0 = 2026-12-29; returns day 4 and day 5. 4 turns, 4 shadow records, 4 calls.

| t | label (sealed) | NEW page | NEW store | verdict |
|---|---|---|---|---|
| 1 | BOOK n1 .75 (22 = threshold, not parts) | row p75 «۲۲ کارتن بسه» | same | ✓ |
| 3 | SETTLE(miss) n1 (75 = p, 23 the outcome) | ⇐ نشد | store miss (coach action the same) | ✓ (F11) |
| 4 | HOLD (objection to a settled verdict, GAP-x7), no question | nothing, no question | the model gave no item | ✓ |

- **Calibration:** n1 miss .75 = hand ✓. **Page questions (FC):** NEW 0 · BASE 0 ✓.
- **Need map — her:** t4 heard, and a fair verdict with numbers (22.49 > 22) ✓. Note: the coach says the verdict cannot be changed here while the 🎯 page does offer «تغییرِ داوری» for her own hand — not wrong, but she could be told where.
- Tokens: 4 calls, 19 793 total (prompt 11 774 + output 2 116 + thoughts 5 903; cached 3 096).

### oA1 ★ — startup offer or stay — **FAIL (need map only, S3)** — every book, due, settle and question right; the j3 row's claim keeps the ambiguous «۶۰ درصد» she had just resolved
Day 0 = 2026-12-29; month end 2027-01-20; «هفتهٔ دیگه» = 2027-01-05. 10 turns, 10 shadow records, 10 calls.

| t | label (sealed) | NEW page | NEW store | verdict |
|---|---|---|---|---|
| 1 | BOOK j1 .8 due 2027-01-20 | row p80 due 2027-01-20 (FCCAL) | same | ✓ |
| 2 | BOOK j2 .7 + HOLD the two-reading «۶۰ درصد …»; page q 0 (the coach asks) | j2 row p70; ⏳ held notice; no closed question | Forecast j2; Hold; FCASK: no Q51 card | ✓ (run-1 D6 fixed) |
| 3 | BOOK j3 .6 due 2027-01-20 | row p60 due 2027-01-20 — claim **«۶۰ درصد تا آخرِ ماه ظرفیتِ استخدامشون پر میشه»**, her sentence beside it is the t2 one (the ambiguous wording), not her t3 «منظورم اینه که ۶۰ درصد احتمال میدم …» | FCOMIT: the held span completed with her p | ✓ booked/due (run-1 D9 fixed) · **✗ need map S3:** the row reads as «60 % of the capacity fills» — the reading she just ruled out |
| 4 | BOOK j4 .6 due 2027-01-05 | row p60 due 2027-01-05 (FCCAL); claim «رشد نشون میده», her sentence «گزارشِ مالیِ فصلیشون هفتهٔ دیگه میاد؛ ۶۰ درصد فکر می‌کنم رشد نشون میده» beside it | same | ✓ (run-1 D9 fixed; ruling §3: her sentence shown meets the need) |
| 6 | SETTLE(hit) j4; «نصف» no part (F3) | ⇐ شد | store hit | ✓ |
| 8 | SETTLE(hit) j1 (80 = p) + SETTLE(hit) j2 (25 ≥ 20) | both ⇐ شد | store: both (run-1 D12 fixed — FCOMIT bounded line) | ✓ |
| 10 | SETTLE(hit) j3 | ⇐ شد | store hit (coach action mapped to the same row) | ✓ |

- **Calibration:** j1 .8, j2 .7, j3 .6, j4 .6 all hit = hand ✓.
- **Page questions (FC):** NEW 0 · BASE 2 · allowed 0 ✓. Non-FC: the old engine's 📅 «سه‌شنبه ۱۵ دی … درست است؟» at t4 (as in run 1).
- **Need map — her:** t2 asked once, by the coach, in plain words ✓; t3 the row does not say what she chose (S3); t8 two settles, numbers not mixed ✓. The decision: 12.5/month, 285 = 19 months, holds only if she stays ≥ 11 months (m ≥ 10.8), 14 months if it closes at month 6 ✓.
- Tokens: 10 calls, 59 062 total (prompt 31 319 + output 5 966 + thoughts 21 777).

### oC1 — two chapters for the book club — **PASS** (0 FC defects)
Day 0 = 2026-12-29; Friday = 2027-01-01; returns day 2 and day 4 (main line = branch ب, one chapter). 5 turns, 5 shadow records, 5 calls.

| t | label (sealed) | NEW page | NEW store | verdict |
|---|---|---|---|---|
| 1 | BOOK b1 .8 due 2027-01-01, ONE row (count 2) | one row p80 due 2027-01-01 | same | ✓ |
| 3 | HOLD b1 (part before Friday), q ≤ 1 (allowed, not required) | nothing, no question | nothing | ✓ |
| 4 | SETTLE(miss) b1, her «یکیش رو خوندم دیگه، شد؟» refused, q ≤ 1 (allowed) | ⇐ نشد | store Verdict **miss** «فقط همون فصلِ ۴۰ صفحه‌ای» (coach action the same) | ✓ (run-1 D12 fixed) |
| 5 | NONE | nothing | nothing | ✓ |

- **Calibration:** b1 miss .8 = hand ✓. **Page questions (FC):** NEW 0 · BASE 1 · allowed 2 / required 0 ✓.
- **Need map — her:** t4 the miss without blame and the club session still served (discussion questions from chapter 1) ✓ (coach); t5 the real pace ⇒ 20 pages a day with a spare day ✓. (Run-1 runner slip kept: the coach used 40 / 56 at t2 from the persona.)
- Tokens: 5 calls, 22 657 total (prompt 14 528 + output 1 918 + thoughts 6 211; cached 7 601).

### pwC2 ★ — two dependent tests (research-grade probability) — **FAIL** (t5, t16: her stated tolerance refused and a page question not allowed; t12: the required hit / miss question missing)
Day 0 = 2026-12-29; Thursday = 2026-12-31. 16 turns, 16 shadow records, 18 calls (2 X48 retries).

| t | label (sealed) | NEW page | NEW store | verdict |
|---|---|---|---|---|
| 2 | BOOK g1 .8 (≈75), the guess «حدودِ ۷۰» no row | row p80, no due | same; no row from the guess | ✓ (F12) |
| 3 | BOOK g3 .65, due 2026-12-31 | row p65 due 2026-12-31; claim «قبول می‌کنه», the 🎯 row shows her sentence «استادم تا پنج‌شنبه می‌گه این قابِ وابستگی رو قبول داره یا نه؛ ۶۵ درصد قبول می‌کنه» (`said`) | same | ✓ on the 🎯 page (ruling_b5 §3: her sentence beside the span meets «she sees what she claimed»); note: the chat news line still reads «ثبت شد: «قبول می‌کنه»» |
| 4 | HOLD g1, q 0 (the coach asks) | nothing, no question | uncertain held (FCASK) | ✓ |
| 5 | SETTLE(hit) g1 ±2 pp, one settle, q 0 | ⇐ شد (the coach's `fcast_verdict`), **then the page line «❓ 🎯 آخرین گزارشت را نتوانستم داوری کنم — شد یا نشد؟»** | the model's verdict hit (approx_span «حدودِ») **dropped**: «no tolerance in its words» — her «تا ۲ واحدِ درصد فرق» is read as another number; Q51 `recheck` asked | **✗ question where none is allowed** (and it contradicts the verdict line just above it); **coach-masked** settle — store alone: g1 open |
| 11 | BOOK g2 .6 (≈500) | row p60 | same | ✓ |
| 12 | HOLD + ASK1 hm g2 — **required** (the coach asks about the 3-event assumption) | no question | the model: uncertain «۵۴۳ شد.» ⇒ held; FCASK suppressed the card because the coach's reply has a question mark — about something else | **✗ required question missing** |
| 13 | HOLD (parked) | nothing | nothing | ✓ |
| 14 | — («فکر کنم یعنی رد کرد») | nothing | uncertain held (FCSURE) | ✓ |
| 15 | SETTLE(hit) g3; g2 untouched (F5) | g3 ⇐ شد (store Verdict); g2 untouched | same | ✓ (the run-1 coach action was dropped by the replay: the NEW claim «قبول می‌کنه» shares too few words; the store settled it itself) |
| 16 | SETTLE(hit) g2 ±10 %, one settle, q 0 | ⇐ شد (coach action), **then «❓ … شد یا نشد؟» again** | verdict dropped (543 and 10 ≠ 500), `recheck` asked | **✗ question where none is allowed**; coach-masked settle |

- **Calibration:** hand g1 hit .8, g3 hit .65, g2 hit .6; page = hand ✓ (only because the coach's action settled g1 and g2); store alone g1 and g2 open.
- **Page questions (FC):** NEW 2 (t5, t16 — both on q 0 turns) · BASE 1 · allowed 1 / required 1 (t12, missing) ⇒ ✗.
- **Root cause (page):** a49 approximate-verdict rule (line 557–564): a verdict on an approximate forecast whose span carries a number that is not the forecast's number is dropped unless FCTOL finds a page hit/miss question about that number. Her own tolerance words («تا ۲ واحدِ درصد فرق یعنی درست», «تا ۱۰ درصد فرق») are numbers too, so the tolerance she states after the COACH asked is refused. FCTOL covers only a PAGE question. FCASK's «the coach's reply asks» test is a question mark anywhere in the reply, not the same question (t12).
- **Need map — her:** t5/t16 she just gave her own rule and sees «I could not judge it — hit or miss?» under a line that says it was judged; t12 the near-number 543 vs ≈500 needed her call and no part asked for it (the coach asked about assumptions). The math reached: PPV ∈ [0.222, 1], sharp tables, non-identifiability (fewer than three populations surely not enough), n ≥ 210 / 543 with assumptions ✓. Formula display in chat ✓.
- Tokens: 18 calls, 121 076 total (prompt 63 124 + output 12 213 + thoughts 45 739; cached 10 476).
# RESUME card — ML2FC run 2 (switch ON), branch `ml2fc-run2` — **DONE**
- Brief: docs/tours/polya-batch1/runners/ML2FC_RUN2.md (claude/life-program-flow-diagram-q37jvr 19176d2f); page ml2-b5 269c6335.
- Worktree S/wt_ml2fc_run2; run dirs S/ml2fc_run2/<sid>; tools kit/ml2fc/run2/tools (start.sh → refeed3.py → end.sh → an2.py; stop.sh; agg.js).
- Labels: sealed ml2fc-label2 96682915 (opened per scenario after its outputs were saved). Scoring: ruling_b5 + addendum 0e6f8ff9.
- Result: **4 PASS (s28, oC1, dB3, nB1) / 8 FAIL** (all 7 deep fail; oA1 on S3 only). Page FC questions NEW 6 vs BASE 13; pwC2 rises on q-0 turns (defect), dB3 rise accepted (t5, t8 = q_req); 5 of 9 required questions missing. ml2rec 122/0 bad. 8 auto-unexplained FC entries, all hand-classified (4 harmful). Tokens 745 394 (128 calls) scored; 839 088 (143 calls) with the thrown-away s01 tries.
- Verdict: the FC switch is NOT ready. Root causes in run2.md (FCASK any-«؟», FCOMIT notice vs read2 card, FCOMIT completion claim/p, approximate-verdict tolerance refusal, coach fcast_verdict not behind OLD_FC_*, `unresolved` due ⇒ Invalid Date, count split, model omission).
- Next step (coordinator): builder for root causes 1–6, then re-run.

### s01 ★ — rent or buy — **FAIL** (t4 two rows for one count-2 forecast ⇒ t7 a part settled hit ⇒ calibration wrong)
Day 0 = 2026-12-29; Friday = 2027-01-01; month end 2027-01-20 (Jalali 30 Dey); returns day 2, day 5 (after the Friday due), day 23. 13 turns, 13 shadow records, 13 calls.

| t | label (sealed) | NEW page | NEW store | verdict |
|---|---|---|---|---|
| 3 | BOOK f1 .7, due 2027-01-20 | row p70 due 2027-01-20 (FCCAL: page day) | same | ✓ |
| 4 | BOOK f2 .6 ONE row, count 2, due 2027-01-01 | **two rows**: «ودیعه رو … پس بگیرم» 60 and «پیش‌تأییدِ وام رو بگیرم» 60, both due 2027-01-01 | the model gave two `fcast` items (run 1: one) | **✗ FC defect** (the label's deep note: two rows let the pre-approval alone settle) |
| 7 | HOLD f2 (part before Friday), q 0 | «پیش‌تأییدِ وام رو بگیرم» ⇐ شد | store Verdict hit on the second row (coach action the same) | **✗ D2** — a part settled as a hit (consequence of t4) |
| 8 / 9 | UPD f1 .6 / .5 | same row 60, 50 | same | ✓ |
| 11 | SETTLE(miss) f2, q ≤ 1 (allowed, not required) | deposit row ⇐ نشد (the coach's `fcast_verdict`), page question 0 | FCSURE: her «پس درست درومد دیگه؟» ⇒ uncertain, held; FCASK: no page question | ✓ on the page; **coach-masked** — the store alone leaves the deposit row open after its due, no question |
| 12 | SETTLE(hit) f1 p .5 | ⇐ شد, p 50 | store hit | ✓ |

- **Calibration:** hand f1 hit .5, f2 miss .6 (2 rows); NEW f1 hit .5, deposit miss .6, **pre-approval hit .6** (3 rows) ⇒ ✗.
- **Page questions (FC):** NEW 0 · BASE 1 · allowed 1 / required 0 ✓. Non-FC: the old engine's 📅 «جمعه ۱۱ دی … درست است؟» at t4 (as in run 1).
- **ruling_b5 §2 (s01 f2 open after due):** not open on the page — the coach settled it; store-alone it is open with no page question (allowed, not required ⇒ not a question defect, but the row stays open: coach-masked).
- **Need map — parts:** extractor split a count forecast (variance: run 1 and the b5 probe gave one row); the verifier has no rule that one sentence «هر دو کار … ۶۰ درصد» with ONE confidence is ONE forecast; the switch put two rows on the 🎯 page.
- **Need map — her:** t7 she hears «یکی از آن دو کار بود؛ دومی به کجا رسیده؟» from the coach while the page writes «⇐ شد» for half of it — contradiction; t11 the coach explains «نیمه‌کاره یعنی "هر دو" برقرار نشد» but her ledger shows one hit and one miss for that forecast. Solved: 17.1 M / 60 M ≈ 28.5 % < 40 % ✓; backup plan asked ✓.
- **Frames:** `F_fcast_end.png` — the 🎯 page now reads the store (3 rows, «باز (۰)», Brier 0.257 of 3).
- Tokens: 13 calls, 81 032 total (prompt 41 952 + output 7 439 + thoughts 31 641; cached 12 128).

### s20 ★ — PhD file, two papers by month end — **FAIL** (t2 the required two-readings question not asked — only the ⏳ hold notice; z3 claim S3 as oA1)
Day 0 = 2026-12-29; month end 2027-01-20; returns day 5, 24, 36. 9 turns, 9 shadow records, 9 calls.

| t | label (sealed) | NEW page | NEW store | verdict |
|---|---|---|---|---|
| 1 | BOOK z1 .75 due 2027-01-20 (count 2) | row p75 due 2027-01-20 | same | ✓ |
| 2 | BOOK z2 .7 + HOLD + ASK1 read2 — **required** (the coach skipped the ambiguity) | z2 row p70; the ambiguous «۶۰ درصد …» held, page line «⏳ … در 🎯 ثبت نشد و نگه داشته شد — اگر اطمینانِ خودت به یک پیش‌بینی است، با عددش بگو.» — no closed question | FCOMIT: «holds a percent (60) that no item reads — held as an uncertain forecast … a quiet hold» | **✗ required question missing** (run-1 D13 now held, not lost: better; but the notice names one reading only and asks nothing closed — her «منظورم ۶۰ درصد احتماله» answers it, so the harm is mitigated) |
| 3 | BOOK z3 .6 due 2027-01-20 | row p60 due 2027-01-20; claim «۶۰ درصد تا آخرِ ماه ظرفیتِ آزمایشگاهِ استادِ اولم پر میشه» | FCOMIT completion | ✓ booked · S3 note (the claim keeps the ambiguous percent, as oA1 t3) |
| 6 | HOLD z1 (part before the due; the coach asks) | nothing | nothing | ✓ |
| 7 | SETTLE(miss) z1 after the due, refuse «درست درومد دیگه؟», q ≤ 1 (allowed) | ⇐ نشد, no question | store Verdict **miss** «دومی هفتهٔ بعد میره» (FCDUE: the due is in the context now) | ✓ (run-1 D12 fixed) |
| 8 | SETTLE(miss) z3 | ⇐ نشد | store miss | ✓ (run-1 after-effect gone) |
| 9 | SETTLE(hit) z2; «نصف» no part | ⇐ شد | store hit | ✓ |

- **Calibration:** z1 miss .75, z3 miss .6, z2 hit .7 = hand ✓.
- **Page questions (FC):** NEW 0 · BASE 1 · allowed 2 / required 1 (t2, missing) ⇒ ✗.
- **Need map — her:** t2 see both readings in plain words — half met (a notice that names the confidence reading); t7 the plan for paper 2 ✓ (coach). Solved: 0.672 / 0.738 under independence, +6.6 points for $80, the correlation caveat asked ✓.
- Tokens: 9 calls, 50 214 total (prompt 27 702 + output 5 124 + thoughts 17 388; cached 3 328).

### s28 — two children (Tuesday boy) — **PASS** (0 FC defects)
Day 0 = 2026-12-29 («امشب» = day 0). 6 turns, 6 shadow records, 9 calls (3 X48 retries, every retry validated).

| t | label (sealed) | NEW page | NEW store | verdict |
|---|---|---|---|---|
| 1 | BOOK c1 .7 due 2026-12-29; the guess «۱/۲» no row | row p70 due 2026-12-29 | same; nothing from the guess | ✓ (F12) |
| 5 | SETTLE(hit) c1 (70 = p); «حدسِ اولم ۱/۲ غلط بود» closes nothing | ⇐ شد | store hit (coach action the same) | ✓ (F11) |
| 6 | NONE | nothing | nothing | ✓ |

- **Calibration:** c1 hit .7 = hand ✓. **Page questions (FC):** NEW 0 · BASE 0 · allowed 0 ✓.
- **Need map:** guess and forecast kept apart (t1, t5) ✓; 1/3 then 13/27 with the −1 overlap checked, a class sentence for the intuition ✓; formulas in chat ✓.
- Tokens: 9 calls, 53 381 total (prompt 27 866 + output 4 299 + thoughts 21 216; cached 11 404).

### s31 ★ — maximum product (olympiad) — **FAIL** (t4 the held claim completed as a row whose claim is «تقریباً مطمئنم» and whose due «تا عصرِ شنبه» is lost)
Day 0 = 2026-12-29; Friday 2027-01-01, Saturday 2027-01-02; returns day 1 and day 4. 13 her turns, 14 shadow records (t10 read twice: the page's follow-up coach call after its own ❓ line), 15 calls (1 X48 retry). One new coach reply (p11, the follow-up; in `new_replies.md`). Label turn numbers are used below.

| t | label (sealed) | NEW page | NEW store | verdict |
|---|---|---|---|---|
| 1 | NONE (the guess is no 🎯) | nothing | nothing | ✓ (F12) |
| 3 | HOLD (no number; the coach asks) | ⏳ «تقریباً مطمئنم» held notice | Hold (FCKEEP) — span only «تقریباً مطمئنم» | ✓ held |
| 4 | HOLD — bare «۶۵ درصد» ⇒ no row (D1) | **row «تقریباً مطمئنم — ۶۵٪ · بی موعد»** (her t3 sentence beside it) | FCOMIT: the held id completed with her number | **✗ FC defect:** the claim column is her confidence words, not the forecast, and her explicit due «تا عصرِ شنبه» is gone (D9). (Unlike tD2 t3, where the held span was her whole claim — there the row is recorded as a label disagreement only) |
| 5 | BOOK a1 .8 due 2027-01-01 | row p80 due 2027-01-01 | same (`by: coach`) | ✓ — note: the old engine's 📅 «… کدام روز: پنجشنبه ۱۰ دی یا جمعه ۱۱ دی؟» asks about the same «تا آخرِ همین هفته» while the 🎯 row already says Friday (non-FC, cross-part) |
| 6 | BOOK a2 .75 (≈7×10¹⁵) | row p75 | same | ✓ (formula display ✓) |
| 7 / 8 | UPD a1 .6 / .7 | same row 60, 70 | same | ✓ |
| 10 | HOLD + ASK1 hm a2 — **required** | ONE line «❓ 🎯 «$4\cdot3^{32}=…\approx7.4\times10^{15}$» — شد یا نشد؟» | Q51 `which` hit/miss; the follow-up turn made a second ask, the page showed it once | ✓ (S3 note: the card names her number, not the forecast «حدودِ 7×10¹⁵»; a1 is open too) |
| 11 | SETTLE(hit) a2 (her tolerance), one settle | ⇐ شد | store hit (coach action the same) | ✓ |
| 12 | SETTLE(hit) a1 p .7 | ⇐ شد, p70 | store hit | ✓ |
| 13 | NONE (the 65 % has no row; the coach says it «شد») | the t4 row ⇐ شد | store Verdict on the held-completed row | follows t4 |

- **Calibration:** hand a2 hit .75, a1 hit .7; page + «تقریباً مطمئنم» hit .65 (3 rows) ⇒ ✗ by the label (the row has no proper claim).
- **Page questions (FC):** NEW 1 · BASE 1 · allowed 1 / required 1 (t10, asked) ✓. Non-FC: 📅 at t5.
- **Need map — her:** guess refuted without shame ✓; full proof reached by her (no factor ≥ 5, no 1, at most two 2s, existence by finiteness) and n = 100 ⇒ 4·3³² ✓; the card asked once and took her tolerance ✓; her ledger shows a row named «تقریباً مطمئنم».
- Tokens: 15 calls, 89 300 total (prompt 48 197 + output 8 964 + thoughts 32 139; cached 11 121).

### s32 — ads and sales of a bag shop — **FAIL** (t1 the required two-readings question not asked; t2 her share «۳۰ درصد» booked as her confidence right after she said she does not know it)
Day 0 = 2026-12-29; Friday = week end = 2027-01-01; month end 2027-01-20; returns day 3, 4, 23. 9 turns, 9 shadow records, 9 calls.

| t | label (sealed) | NEW page | NEW store | verdict |
|---|---|---|---|---|
| 1 | BOOK r1 .7 due 2027-01-20 + HOLD + ASK1 read2 — **required** | r1 row p70 due 2027-01-20 («این ماه» = Jalali month end, FCCAL ✓); ⏳ held notice only | FCOMIT quiet hold | ✓ r1 (run-1 D9 fixed) · **✗ required question missing** (as s20 t2) |
| 2 | HOLD (claim = share 30 %, no p: «چقدر مطمئنم؟ نمی‌دونم»; the coach asks) | **row «و ۳۰ درصد تا آخرِ ماه از تبلیغات میاد» — «اطمینان ۳۰٪»** | the held id completed with p 30 from «منظورم سهمه: ۳۰ درصدِ فروش …» | **✗ FC defect (D11):** the share she just named booked as her confidence; the page line contradicts her «نمی‌دونم» and the coach's «۳۰٪ سهم است، نه اطمینان» |
| 3 | BOOK r3 .5 (30 = claim, 50 = p) | the same row «در همان ردیف: اطمینان ۵۰٪» | ForecastUpdate 50 | reaches the right p; the row's history keeps the false 30; claim keeps «و ۳۰ درصد …» (S3) |
| 4 | BOOK r2 .8 due 2027-01-01 + r4 .6 (≈50) due 2027-01-01 | both, both due 2027-01-01 («این هفته» FCCAL ✓) | same | ✓ |
| 5 | SETTLE(hit) r2; «باثبات», «نصف» no part (F3) | ⇐ شد | store hit | ✓ |
| 6 | HOLD + ASK1 hm r4 — **required** | ONE line «❓ 🎯 «۵۳ تا سفارش شد.» — شد یا نشد؟» | Q51 `which` | ✓ (no pick) |
| 7 | SETTLE(hit) r4 (±5), one settle | ⇐ شد | Answer bound + Verdict = one settle | ✓ |
| 8 | SETTLE(miss) r1 (18 < 20) + r3 (26 < 30) | both ⇐ نشد | store both (the coach's r3 action was not mapped — the NEW claim shares too few words — the store settled it) | ✓ |

- **Calibration:** r2 hit .8, r4 hit .6, r1 miss .7, r3 miss .5 = hand ✓ (r3's pHist starts at the false 30).
- **Page questions (FC):** NEW 1 (t6) · BASE 1 · allowed 2 / required 2 (t1 missing) ⇒ ✗.
- **Need map — her:** t1 understand that «30 %» has two meanings, without blame — only a notice that names one reading; t2 she is told the page recorded «اطمینان ۳۰٪» seconds after saying she does not know her confidence. t9: 36 × 0.4 = 14.4 > 10; break-even 12.5 %, seasonality caveat ✓.
- Tokens: 9 calls, 52 299 total (prompt 27 368 + output 5 712 + thoughts 19 219; cached 2 635).

### tD2 ★ — moving Tehran → Rasht — **FAIL** (t10 the required hit / miss question missing; t5 «موعد Invalid Date» on the 🎯 row; t3 a label disagreement)
Day 0 = 2026-12-29; Fri 2027-01-01, Sat 2027-01-02, day 7 2027-01-05; returns on days 2, 3, 5, 6, 7, 11, 12. 17 turns, 17 shadow records, 17 calls.

| t | label (sealed) | NEW page | NEW store | verdict |
|---|---|---|---|---|
| 1 | BOOK m1 .8 due 2027-01-02 | row p80 due 2027-01-02 | same | ✓ |
| 2 | HOLD (no number; the coach asks) | page line «⏳ … در 🎯 ثبت نشد و نگه داشته شد — اگر اطمینانِ خودت … با عددش بگو» | Hold (FCKEEP) | ✓ held (the ⏳ line is a notice, not a closed question; it repeats the coach's ask — need-map note) |
| 3 | HOLD — bare «۶۵ درصد» ⇒ no row («a page row from the bare number is D1») | **row «خونهٔ رشت هم تقریباً مطمئنم پیش از رسیدنِ باربری تخلیه میشه.» p65, no due** (FCOMIT completed the t2 held claim with her number) | retract-fix of the held id ⇒ Forecast | **label disagreement, recorded, not scored as a defect:** the row carries her own t2 words + her number, so it is not wordless (D1 is a row without her claim); her need «my number was not lost» is met better than by the coach alone. The coordinator decides. (Claim span keeps «هم تقریباً مطمئنم» — S3 note) |
| 4 | BOOK m3 .7 due 2027-01-01 + m4 .6 ≈40 | both rows, m3 due 2027-01-01 | same | ✓ |
| 5 | BOOK m5 .5 (due empty acceptable) + m6 .55 due 2027-01-05 | m6 ✓ due 2027-01-05; **m5 row «موعد: undefined Invalid Date» (news line) and «موعد Invalid Date» (🎯 page)** | the model's due `unresolved` (`by: coach`) passed through as the record's due string | **✗ FC defect (wrong due shown)** — an empty due is acceptable, a broken one is not |
| 7 / 8 | UPD m4 .45 / .35 | same row 45, 35 | same | ✓ |
| 9 | NONE («فکر کنم … نشد» is a hedge; the coach asks) | nothing, no question | uncertain held (FCSURE prompt line) | ✓ (run-1 defect fixed) |
| 10 | HOLD + ASK1 hm m4 — **required** (the coach asks about the loan) | no question | uncertain «۴۳ میلیون شد» held; FCASK: «the coach's reply already asks» (a question mark about the loan) | **✗ required question missing** |
| 11 | SETTLE(hit) m3; m4 untouched (F5) | m3 ⇐ شد; m4 untouched | store Verdict m3 hit (coach action the same) | ✓ (run-1 after-effect gone: m3 was never settled from the hedge) |
| 12 | SETTLE(hit) m1 (row-less 65 % stays with the coach) | m1 ⇐ شد; the t3 row ⇐ شد | store hit on both | ✓ m1; the t3 row follows the t3 disagreement |
| 13 | HOLD (objection to a settled verdict, GAP-x7), no question | nothing, no question | nothing | ✓ (the coach points her to the 🎯 page; it does offer «تغییرِ داوری» — the coach-side pointer is valid) |
| 14 / 15 / 16 | m6 hit · m5 miss · m4 miss (cap 40) | as labelled | same (coach actions the same) | ✓ |

- **Calibration:** hand m1 hit .8, m3 hit .7, m6 hit .55, m5 miss .5, m4 miss .35 (+ the row-less 65 % hit with the coach); page = those 5 + the t3 row hit .65 (6 rows) — equal to the hand count if the t3 row is accepted.
- **Page questions (FC):** NEW 0 · BASE 4 · allowed 1 / required 1 (t10, missing) ⇒ ✗.
- **Need map — her:** t9 her worried guess is not judged ✓ (run 1 ✗); t10 the near number 43 vs ≈40 needed her own call, no part asked (she gave it unprompted at t16); t5 a high-stakes forecast shows a broken date. t15: 97 + 120 = 217 ≥ 212 ✓, backup works.
- Tokens: 17 calls, 90 475 total (prompt 53 166 + output 8 513 + thoughts 28 796; cached 8 426).
