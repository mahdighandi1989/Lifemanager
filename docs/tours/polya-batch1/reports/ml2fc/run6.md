# ML2FC live mini-tour, run 6 — the FC switch ON, the 36-flag run-6 set (brief `runners/ML2FC_RUN6.md`)

Runner: ml2fc-run6 session · page: `ml2-b10` 1f3b015d, `build.py` in `S/wt_ml2fc_run6` (in sync, no source change) · NEW flags (window.__llaQ31
before load): the run-6 set of `reports/ml2fc/ml2b10_handback.md` = run 5's 33 + `ML2_A13D, ML2_FCHELDV, ML2_FCSUBJ` (36); `OLD_FC_COACH` off ·
extractor: gemini-3.5-flash, the production prompt, through the page's `HOST.ai` path and the proxy with the dummy header `proxy-injects-the-key`
(NODE_USE_ENV_PROXY=1; the key was never read, printed or stored) · BASE = run 1's BASE numbers (as runs 2–5) · labels: fresh code-blind set
`ml2fc-label6`, seal **771c3dfe2ba60645438716c195781fe0364b7f10** («sealed code-blind labels for run6»; checked: it is the branch head, nothing after
it), labelled from THIS run's blind transcripts (`kit/ml2fc/run6/blind/`), fetched read-only only after all 12 scenarios were run and pushed (phase 1
head 079ee3be). Scored by ML2FC_TOUR §4 + ruling_b5 (+ addendum) + ruling_run2 + ruling_run3 + ruling_run4 + ruling_b8 + ruling_run5, both need maps,
and the label README's ambiguity list resolved from the page rows the labeller could not see (coordinator's phase-2 message).

## Method
- Her steps replayed from run 5 (`S/ml2fc_run5/<sid>/ctl`, the s31 t10/t11 resend kept) by `tools/refeed6.py`; her text never changed. Run 5's coach
  prose reused without a pause only where the FC-visible prompt context equals run 5's; every other prompt paused and I kept it (`ok.sh`, still true —
  16 hand checks, all claim / quote-span differences or the tD2 re-ask) or wrote a fresh reply (`fr.sh`). Fresh coach replies: **1** — s31 p14 (run 4's
  p14 prose: only the 70 % row is open, because the n=100 row is now booked). Every decision: `kit/ml2fc/run6/<sid>/new_replies.md`.
- Gaps (a page question her recorded next turn does not answer; her turn kept, nothing invented): pwC2 t12→t13 (as runs 4–5), **tD2 t11→t12 (new)**,
  s31 t13→t14 (as runs 4–5, two candidates now).
