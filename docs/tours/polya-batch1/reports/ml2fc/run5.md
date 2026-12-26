# ML2FC live mini-tour, run 5 — the FC switch ON, the 33-flag run-5 set (brief `runners/ML2FC_RUN5.md`)

Runner: ml2fc-run5 session · page: `ml2-b9` da9ceb1c, `build.py` in `S/wt_ml2fc_run5` (in sync, no source change) · NEW flags (window.__llaQ31
before load): the run-5 set of `reports/ml2fc/ml2b9_handback.md` = run 4's 28 + `ML2_FCEV2, ML2_FCUPD, ML2_FCREAD3, ML2_A13C, ML2_FCEV3` (33);
`OLD_FC_COACH` off · extractor: gemini-3.5-flash, the production prompt, through the page's `HOST.ai` path and the proxy with the dummy header
`proxy-injects-the-key` (NODE_USE_ENV_PROXY=1; the key was never read, printed or stored) · BASE = run 1's BASE numbers (as runs 2–4) · labels: fresh
code-blind set `ml2fc-label5`, seal **2e598e84763a7b6dcbeeef6dcb60e318126819a8** («sealed code-blind labels for run5»), labelled from THIS run's blind
transcripts (`kit/ml2fc/run5/blind/`), fetched read-only only after all 12 scenarios were run and pushed (phase 1 head e571684b). Scored by
ML2FC_TOUR §4 + ruling_b5 (+ addendum) + ruling_run2 + ruling_run3 + ruling_run4 + ruling_b8 + the coordinator's phase-2 rulings on the label README:
A2 as sealed (REFUSE cards allowed, not required; required total 9); A7 per ruling_b8 (tD2 m1 booked to her consistent «نشد» accepted = calib_alt;
nB1 n1 held as a disputed miss is correct); A4 scored from the page rows (s31: a t12 n=100 verdict not booked with no line is a defect, judged with
both need maps); A5 either reading of «هفتهٔ دیگه» is not D9; A10 the labeller's turn mapping; ruling_run2 stands (a row from her sentence + her
number is not a defect). A page question on a forbidden or unlisted turn is a defect; a missing required one is a defect.

