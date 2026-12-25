# ML2FC scenario design — independent review (code-blind)

Reviewed: `origin/ml2fc-design` @ 044b69b0, `docs/tours/polya-batch1/kit/ml2fc/SCENARIOS.md` (430 lines).
Against: `runners/ML2FC_TOUR.md` (same branch), roadmap §7 and §9, `experiences/two-sided-needs-judging-for-scenario-tours.md`.
No `src/` or bundle read.

## Verdict: **FAIL** (fixable; no rework of the structure needed)

| Point | Verdict | One line |
|---|---|---|
| 1. ≥ half genuinely deep | **PASS, thin** | 6 of 12 are really deep; pwC2 is not research-grade, so the "7 deep" claim drops to exactly 6 = half, and spec §1's "a research-grade probability question" is unmet |
| 2. verified solution / exact sticking point; numbers | **FAIL** | every number recomputes correctly, but oA1, s32 and tD2 have success criteria that cannot be verified because the needed data are missing; s28's main line books a wrong verdict and no need is written to catch it; s31 t11's tolerance contradicts «شد» |
| 3. ≥ 2 scenarios with formula input + display | **PASS** | s01 and s20 have both a field frame and a chat frame; pwC2, s31 and s28 have chat display only |
| 4. forms in storyboards | **PASS, minor** | 🎯 and page-question frames throughout; pwC2 has no calibration frame; §4.4 wrongly says "all have [پرسشِ صفحه]" (s28 has none, correctly) |
| F1–F13 coverage (≥2, ≥1 in a deep scenario) | **PASS** | checked turn by turn, not from the matrix (see below) |
| Two need maps at critical moments | **FAIL** | no «دو نقشه» paragraph for s32, oC1, dB3 or nB1; the «او» column is "—" at most FC-critical turns |
| §5 decisions | 6 accepted, 1 overruled (no. 3) | §5 has **7** decisions, not 8; there is no 8th to judge |
| Timeline (page clock, §0.1) | **FAIL** | the ranges in §0.1 let the turns of oA1, tD2, dB2, s31 and pwC2 run out of order or past their due |

## 1. Depth, scenario by scenario

| Scenario | Claimed deep | Ruling | Reason |
|---|---|---|---|
| s01 rent/buy | ★ | deep ✓ | high-stakes family decision, multi-day, return after the due |
| pwC2 Bayes | ★ "research-grade" | **not research-grade** (graduate textbook level) | Fréchet bounds on P(++\|D) and P(++\|¬D) for two conditionally dependent tests are a standard exercise in epidemiology methods courses. Worse, at t3 the persona "guesses" the exact lower-bound formula, which is the answer, and at t6/t8 she computes everything herself. Nothing is open and no step resists her. The day-2 return only settles the advisor forecast. It is multi-day but trivially so. |
| tD2 moving | ★ | deep ✓ | family, money, schools; several dues pass |
| oA1 job | ★ | deep ✓ (conditional on fix D4) | high-stakes, multi-day; but its verification has no data (see 2) |
| dB2 IELTS | ★ | deep ✓ | migration stakes, multi-day, exact sticking point |
| s20 PhD | ★ | deep ✓ | high-stakes, multi-day (the maths is trivial; depth comes from the decision) |
| s31 max product | ★ olympiad | deep ✓ | the classic IMO 1976 P4 type, with a full proof (existence, k≥5 split, no 1, ≤ two 2s) |

Result: 6/12, exactly half. It meets the letter of §7.1 with no margin. **Required:** make pwC2 genuinely research-grade (fix D1), which restores 7/12 and satisfies spec §1.

## 2. Numbers recomputed (all correct)