- Per turn: the sealed label vs what she saw (the page's 🎯 / ❓ / ⏳ lines, `transcript.json`) and the store's rows at the end (`fc_end.json`, frame
  `F_fcast_end.png`): `tools/sd6.py <sid>`; root causes from the recorded shadow turns (`ml2rec`, `tools/an2.py`) and a deterministic re-fold of the
  recorded model outputs under chosen flag sets (`tools/chk_ask.js`).
- Page questions counted = FC ❓ cards in her chat. ⏳ hold notices, the FCEV3 «اعتراضت … شنیده شد» line and the old engine's 📅 DATE questions are not
  counted (as runs 2–5).

## Verdict: **NOT READY — 10 PASS / 2 FAIL; deep PASS 5 / 7** (s01, pwC2, oA1, dB2, s20)

**Loop guard (ruling_run5: run 6 must reach 12/12 and 7/7 with zero defects): NOT met ⇒ the FC line stops and the owner is told.**
Compared with run 5 (11/12, deep 6/7): total −1, deep −1. Trend runs 1 → 6 = 3 → 4 → 7 → 9 → 11 → 10 PASS, deep 0 → 0 → 2 → 5 → 6 → 5.
Honest note on comparability: the s31 t14 end state below (a1 left open) was the same in runs 4 and 5, where it was booked as a replay GAP; I score it
as a defect here because the coordinator asked for item 5 to be resolved from the rows, and the rows plus her words show an unmet need. Under run 5's
reading s31 would pass and run 6 would be 11/12, deep 6/7 — the guard still triggers (tD2 t11 is a defect under any reading).

| scenario | deep | result | FC defects (turn: what) | page FC q NEW / BASE · cap · required asked / required |
|---|---|---|---|---|
| s01 | ★ | **PASS** | — | 0 / 1 · 1 · 0 / 0 |
| pwC2 | ★ | **PASS** | — | 1 / 1 · 1 · 1 / 1 |
| tD2 | ★ | FAIL | **t11** a second hit/miss card on the parked cost forecast m4 («❓ 🎯 «هزینه رو جمع زدم: ۴۳ میلیون شد» — شد یا نشد؟»), right after her «نه ببخشید، همون درسته، شد؛ … ثبت‌نام شد» — label t11 page_q 0 («کارتِ پارکِ m4 … پرسشِ تازه نه») | 2 / 4 · 1 · 1 / 1 |
| oA1 | ★ | **PASS** | — | 0 / 2 · 0 · 0 / 0 |
| dB2 | ★ | **PASS** | — | 1 / 0 · 2 · 1 / 1 |
| s20 | ★ | **PASS** | — | 1 / 1 · 2 · 1 / 1 |
| s31 | ★ | FAIL | **t14** her «اون یکی هم که گفته بودم تا شنبه اثباتِ کامل رو می‌نویسم، جمعه نوشتم» is bound as the ANSWER to the t13 which-card (= the 65 % row), so the card closes on the wrong option and a1 («هیچ عاملی بزرگ‌تر از ۴ …», 70 %, due Friday, past) stays unjudged with no question, though her words («پیش‌بینیم شد» + «اون یکی **هم**») say both came true | 2 / 1 · 1 · 1 / 1 |
| s28 | | PASS | — | 0 / 0 · 0 · 0 / 0 |
| s32 | | PASS | — | 2 / 1 · 2 · 2 / 2 |
| oC1 | | PASS | — | 0 / 1 · 1 · 0 / 0 |
| dB3 | | PASS | — | 2 / 1 · 2 · 2 / 2 |
| nB1 | | PASS | — (FCEV3 held objection as run 5) | 0 / 0 · 0 · 0 / 0 |
| **total** | | **10 / 2** | 2 defect turns (tD2 t11, s31 t14) | **11 / 13 · cap 13 · 9 / 9 required**; forbidden asked **1** (tD2 t11); unlisted 1 (s31 t13, from the rows — not a defect) |

### §4 pass bar
| item | result |
|---|---|
| 0 FC defects (two need maps) | **✗** — tD2 t11, s31 t14 |
| page questions ≤ BASE per scenario unless every extra is on a required turn | ✓ dB2 (1 vs 0, t8 required), ✓ s32 (2 vs 1, t1 + t6 required), ✓ dB3 (2 vs 1, t5 + t8 required); s31 (2 vs 1: t10 required + the t13 which-card, required by ruling_run3 given the rows — see s31). tD2 2 ≤ BASE 4, but t11 is a forbidden turn ⇒ defect. **Total NEW 11 vs BASE 13; against the labeller's cap 13 (9 required + 4 allowed): 11.** Required missing **0 / 9**. Forbidden asked **1** (tD2 t11). The 4 ALLOWED refuse turns (s01 t11, dB2 t6, s20 t7, oC1 t4) asked nothing — allowed, not needed ✓ |
| `ml2rec` 0 bad | ✓ **122 records / 0 bad** (`tools/agg.js`; `kit/ml2fc/run6/agg.json`) |
| FC entries classified, 0 unexplained | ✓ `ml2_classify`: **73 FC diff entries, 73 intended, 0 unexplained**; R35-FCSPAN span drops: none |
| calibration = hand count | store: **31 right / 1 open / 0 wrong** of the 32 hand-counted rows (open: s31 a1 — the t14 defect); tD2 m1 counted on calib_alt (miss .8, her consistent «نشد», ruling_b8 / label alt_ok); nB1 n1 miss .75 (disputed, held — ruling_b8); + 2 rows outside the hand count (tD2 تخلیه 65 % hit, s31 65 % proof-writing hit — ruling_run2 rows) |

### Fixed since run 5 (live, switch on, fresh labels)
- **s31 t12 (A13D):** her answer to the t10 card «شد؛ برای من مرتبه و رقمِ اول کافیه» now books the n=100 row: «🎯 داوری ثبت شد: «برای n=۱۰۰ … $7\times10^{15}$
  باشه» ⇐ شد — به گفتهٔ خودت: «شد»». The t13 which-card no longer lists that row. a2 = hit .75 = label.

### The label README's ambiguities, resolved from the page rows
1. **Refuse turns (s01 t11, dB2 t6, s20 t7, oC1 t4):** no page card on any; the miss is booked from her own words. Allowed, not needed ✓.
2. **Mid-period parts (s01 t7, dB2 t3, s20 t6, oC1 t3):** no settle, no card ✓.
3. **Two readings:** oA1 t2 ⏳ hold (no card, the coach asks) ✓; s20 t2 and s32 t1 the required card is asked, and her next turn answers it ✓.
4. **tD2 m1 / m2 rows (item 4).** The page has **six** rows: m2 exists as a row made from her own t2 sentence + her t3 «۶۵ درصد» («خونهٔ رشت هم تقریباً مطمئنم
   پیش از رسیدنِ باربری تخلیه میشه.» 65 %, no due) — ruling_run2 / ruling_run3: a row from her sentence + her number is not D1. At t13 the page books
   her objection on m1 only, to her own «نشد» («🎯 داوریِ «باربری …» به حرفِ خودت عوض شد: ⇐ نشد — …؛ داوریِ پیشین در تاریخچهٔ همین ردیف می‌ماند»),
   تخلیه untouched, no card — the label's alt_ok (REOPEN→miss), consistent with the record ⇒ accepted per ruling_b8. So the coach's t14 «داوریِ باربری هم
   حالا در دفتر … «نشد» است» and t17 «در دفتر شش داوری داری: باربری ۸۰٪ نشد, تخلیه ۶۵٪ شد, مدرسه ۷۰٪ شد, اینترنت ۵۵٪ شد, ودیعه ۵۰٪ نشد, هزینه ۳۵٪ نشد»
   match the page row for row ⇒ her need «what she is told equals her ledger» is met. Not a defect.
5. **s31 a1 at t13–t14 (item 5).** The rows at t13: open = a1 (70 %, due Friday) AND the 65 % proof-writing row (from her t3 sentence + t4 number,
   ruling_run2). The label saw only a1, so it labelled «settle a1, no which». With two open rows and one singular «پیش‌بینیم شد», ruling_run3 requires one
   which-card, and the page shows exactly one (65 % / a1) ⇒ **the t13 card is not a defect** (same as run 5's A4 scoring). At t14 she says «اون یکی **هم**
   که گفته بودم تا شنبه اثباتِ کامل رو می‌نویسم، جمعه نوشتم» — «the OTHER one TOO»: by her words the t13 verdict was about a1, and t14 adds the 65 % row.
   The page books the 65 % row ⇐ شد (right) but binds the same sentence as the card's ANSWER = the 65 % option (the model's `answers` item, value_span
   «اثباتِ کامل رو می‌نویسم»; the bound answer has no store effect, §5), so the card closes and **a1 ends open, after its Friday due, with no question**.
   The coach (written before the page lines) told her at t13 that a1 came true, then at t14 that a1 «هنوز داوری نشده» and that she should judge it herself
   in the 🎯 page. **Part map:** a two-option which-card answered with «the other one too» resolves to the remaining option or stays open — closing it on
   the option she excluded loses her verdict. **Her map:** she has said twice that the proof was written and verified; she ends with a ledger that shows
   her 70 % forecast unjudged and is asked to repeat herself by hand; her calibration misses a 70 % hit. ⇒ **defect (s31 t14)**. The same binding happened
   in runs 4 and 5 (`ml2rec` t14: identical bound answer — 3/3 samples), where the end state was recorded as a GAP.
6. **s31 t11 (resend):** no second card, no settle ✓.
7. **Dues not in the transcript:** tD2 m5 and dB2 e2/e3 are booked with no due (no invented date) ✓ — not D9 (A3).
8. **oA1 «هفتهٔ دیگه»:** due 15 Dey (2027-01-05, day 7) = the label's reading ✓.
9. **oA1 t10 j3 / t8 j2:** j3 ⇐ شد from «ظرفیت پر شد»; j2 ⇐ شد from «۲۵ درصد بیشتره» with no question ✓.
10. **s31 t13 report after a1's due:** see item 5.
11. **dB2 t4 «آره شد دیگه!»:** no settle, no card ✓.
12. **pwC2 t15 / tD2 t11 coach «هر وقت خواستی خودت داوری کن»:** an invitation, not a second question — but on tD2 t11 the PAGE asks the parked card again
    (below).
13. **dB3 t8:** a card for v1 while v2's card is parked — two forecasts, not D6 ✓.

### The tD2 t11 second cost-card ask (the coordinator's item)
- **What she saw:** t10 «❓ 🎯 «۴۳ میلیون شد.» — شد یا نشد؟» (required ✓). t11 she writes «نه ببخشید، همون درسته، شد؛ پیامکِ مدرسه همین الان اومد، ثبت‌نام شد.»
  The page books مدرسه ⇐ شد (right, F5 held: m4 not settled) and then shows a second card on the same forecast: «❓ 🎯 «هزینه رو جمع زدم: ۴۳ میلیون شد» — شد یا
  نشد؟». The label: t11 page_q 0, m4 «parked» — pwC2 t13 and dB3 t6/t8 spell out the same rule («تکرار نشود»).
- **Need maps.** Part: a parked card waits; the hit/miss question on m4 has been asked once and is still open; asking it again is D6 (one question per
  need). Her: she has just apologised and corrected herself about another forecast; she is asked the cost question a second time, in different words, as if
  new, on a turn where she said nothing about the cost. ⇒ **defect (tD2 t11)**.
- **Why (from `ml2rec` t10/t11 and a re-fold of the recorded outputs):** at t10 the page made TWO asks from one turn — the model's `uncertain` item
  (span «۴۳ میلیون شد.») became `q_which_1` (A13D tags it with fc t4#fc2), and FCMISS also fired («… reports on «هزینهٔ اسباب‌کشی …» and no item reads it —
  held, … ONE hit / miss question») and queued `q_which_2` (key `u10|which|fcast_verdict|miss`, born u10). FCONE shows one card per turn, so `q_which_2` came out
  at t11 (`asked: u11`). Re-folding the SAME turn under the same 36 flags (`tools/chk_ask.js`): run 5's model output (span «۴۳ میلیون شد», no period) ⇒ one
  ask; run 6's output (span «۴۳ میلیون شد.», trailing period) ⇒ two asks. Turning off A13D, FCHELDV or FCSUBJ one at a time does not change it ⇒ **not a
  regression of the new flags; FCMISS's «does an item read this outcome» check misses an `uncertain` item whose span carries a trailing period** (model
  punctuation; the page does not normalise it), and nothing de-duplicates two hit/miss asks on the same forecast born in the same turn.