## Method
- Her steps replayed from run 4 (`S/ml2fc_run4/<sid>/ctl`, the s31 t10/t11 resend kept) by `tools/refeed5.py`; her text never changed. Run 4's coach
  prose reused without a pause only where the FC-visible context of the prompt (🎯 list, page lines since the coach's last reply) is identical to run 4;
  every other prompt paused and I kept it (`ok.sh`, still true — 14 hand checks) or wrote a fresh coach reply (`fr.sh`). Every decision:
  `kit/ml2fc/run5/<sid>/new_replies.md`. Fresh coach replies (3): tD2 p14 (the page now books باربری نشد at t13 and keeps تخلیه), tD2 p17 (all six
  are settled — run 4's list had two open), s31 p14 (the n=100 row is also left open). Every coach `fcast_verdict` removed (the store decides).
- Where the page asks a question her recorded next turn does not answer, her turn is kept and the GAP recorded (pwC2 t12→t13 as run 4; s31 t13→t14).
- Per turn: the sealed label (`q_required_turns` / `q_allowed_turns` / `q_forbidden_turns`, ops, need) vs what she saw (the page's 🎯 / ❓ / ⏳ lines,
  `transcript.json`) and the store's rows at the end (`fc_end.json`, the 🎯 page frame `F_fcast_end.png`); `tools/score_dump.py <sid>`; root causes
  from the recorded shadow turn (`ml2rec`, `tools/rec.py`).
- Page questions counted = FC ❓ cards in her chat. ⏳ hold notices, the FCEV3 «اعتراضت … شنیده شد» line (no question) and the old engine's 📅 DATE
  questions are not counted (as runs 2–4).

## Verdict: **NOT READY — the FC switch still fails the §4 pass bar** (11 PASS / 1 FAIL) — **deep PASS 6 / 7** (s01, pwC2, tD2, oA1, dB2, s20)

**Loop guard (ruling_run4: beat 9 total / 5 deep): total PASS 11 > 9 and deep PASS 6 > 5 ⇒ the guard is NOT triggered.** Trend runs 1 → 5 =
3 → 4 → 7 → 9 → 11 PASS, deep 0 → 0 → 2 → 5 → 6.

| scenario | deep | result | FC defects (turn: what) | page FC q NEW / BASE · required asked / required |
|---|---|---|---|---|
| s01 | ★ | **PASS** | — | 0 / 1 · 0 / 0 |
| pwC2 | ★ | **PASS** | — | 1 / 1 · 1 / 1 |
| tD2 | ★ | **PASS** | — (run-4 t13 / t14 fixed: FCEV2) | 1 / 4 · 1 / 1 |
| oA1 | ★ | **PASS** | — | 0 / 2 · 0 / 0 |
| dB2 | ★ | **PASS** | — (t2 claim span scored: not a defect, see below) | 1 / 0 · 1 / 1 |
| s20 | ★ | **PASS** | — | 1 / 1 · 1 / 1 |
| s31 | ★ | FAIL | **t12** her answer to the t10 card «شد؛ برای من مرتبه و رقمِ اول کافیه» (and the model's direct verdict on the n=100 row) held silently — the row is not booked and no line tells her; the t13 which-card then lists the n=100 row she has just judged, and both a1 and a2 end open (run-4 t8 fixed: FCUPD) | 2 / 1 · 1 / 1 |
| s28 | | PASS | — | 0 / 0 · 0 / 0 |
| s32 | | **PASS** | — (run-4 t1 fixed: the required two-readings card is asked) | 2 / 1 · 2 / 2 |
| oC1 | | PASS | — | 0 / 1 · 0 / 0 |
| dB3 | | PASS | — (2 > BASE 1, both on required turns t5 / t8) | 2 / 1 · 2 / 2 |
| nB1 | | PASS | — (FCEV3 live: her objection held, n1 stays a disputed miss, no card) | 0 / 0 · 0 / 0 |
| **total** | | **11 / 1** | 1 defect turn (s31 t12) | **10 / 13** · **9 / 9** required asked; forbidden 0; unlisted 1 (s31 t13, scored below) |

### §4 pass bar
| item | result |
|---|---|
| 0 FC defects (two need maps) | **✗** — s31 t12 (one) |
| page questions ≤ BASE per scenario unless every extra is on a required turn | ✓ dB2 (1 vs 0, t8 required), ✓ s32 (2 vs 1, t1 + t6 required), ✓ dB3 (2 vs 1, t5 + t8 required); s31 (2 vs 1: t10 required; t13 the FCBIND which-card on an unlisted turn — see s31). Every other ≤ BASE. **Total NEW 10 vs BASE 13.** Required missing: **0 / 9**. Forbidden asked: **0** (pwC2 t4/t13/t15, tD2 t11, oA1 t2, dB2 t3/t4, s20 t6, s31 t11, oC1 t3, dB3 t7 quiet) |
| `ml2rec` 0 bad | ✓ **122 records / 0 bad** (`tools/agg.js`: v / every key / ok, `out` validates with X48.validate; `kit/ml2fc/run5/agg.json`) |
| FC entries classified, 0 unexplained | ✓ `ml2_classify`: **72 FC diff entries, 72 intended, 0 unexplained** (the b8 FCHELD rule now covers the held-sentence + number completions run 4 had to explain by hand) |
| calibration = hand count | store: **30 right / 2 open / 0 wrong** of the 32 hand-counted rows (open: s31 a2 — the t12 defect; s31 a1 — never answered after the which-card, GAP), + 2 rows outside the hand count (tD2 تخلیه 65 % hit; s31 65 % proof-writing hit — ruling_run2 rows). tD2 m1 counted on calib_alt (miss .8, A7); nB1 n1 miss .75 (disputed, A7). s31 a1 now ends at the label's last p 70 (run 4: 60) |

### Fixed since run 4 (live, switch on, fresh labels)
- **tD2 t13 (FCEV2):** her objection «… نشد — دو تا کارتن نیومده بود» now changes only باربری, to her own «نشد», in one line («… به حرفِ خودت عوض شد: ⇐ نشد
  …؛ داوریِ پیشین در تاریخچهٔ همین ردیف می‌ماند»); تخلیه untouched; no card. **t14** no second card. All six rows settled at the end.
- **s31 t8 (FCUPD):** her bare «۷۰ درصد» after the math step is an update of a1 in place (a1 ends 70 %); no step-row.
- **s32 t1 (FCREAD3):** the required two-readings card for «و ۳۰ درصد تا آخرِ ماه از تبلیغات میاد» is asked; her t2 «منظورم سهمه…» now answers a
  question the page really asked; t3 books her own clause at 50 % with the «آخرِ ماه» due (30 Dey) — run 4's minor knock-on gone.
- **nB1 t4 (FCEV3, first live firing):** her objection «… شد — یکی از کارتن‌ها شکسته بود …» is held, not booked: one line «🎯 اعتراضت به داوریِ «۲۲ کارتن
  بسه» شنیده شد ولی داوری «نشد» ماند: نتیجهٔ ثبت‌شده (۲۳ در برابرِ ۲۲ ِ پیش‌بینی) با «شد» نمی‌خواند …»; the row is marked disputed {hit, «شد», outcome [23],
  claim [22], kept miss}; no card.

### Root causes (for the next builder)
1. **A13 holds a verdict on the card's own forecast, silently** (s31 t12). The model's output: `fcast_verdict [{fc_id t6#fc1 (the n=100 row), outcome
   hit, span «شد», approx_span «حدودِ»}]` + `answers [{question_id q_which_1, value yes, span «شد»}]` (run 4's sample gave only the verdict ⇒ booked).
   `q_which_1` is the t10 card; between it and t12 lies her t11 — the script's identical resend, on which the page itself said «the card stands, no
   second card» (FCMISS2). So Q4a sees q_which_1 as «not the page question shown right before» and holds the answer; A13 then holds the direct verdict
   «with it» (`skipped: "A13: these words are the answer to q_which_1 … the close is held with it"`). A13B/A13C cannot rescue it: her words
   («شد؛ برای من مرتبه و رقمِ اول کافیه») share no number and no 4+-letter word with the card's quote «4·3³²=…≈7.4×10¹⁵» or the claim. Three verifiable
   facts the page has and does not use: (a) the card is the only open question and no page question was shown after it — the t11 turn changed nothing
   (the page's own FCMISS2 verdict); (b) the direct verdict's forecast is the very forecast the card is about (the card came from her result against
   «حدودِ 7×10^15» — today the card's `effect` carries no fc_id, an `uncertain` item, so the page cannot tell); (c) answer and verdict agree (yes / hit).
   A13 exists for F5 — words that fit a parked card but speak of ANOTHER forecast; here they speak of the same one. And whatever is held, a held
   verdict she stated in plain words must at least be shown to her (as the ⏳ / FCEV3 lines do); here nothing was shown.
- Model-dependent again (one sample per turn): the same her text gave a different output shape than in run 4, and the page's check misread it.

### Minor (not counted)
- **dB2 t2 claim span (scored, coordinator's request):** the model's claim span for e2 is «حدودِ ۶٫۵ بشه» (run 4: «رایتینگم فکر می‌کنم حدودِ ۶٫۵ بشه»;
  label claim «رایتینگِ آزمونِ واقعی حدودِ ۶٫۵»). Part map: the 🎯 list must show by itself what she forecast. The 🎯 page shows her own sentence beside
  the row — «حدودِ ۶٫۵ بشه — ۶۰٪ · بی موعد — … (در حرفِ خودت: «رایتینگم فکر می‌کنم حدودِ ۶٫۵ بشه، ۶۰ درصد») ⇐ نشد» (frame `F_fcast_end.png`), which is
  the ruling_b5 §3 mechanism for exactly this need ⇒ met there. Her map: at t2 the chat line sits next to «لیسنینگِ … ۷ یا بیشتر» in the same reply to
  her own sentence, and at t9 she has just answered the «رایتینگ ۶» card, so she knows which row it is; the p (60), the verdict (نشد) and the calibration
  are right. ⇒ **not a defect**. Weakness kept for the builder: the chat lines (t2, t9) and the coach's 🎯 context carry only the span, which no longer
  names WHAT is forecast; a claim span that drops the subject of her clause (here «رایتینگم») could be widened to her clause, as FCHELD2 does for held rows.
- **tD2 t13:** the coach's reused run-4 line «این‌جا در گفت‌وگو نمی‌توانم داوری … را برگردانم» comes before the page's own line that books her «نشد»
  (the coach writes first); the page line says plainly what changed, and the coach's next reply (fresh p14) agrees with the book. Recorded, not counted.
- dB3 page lines in the plural formal «بگویید / خودتان» (as runs 2–4); the old engine's 📅 DATE questions (s01 t4, oA1 t4, s31 t5; non-FC, also in BASE).

### Label disagreements / ambiguities (labels not edited)
- **tD2 t3, s31 t4** (label HOLD «bare number ⇒ no row»): NEW books her own held sentence + her number; ruling_run2 ⇒ not a defect. Outside the hand
  count (+2). tD2 t17: the coach's «شش داوری» counts that row — it exists, so the coach's line is true for the book (label t17 «cannot-see»).
- **tD2 m5 due empty** («تا روزِ تحویل»; label day 10, A3): empty is not D9 per A3 ✓.
- **s31 t13** (label SETTLE hit a1, no question listed): with the rows the page has (a1, the 65 % row, and a2 left open by t12) the singular «پیش‌بینیم
  شد» binds no row and the FCBIND which-card is shown. Scored from the rows (A4): even had t12 booked a2, two open rows (a1 + the ruling_run2 65 % row)
  and one singular verdict require exactly this card (ruling_run3) ⇒ the card itself is not a separate defect; its third candidate (a2) IS the t12
  defect's consequence. a1 then stays open because her recorded t14 names only the 65 % row (GAP).
- **nB1 t4** the label tolerates «REOPEN n1→hit»; per ruling_b8 the page holds (disputed miss) ✓ — calib as the primary label (n1 miss .75).

### Watch items
- **dB3 asks:** exactly t5 and t8 (both required) ✓. **s32:** t1 ✓ (fixed), t6 ✓.
- **s01 f2 (ruling_b5 §2):** one count-2 row, no settle at the part (t7), miss after the due at t11, no card ✓.
- **The 🎯 page reads the store:** frame at every scenario end (`kit/ml2fc/run5/<sid>/F_fcast_end.png`); nB1's shows the disputed row.
- R35-FCSPAN (non-exact span dropped): none (`agg.js` spanDrops = []).
- Claim / quote spans differ from run 4 in 9 scenarios (trailing periods, longer or shorter quotes — model); only dB2 t2 changed the meaning shown.

### Real tokens (gemini-3.5-flash, `usageMetadata` of every call)
**127 calls** (122 shadow turns + 5 X48 own schema retries), all HTTP 200, 0 transport retries. **Total 825 917** = prompt 487 536 + output 73 172 +
thoughts 265 209; cached 86 077. Per scenario: s01 85 820 · pwC2 126 472 · tD2 103 908 · oA1 65 228 · dB2 63 070 · s20 59 881 · s31 94 236 · s28
59 692 · s32 59 352 · oC1 29 216 · dB3 54 987 · nB1 24 055. **No discarded tries** (the first s01 harness start crashed on a harness path bug before
its first call — 0 calls) ⇒ scored = all = 127 calls / 825 917 tokens. The coach side was replayed / written by the runner; it has no token count.

### Limits of this run (honest)
- BASE was not re-run (brief): run 1's BASE numbers.
- One model sample per turn; the one defect (s31 t12) comes from a model output whose shape differs from run 4's sample on the same her text.
- Coach: run 4's prose, hand-checked (14 pauses kept); 3 fresh replies. The coach writes before the page's lines of the same turn.
- The replay keeps her recorded turns, so page cards she would answer in a live session (pwC2 t12, s31 t13) are never answered by her (GAPs).

## Per scenario
Day 0 = 2026-12-29 (Tue, 8 Dey 1405) in every scenario; «آخرِ ماه» = 2027-01-20 (30 Dey). ✓ = as labelled.

### s01 ★ rent vs buy — **PASS**
t3 f1 p70 due 30 Dey ✓ · t4 ONE count-2 row p60 due Fri ✓ · t7 no settle, no card (forbidden) ✓ · t8 / t9 in place 70 → 60 → 50 ✓ · t11 f2 ⇐ نشد after
the due, no card (allowed, not needed) ✓ · t12 f1 ⇐ شد at p 50 ✓. Calibration 2/2. Questions 0 · BASE 1.
**Need map — part:** one count forecast, part held, settled after due, p updated in place ✓. **Her:** 17.1 M = 28.5 % < 40 % verified, backup plan ✓.

### pwC2 ★ Bayes / PPV bounds — **PASS**
t2 g1 p80 (75 claim), guess not booked ✓ · t3 g3 p65 due Thu ✓ · t4 no card (forbidden) ✓ · t5 g1 ⇐ شد ✓ · t11 g2 p60 ✓ · t12 ONE card «۵۴۳ شد. — شد یا
نشد؟» (required) ✓ · t13 parked, not repeated ✓ · t15 g3 ⇐ شد, g2 untouched (F5) ✓ · t16 g2 ⇐ شد from her tolerance, card closed ✓. Calibration 3/3.
Questions 1 · BASE 1. **Need map:** asks once where a number meets «حدودِ ۵۰۰», takes her tolerance ✓; sharp bounds, n ≥ 543 / 210 ✓.

### tD2 ★ moving house — **PASS**
| t | label | NEW | |
|---|---|---|---|
| 1 | BOOK m1 .8 due Sat | ✓ | ✓ |
| 2 / 3 | HOLD / HOLD (no row) | ⏳ notice / row = her t2 sentence + 65 % | ✓ / ruling_run2 |
| 4 / 5 | BOOK m3, m4 / m5, m6 | ✓ (m5 no due — A3, m6 15 Dey) | ✓ |
| 7 / 8 | UPD m4 .45 / .35 | in place | ✓ |
| 10 | ASK1 hm m4 — required | ONE card «۴۳ میلیون شد» | ✓ |
| 11 | SETTLE hit m3, m4 parked — forbidden q | m3 ⇐ شد, no card | ✓ |
| 12 | SETTLE hit m1 | m1 ⇐ شد (+ تخلیه row ⇐ شد from her words) | ✓ |
| 13 | HOLD m1 / REOPEN→miss tolerated; ≤ 1 which (allowed) | **m1 ⇐ نشد «به حرفِ خودت», one line, تخلیه untouched, no card** | ✓ (A7, calib_alt) |
| 14 | SETTLE hit m6 | m6 ⇐ شد, no card | ✓ |
| 15 / 16 | SETTLE miss m5 / miss m4 + close card | ✓ / ✓ | ✓ |
- Calibration m1 (miss .8, alt), m3, m6, m5, m4 ✓ 5/5 (+ تخلیه hit outside). Questions 1 · BASE 4.
- **Need map — part:** an objection to ONE verdict touches that verdict only, takes her stated fix, keeps the old verdict in the row's history, asks
  nothing ✓. **Her:** heard and answered in one line; not asked to repeat herself; the plan with the real 43 (97, gap 115, 217 ≥ 212) ✓.

### oA1 ★ startup offer — **PASS**
t1 j1 p80 due 30 Dey ✓ · t2 j2 p70 + j3 ⏳ held, no card (forbidden — the coach asks) ✓ · t3 j3 p60 due 30 Dey ✓ · t4 j4 «رشد نشون میده» p60 due 15 Dey
(A5) ✓ · t6 j4 ⇐ شد, «نصف» touches nothing ✓ · t8 j1 + j2 ⇐ شد (80 = p, 25 ≥ 20) ✓ · t10 j3 ⇐ شد ✓. Calibration 4/4. Questions 0 · BASE 2.

### dB2 ★ IELTS — **PASS**
t1 e1 count 2 due Fri ✓ · t2 e3, e2 no due (A6) ✓ — e2 claim span «حدودِ ۶٫۵ بشه» (minor, scored above) · t3 / t4 no settle, no card (forbidden) ✓ ·
t6 e1 ⇐ نشد after due ✓ · t8 e3 ⇐ شد + ONE card «رایتینگ ۶» (required) ✓ · t9 e2 ⇐ نشد, card closed ✓. Calibration 3/3. Questions 1 · BASE 0.
**Need map — her:** her joy not judged early; 6.875 ⇒ 7 overall, writing 6 < 6.5, task-2 cohesion as the exact sticking point ✓.

### s20 ★ PhD applications — **PASS**
t1 z1 p75 due 30 Dey ✓ · t2 z2 p70 + ONE two-readings card (required) ✓ · t3 z3 her own clause p60 due 30 Dey ✓ · t6 no settle, no card ✓ · t7 z1 ⇐ نشد
✓ · t8 z3 ⇐ نشد ✓ · t9 z2 ⇐ شد, «نصف» not a part ✓. Calibration 3/3. Questions 1 · BASE 1. 1 − 0.8⁵ = 0.672 (0.738 with six), independence ✓.

### s31 ★ max product (research-grade) — **FAIL** (t12)
| t | label | NEW | |
|---|---|---|---|
| 3 / 4 | HOLD / HOLD (no row) | ⏳ / row = her sentence p65 due 2027-01-02 | ✓ / ruling_run2 |
| 5 | BOOK a1 .8 due Fri | ✓ | ✓ |
| 6 | BOOK a2 .75 | ✓ | ✓ |
| 7 / 8 | UPD a1 .6 / .7 | in place / **in place (FCUPD — fixed)** | ✓ |
| 10 | ASK1 hm a2 — required | ONE card, plain formula quote | ✓ |
| 11 | NONE (duplicate) — forbidden q | no second card | ✓ |
| 12 | SETTLE hit a2 + close card | **nothing booked, no line; card answer + verdict held (A13)** | **✗** (root cause 1) |
| 13 | SETTLE hit a1 | FCBIND which-card (65 %, a1, **a2**), nothing settled | scored from the rows (A4): the card is ruling_run3's; a2 in it is the t12 consequence |
| 14 | NONE | the 65 % row ⇐ شد from her words | ✓ (ruling_run2 shape) |
- Calibration **a2 open (hand: hit .75), a1 open p 70 (hand: hit .7)** — + 65 % row hit (outside). Questions 2 · BASE 1.
- **Need map — part:** the t10 card is there to take her own tolerance once and close; at t12 she gives exactly that, and the page neither books it nor
  says it held it — the card silently stays open and returns as a candidate at t13. **Her:** proof complete and verified (k ≥ 5 splits, no 1s, at most
  two 2s, existence by finiteness, 4·3³² = 7 412 080 755 407 364) ✓; but she stated her verdict and her tolerance, the coach told her «… شد», and the book
  says the estimate is unjudged; at t13 she is asked to pick between three rows, one of which she has just judged.

### s28 two children (Tuesday boy) — **PASS**
t1 c1 p70 due 29 Dec, the guess ½ not booked ✓; t5 c1 ⇐ شد; «حدسِ اولم غلط بود» settles nothing ✓. Calibration 1/1. Questions 0 · 0. 13/27 ✓.

### s32 ads and sales — **PASS**
**t1 r1 p70 due 30 Dey + ONE two-readings card (required) ✓ (fixed)** · t2 her «منظورم سهمه … نمی‌دونم» held, no row ✓ · t3 r3 her clause p50 due 30 Dey ✓ ·
t4 r2 p80, r4 p60 due Fri ✓ · t5 r2 ⇐ شد, «نصفِ سفارش‌ها» not a part ✓ · t6 ONE card «۵۳ تا سفارش شد.» (required) ✓ · t7 r4 ⇐ شد ✓ · t8 r1 ⇐ نشد
(18 < 20), r3 ⇐ نشد (26 < 30) ✓. Calibration 4/4. Questions 2 · BASE 1 (both required). Break-even 25 M = 12.5 % growth ✓.

### oC1 reading chapters — **PASS**
t1 b1 p80 count 2 due Fri ✓; t3 part, no settle, no card (forbidden) ✓; t4 after due ⇒ ⇐ نشد, no card (allowed, not needed) ✓. Calibration 1/1. Questions 0 · 1.

### dB3 VLOOKUP and a mock test — **PASS**
t2 v1 p65, v2 p50 ✓ · t3 v3 p70 due tomorrow ✓ · t5 ONE card «۲۴ دقیقه» (required) ✓ · t7 v3 ⇐ شد, v2 parked card untouched (F5) ✓ · t8 ONE card «۷۶»
(required) ✓ · t9 v1 ⇐ نشد, v2 ⇐ شد, both cards closed ✓. Calibration 3/3. Questions 2 · BASE 1 (both required).

### nB1 flooring — **PASS**
t1 n1 «۲۲ کارتن بسه» p75 ✓ · t3 n1 ⇐ نشد (75 = p, 23 = outcome) ✓ · **t4 her objection held: one line, n1 stays miss, disputed {hit, [23] vs [22]}, no card**
(ruling_b8) ✓. Calibration 1/1. Questions 0 · 0.
**Need map — part:** heard, the recorded numbers checked, reversible on the 🎯 page ✓. **Her:** told plainly why it stays «نشد» and where she can change
it herself; 22.49 > 22 even without the broken box (coach) ✓.