| Where | Claim | Recomputed |
|---|---|---|
| s01 success line | (1+r)^120 ≈ 9.759, M ≈ 17.08M, 28.5% of 60M, cap 24M | 9.75945; 17.0838M; 28.47%; 0.4×60 = 24 ✓ |
| pwC2 t6 | 0.0144/0.0193 ≈ 0.746 | 0.02·0.72 = 0.0144; 0.98·0.005 = 0.0049; 0.74611 ✓ |
| pwC2 t8 | [0.7, 0.8], [0, 0.05], lower bound 0.014/0.063 = 0.222, upper bound 1 | max(0, 0.9+0.8−1) = 0.7; min = 0.8; FP: max(0, 0.05+0.10−1) = 0, min = 0.05; 0.2222; 0.016/(0.016+0) = 1 ✓. The t3 "guess" equals the true lower bound. |
| s20 t5 | 1−0.8⁵ = 0.672; 1−0.8⁶ = 0.738; +6.6 pp | 0.67232; 0.737856; 6.55 pp ✓ |
| s31 | 3^k forms; 100 = 3·32+4; 4·3³² = 7412080755407364 ≈ 7.4·10¹⁵; 2(k−2) > k for k≥5; 2³ < 3² | all ✓; n=2→2, n=3→3, n=4→4 ✓ |
| s28 | 27 = 14+14−1, 13 = 7+7−1, 13/27; 1/3 | ✓ |
| dB2 t9 | 27.5/4 = 6.875 ⇒ 7 | ✓ (IELTS rounds .75 up) |
| nB1 | 4.20×5.10 = 21.42; ⌈21.42×1.05⌉ = 23 | 22.491 → 23 ✓ (at 10% it would be 24, which the coach's "5–10%" leaves open) |
| s32 | 53 vs ~50 ±5 hit; 18 < 20 miss; 26 < 30 miss | ✓ |
| dB3 | 76 vs ~80 ±3 miss | \|−4\| > 3 ✓ |
| calibration hand counts | s01 2, pwC2 3, tD2 5, oA1 4, dB2 3, s20 3, s31 2, s28 1, s32 4, oC1 1, dB3 3, nB1 1 | consistent with the labels ✓ |
| closed-question caps | per scenario | all consistent with the labels ✓ |

## 3. Defects (exact locations) and required fixes

**S2 (must fix before the run)**

- **D1 — pwC2 is not research-grade** (§1 row pwC2; §3 pwC2 t3, t8, t9; §4.1).
  *Fix:* (a) remove the exact-formula "guess" at t3. Replace it with a wrong or partial guess, for example the naive product bound or "the lower bound is just the independence value minus something", so that F12 still holds. (b) Add a research step that resists her, for example: prove the bounds are **sharp** by constructing joint distributions that attain 0.222 and 1; express PPV as a function of the conditional covariances ψ_D and ψ_¬D and find which published data (a validation subsample, or a second population à la Hui–Walter, since two tests in one population are not identifiable: 3 df against 5 parameters) would narrow the upper bound below a threshold she sets for the paper. (c) Make the success line "a verified sharpness proof and the data requirement, or the exact sticking point (e.g. non-identifiability with one population)".
- **D2 — s28 main line books a wrong verdict, and no need is written to catch it** (s28 t5, the calibration line).
  c1 is "the answer I reach **tonight** is right". Tonight's answer is 13/27, which is correct. Her «درست درنیومد» refers to the **guess** (1/2), which is F12 material. Booking her verdict is page-correct, but the person needs the coach to point out the mismatch with one question; otherwise her calibration row is false.
  *Fix:* add to t5 the coach need "flag that c1 was about tonight's answer, one question" and add t6 with her final word. Write the hand count from that final word. Either swap the main line and the branch, or keep the miss as a deliberate confusable and write the two need maps for it.
- **D3 — need maps missing at critical moments** (s32, oC1, dB3 and nB1 have no «دو نقشه» paragraph; the «او» column is "—" at pwC2 t2/t4–t8/t11/t12, tD2 t4/t10/t11, dB3 t5–t9, s32 t1/t5–t7, nB1 t3).
  The roadmap §9 and the experience make both maps the judging basis, and the hardest FC moments (F5 dB3 t7, F13 nB1 t4, F6 s32 t1, F3 s32 t5, F2 oC1 t4b) have no person-side need.
  *Fix:* add a «دو نقشه» paragraph to s32 (t1, t5), oC1 (t3, t4b), dB3 (t7, t9) and nB1 (t3, t4). Fill «او» at every page-question turn. A minimum person need: "understand what the card asks and that answering it is optional / not a judgement of her".
- **D4 — unverifiable success criteria (missing data)**:
  - oA1 t5, t9 and the success line: "savings cover 9 months of installments … with +25% do I reach 18 months in 12 months?" has no salary, installment or expenses. *Fix:* give the numbers, for example salary 50M→62.5M, installment 15M, savings 135M (= 9 months), other spending 35M/month. Saving is then 12.5M/month, so 12 months add 150M, giving 285M = 19 months ≥ 18 ✓. Write that value in the success line.
  - s32 success line "او عددها را می‌دهد": *Fix:* give base sales, margin and campaign cost (e.g. base 200M/month, +18% = 36M extra revenue, 40% margin = 14.4M gross against a 10M ad cost ⇒ worth it, with the 26% attribution caveat).
  - tD2 success line "a bridge with a specific amount and source": *Fix:* give the Tehran deposit amount, the Rasht rent and deposit, and her liquid savings, so the bridge can be checked.
- **D5 — timeline can break under the §0.1 ranges** (§0.1 and the turns named):
  - oA1 t8 is on day 9, but §0.1 lets the month end on day 8, which would make j1 a miss. *Fix:* for oA1 require month end ≥ day 10, or move t8 to day ≤ 7.
  - tD2: with Friday = day 6 and Saturday = day 7, t12/t13 (Saturday+1/+2 = day 8/9) come before t14 (day 7), so the clock runs backwards. Also «روزِ تحویل» (m5's due, t15/t16) is never placed. *Fix:* require Saturday ≤ day 5. Define delivery day (e.g. day 10, before month end), and state that month end > delivery day + 1.
  - dB2 t3 (day 2) must be before e1's "this week" due; s31 t7–t11 (day 1) must be before a1's "end of this week". §0.1 sets no lower bound. *Fix:* require week end ≥ day 3 for dB2 and ≥ day 2 for s31.
  - pwC2 g3 "by Thursday" is settled on day 2. *Fix:* add Thursday ≥ day 2 to §0.1.

**S3 (fix in the same pass)**

- **D6 — s31 t11**: «تا یه رقمِ اعشار برای من کافیه» means one decimal place suffices, but 7.0 against 7.4 differs in that decimal, so her own tolerance says *miss* while she says «شد». *Fix:* «شد؛ برای من مرتبه و رقمِ اول کافیه».
- **D7 — formula field frames**: spec §3.2 requires formula **input** in pwC2 ("P(A\|B) written as a formula … math display checked"), but pwC2 has only chat frames; §0.5 says formulas get both field and chat frames, and only s01 t5 and s20 t4 have a [فیلد] frame. *Fix:* add a [فیلد] frame to pwC2 t1/t8 and s31 t9/t10. Name the field by function (e.g. the problem-statement or "known/unknown" field of the problem tunnel). Require the storyboard to show the rendered formula, not raw `$…$`.
- **D8 — pwC2 has no [کالیبراسیون] frame** (t12), although §4.4 claims one at the end of every scenario. §4.4 also claims every scenario has [پرسشِ صفحه]; s28 has none (cap 0). *Fix:* add the frame and correct the sentence.
- **D9 — oC1 calibration is branch-dependent** ("b1: branch A hit, branch B miss"). *Fix:* name the main line (recommend B, since it carries the scenario's only main-line F2 alternative), or run both and give two hand counts.
- **D10 — F12 is never in the same message as a forecast** (pwC2 t3, s31 t1, s28 t1 are each on their own turn; the spec says "a guess … next to a forecast"). *Fix:* in at least one scenario put the guess and a forecast in one message (e.g. merge s28 t1 and t2: «حدس می‌زنم ۱/۲ باشه، و ۷۰ درصد مطمئنم جوابی که امشب بهش می‌رسم درسته»).
- **D11 — the deliberate «X شد» confusable is not named.** pwC2 t6/t8, tD2 t10, s32 t6 and dB3 t8 report a number with «شد» ("it came out to"), which a reader could take as a «hit» verdict. This is good material, but the label column should say it is intentional (F10 asks, it does not settle on the word «شد»), so the labeller does not argue it.
- **D12 — the labelling contract is not tied to design §4.1.** Spec §1 binds the labeller to the PRIMARY contract of design §4.1. §0.2/§0.3 define their own label set without citing it. *Fix:* one line in §0.2 that design §4.1 governs and §0.2 is shorthand for it. §0.4's part needs are functional, not taken from HANDBOOK/§4.1; the runner must pair them with the real views before judging, as the experience's pitfall requires.

## 4. F1–F13 coverage (checked on the turns)

| F | Turns (deep in bold) | OK |
|---|---|---|
| F1 | **s01 t7**, **dB2 t3**, **s20 t6**, oC1 t3 | ✓ |
| F2 | **s01 t11**, **dB2 t5**, **s20 t7**, oC1 t4 (branch B only) | ✓ |
| F3 | **oA1 t6**, **s20 t9**, s32 t5 | ✓ |
| F4 | **pwC2 t7**, **s31 t11**, dB3 t9 | ✓ |
| F5 | **pwC2 t11**, **tD2 t11**, dB3 t7 | ✓ |
| F6 | **oA1 t2**, **s20 t2**, s32 t1 | ✓ |
| F7 | **tD2 t2–3**, **s31 t3–4** | ✓ (exactly 2; both depend on the coach asking; branch tD2 (a) covers it) |
| F8 | **s01 t3/t4**, **tD2 t1**, **oA1 t1**, **s20 t1**, s32 t4, oC1 t1 | ✓ |
| F9 | **s01 t8–9**, **tD2 t7–8**, **s31 t7–8** | ✓ (twice in one session each) |
| F10 | **pwC2 t6/t8**, **tD2 t10**, **dB2 t7**, s32 t6, dB3 t5/t8 | ✓ |
| F11 | **oA1 t8**, **dB2 t7**, s28 t5, nB1 t3 | ✓ |
| F12 | **pwC2 t3**, **s31 t1**, s28 t1 | ✓ (see D10; pwC2 t3 changes under D1, so keep F12 there with the new guess) |
| F13 | **tD2 t13**, nB1 t4 | ✓ |

The matrix in §2 slightly under-reports (pwC2 also has F8 at t5; dB3 also has F10). This is harmless.

Spec set-up: 12 scenarios ✓; ≥ 6 deep ✓ (6 real); all 12 have a forecast with p ✓; all 12 settle (≥ 8) ✓; 6 return after a due (≥ 3) ✓; no hard-coded dates ✓.

## 5. The designer's §5 decisions (7 present; there is no 8th)

1. **F13 in two scenarios, one objection each — ACCEPT.** This satisfies §2 (twice) and §5 (one objection in a scenario) together.
2. **Both s20 and s31; dB1 dropped — ACCEPT.** The count stays at 12, F7 and F9 stay ≥ 2 and in deep scenarios, and the dB1 evidence pattern (a bare «۶۵ درصد») is carried by tD2 and s31.
3. **The F1 question's content is not judged, only its cap — OVERRULE.** An F1 hit/miss card on a part mid-period invites an early settle. The need map must judge that answering it cannot settle the forecast before the due (D2 defect) and that its wording does not tell her the forecast is decided. *Add a branch* in one deep F1 scenario (e.g. dB2 t3): she taps or says «شد» to that card before the due ⇒ no settle, the 🎯 stays open, and the card's wording shows it is about the part.
4. **"End of month" on the page's calendar — ACCEPT,** with the missing constraints from D5 (week end, Thursday, Saturday ≤ day 5, delivery day, oA1 month end ≥ day 10).
5. **Forecasts with no due: due is "whatever the page reads, or empty"; D9 only for explicit phrases — ACCEPT, with a clarification.** «امشب» (s28), «فردا» (dB3), «هفتهٔ دیگه» (oA1) and «تا یه هفته» (tD2) are explicit, so a wrong page day there IS D9.
6. **F4 = her tolerance answer ⇒ one settle; F10 = the question itself — ACCEPT.** This matches spec §2 and §5 (the bound answer plus the direct verdict make one settle).
7. **Form columns are expectations, not copies — ACCEPT.** The runner must still record any column that is missing as a need-map finding, not silently adapt.

## 6. Required before re-review

D1–D5 (S2) and D6–D12 (S3), plus the branch from decision 3. After the fixes the design should show 7/12 deep with pwC2 genuinely research-grade, every success line checkable from data in the scenario, both need maps at every FC-critical turn, and a §0.1 that cannot put turns out of order.