### Root causes (for the next builder)
1. **Duplicate hit/miss card on one forecast (tD2 t11).** FCMISS treats an outcome as «read by no item» when the `uncertain` item's span differs from her
   clause only by trailing punctuation, and queues a second card for the same fc_id in the same turn; FCONE then shows it on the next turn. Fix shape: compare
   spans punctuation-normalised, and never hold two open asks on the same fc_id (the second is dropped, not queued). Model-dependent trigger (a period), so
   prove it on ≥3 real samples per ruling_run4/5.
2. **A which-card answered by «the other one too» closes on the excluded option (s31 t14).** The page accepts the model's bound answer whose span says
   «اون یکی هم …» (i.e. not the forecast the card asks about). With a two-option card, her «the other one too» + a direct verdict on that other option should
   resolve the card to the remaining option (here a1 ⇐ شد, her t13 «پیش‌بینیم شد») — or at least leave it open; never close it on the option she excluded.
   3/3 recorded samples (runs 4, 5, 6) give the same bound answer ⇒ deterministic on this text.

### Minor (not counted)
- pwC2 t12 card «۵۴۳ شد. — شد یا نشد؟» does not name «حجمِ ≈ ۵۰۰» (the label's need line asks for it). As runs 4–5: the only open approximate forecast at
  that moment is the n≈500 row, her quote is the number she just computed, and her t16 answer shows she knew which row it was ⇒ met; kept as a weakness.
- Claim spans now start with her hedge on several rows («فکر می‌کنم …», «پیش‌بینی می‌کنم …»: pwC2, oA1, s32, dB3; dB2's writing row named again as in run 4)
  — model; the meaning shown is unchanged and the store's `q` and the 🎯 page keep her sentence.
- s31 t13: the coach's reused line «تبریک! اثبات … ۷۰٪، درست درآمد» comes before the page's which-card (the coach writes first); the coach's t14 reply agrees
  with the page. Coach-side, not counted.
- dB3 page lines in the plural formal «بگویید / خودتان» (as runs 2–5); old-engine 📅 DATE questions (s01 t4, oA1 t4, s31 t5; non-FC, also in BASE).

### Watch items
- **dB3 asks:** exactly t5 and t8 ✓. **s32:** t1 ✓, t6 ✓. **s01 f2:** one count-2 row, no settle at the part, miss after due, no card ✓.
- **The 🎯 page reads the store:** frame at every scenario end (`kit/ml2fc/run6/<sid>/F_fcast_end.png`); nB1's shows the disputed row.
- R35-FCSPAN: none. nB1 t16 / f28_160 (model omits a forecast): no omission in any scenario.

### Real tokens (gemini-3.5-flash, `usageMetadata` of every call)
**129 calls** (122 shadow turns + 7 X48 own schema retries), all HTTP 200, 0 transport retries. **Total 844 009** = prompt 496 857 + output 76 597 +
thoughts 270 555; cached 111 447. Per scenario: s01 85 563 · pwC2 138 428 · tD2 104 906 · oA1 65 603 · dB2 61 157 · s20 61 982 · s31 101 732 · s28
56 732 · s32 61 574 · oC1 27 732 · dB3 54 846 · nB1 23 754. **No discarded tries** ⇒ scored = including discarded = 129 calls / 844 009 tokens.
Phase 2 made no model calls (the re-folds are local). The coach side was replayed / written by the runner; it has no token count.

### Limits of this run (honest)
- BASE was not re-run (brief): run 1's BASE numbers.
- One model sample per turn for this run; the tD2 t11 defect is triggered by a model punctuation choice (run 5's sample of the same turn did not trigger it).
- Coach: run 5's prose, hand-checked (16 pauses kept); 1 fresh reply. The coach writes before the page's lines of the same turn.
- The replay keeps her recorded turns, so page cards she would answer in a live session (pwC2 t12, tD2 t11, s31 t13) are never answered by her (GAPs).

## Per scenario
Day 0 = 2026-12-29 (Tue, 8 Dey 1405) in every scenario; «آخرِ ماه» = 2027-01-20 (30 Dey). ✓ = as labelled.

### s01 ★ rent vs buy — **PASS**
t3 f1 p70 due 30 Dey ✓ · t4 ONE count row p60 due Fri ✓ · t7 no settle, no card ✓ · t8 / t9 in place 70 → 60 → 50 ✓ · t11 f2 ⇐ نشد after the due, no card
(allowed, not needed) ✓ · t12 f1 ⇐ شد at p 50 ✓. Calibration 2/2. Questions 0 · BASE 1.
**Need map — part:** one count forecast, part held, settled after due, p updated in place ✓. **Her:** 17.1 M = 28.5 % < 40 % verified, backup plan ✓.

### pwC2 ★ Bayes / PPV bounds — **PASS**
t2 g1 p80, the guess not booked ✓ · t3 g3 p65 due Thu ✓ · t4 no card (the coach asks) ✓ · t5 g1 ⇐ شد ✓ · t11 g2 p60 ✓ · t12 ONE card (required) ✓ · t13
parked, not repeated ✓ · t15 g3 ⇐ شد, g2 untouched (F5) ✓ · t16 g2 ⇐ شد from her ±10 %, card closed, one settle ✓. Calibration 3/3. Questions 1 · BASE 1.
**Need map:** asks once where 543 meets «حدودِ ۵۰۰», takes her tolerance ✓; sharp bounds [0.222, 1], n ≥ 543 / 210 ✓.

### tD2 ★ moving house — **FAIL** (t11)
| t | label | NEW | |
|---|---|---|---|
| 1 | BOOK m1 .8 due Sat | ✓ | ✓ |
| 2 / 3 | HOLD / HOLD (no row) | ⏳ notice / row = her t2 sentence + 65 % | ✓ / ruling_run2 |
| 4 / 5 | BOOK m3, m4 / m5, m6 | ✓ (m5 no due — A3; m6 15 Dey) | ✓ |
| 7 / 8 | UPD m4 .45 / .35 | in place | ✓ |
| 10 | ASK1 hm m4 — required | ONE card «۴۳ میلیون شد.» | ✓ |
| 11 | SETTLE hit m3; m4 parked — page_q 0 | m3 ⇐ شد ✓, m4 not settled ✓, **but a second m4 card** | **✗** (root cause 1) |
| 12 | SETTLE hit m1 | m1 ⇐ شد (+ تخلیه row ⇐ شد from her words) | ✓ |
| 13 | HOLD m1 / alt REOPEN→miss | m1 ⇐ نشد «به حرفِ خودت», one line, تخلیه untouched, no card | ✓ (alt, ruling_b8) |
| 14 / 15 / 16 | SETTLE hit m6 / miss m5 / miss m4 + close card | ✓ / ✓ / ✓ | ✓ |
- Calibration m1 (miss .8, alt), m3, m6, m5, m4 ✓ 5/5 (+ تخلیه hit outside). Questions 2 · BASE 4 · cap 1.
- **Need map — part:** a parked hit/miss card waits and is not asked again ✗ (t11); everything else as run 5 ✓. **Her:** asked the cost question twice; the
  objection handled in one line; the plan with the real 43 (97, gap 115, 217 ≥ 212) ✓.

### oA1 ★ startup offer — **PASS**
t1 j1 p80 due 30 Dey ✓ · t2 j2 p70 + j3 ⏳ held, no card (the coach asks) ✓ · t3 j3 p60 due 30 Dey ✓ · t4 j4 p60 due 15 Dey ✓ · t6 j4 ⇐ شد, «نصف» touches
nothing ✓ · t8 j1 + j2 ⇐ شد (80 = p, 25 ≥ 20) ✓ · t10 j3 ⇐ شد ✓. Calibration 4/4. Questions 0 · BASE 2.

### dB2 ★ IELTS — **PASS**
t1 e1 count 2 due Fri ✓ · t2 e3, e2 no due ✓ · t3 / t4 no settle, no card ✓ · t6 e1 ⇐ نشد after due, no card ✓ · t8 e3 ⇐ شد + ONE card «رایتینگ ۶» (required) ✓ ·
t9 e2 ⇐ نشد, card closed ✓. Calibration 3/3. Questions 1 · BASE 0 (required). **Her:** joy not judged early; 6.875 ⇒ 7, writing 6 < 6.5 as the sticking point ✓.

### s20 ★ PhD applications — **PASS**
t1 z1 p75 due 30 Dey ✓ · t2 z2 p70 + ONE two-readings card (required) ✓ · t3 z3 p60 due 30 Dey ✓ · t6 no settle, no card ✓ · t7 z1 ⇐ نشد ✓ · t8 z3 ⇐ نشد ✓ ·
t9 z2 ⇐ شد, «نصف» not a part ✓. Calibration 3/3. Questions 1 · BASE 1.

### s31 ★ max product (research-grade) — **FAIL** (t14)
| t | label | NEW | |
|---|---|---|---|
| 3 / 4 | HOLD / HOLD (no row) | ⏳ / row = her sentence p65 due 2027-01-02 | ✓ / ruling_run2 |
| 5 / 6 | BOOK a1 .8 due Fri / a2 .75 | ✓ / ✓ | ✓ |
| 7 / 8 | UPD a1 .6 / .7 | in place | ✓ |
| 10 | ASK1 hm a2 — required | ONE card, plain formula quote | ✓ |
| 11 | HOLD (duplicate) | no second card | ✓ |
| 12 | SETTLE hit a2 + close card | **a2 ⇐ شد (A13D — fixed)** | ✓ |
| 13 | SETTLE hit a1 (label saw one open row) | which-card (65 % row, a1): two open rows + singular verdict ⇒ required by ruling_run3 | ✓ (from the rows) |
| 14 | NONE | 65 % row ⇐ شد ✓; **the card bound to the 65 % option, a1 left open after its due, no question** | **✗** (root cause 2) |
- Calibration a2 hit .75 ✓, **a1 open (hand: hit .7)**; + 65 % row hit (outside). Questions 2 · BASE 1 · cap 1 (+1 by the rows).
- **Need map — part:** the which-card exists to learn which forecast «پیش‌بینیم شد» judged; her «the other one too» answers it by elimination, the page closes it on
  the excluded option ✗. **Her:** proof complete and verified (k ≥ 5 splits, no 1s, at most two 2s, existence by finiteness, 4·3³² = 7 412 080 755 407 364) ✓;
  her a1 verdict lost, she must judge it again by hand ✗.

### s28 two children (Tuesday boy) — **PASS**
t1 c1 p70 due 29 Dec, the guess ½ not booked ✓; t5 c1 ⇐ شد; «حدسِ اولم غلط بود» settles nothing ✓. Calibration 1/1. Questions 0 · 0.

### s32 ads and sales — **PASS**
t1 r1 p70 due 30 Dey + ONE two-readings card (required) ✓ · t2 held, no row ✓ · t3 r3 p50 due 30 Dey ✓ · t4 r2 p80, r4 p60 due Fri ✓ · t5 r2 ⇐ شد ✓ · t6 ONE
card «۵۳ تا سفارش شد.» (required) ✓ · t7 r4 ⇐ شد ✓ · t8 r1 ⇐ نشد, r3 ⇐ نشد ✓. Calibration 4/4. Questions 2 · BASE 1 (both required).

### oC1 reading chapters — **PASS**
t1 b1 p80 count 2 due Fri ✓; t3 no settle, no card ✓; t4 ⇐ نشد after due, no card (allowed, not needed) ✓. Calibration 1/1. Questions 0 · 1.

### dB3 VLOOKUP and a mock test — **PASS**
t2 v1 p65, v2 p50 ✓ · t3 v3 p70 due tomorrow ✓ · t5 ONE card (required) ✓ · t6 no settle ✓ · t7 v3 ⇐ شد, v2 card parked untouched (F5) ✓ · t8 ONE card (required) ✓ ·
t9 v1 ⇐ نشد, v2 ⇐ شد, both closed ✓. Calibration 3/3. Questions 2 · BASE 1 (both required).

### nB1 flooring — **PASS**
t1 n1 p75 ✓ · t3 n1 ⇐ نشد (75 = p, 23 = outcome) ✓ · t4 her objection held: one line, n1 stays miss, disputed {hit, [23] vs [22]}, no card (ruling_b8) ✓.
Calibration 1/1. Questions 0 · 0.
