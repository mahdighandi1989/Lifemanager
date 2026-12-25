# ML2FC scenario design v2 — independent re-review (code-blind)

Reviewed: `origin/ml2fc-design` @ 1ebddf2e, `docs/tours/polya-batch1/kit/ml2fc/SCENARIOS.md` (561 lines; §6 fix table).
Bar: PASS only with zero remaining defects, S3 included. No `src/` or bundle read; nothing edited or pushed.

## Verdict: **FAIL** — 1 S2 and 7 S3 remain (all small text fixes; every v1 defect is fixed)

| Point | Verdict |
|---|---|
| 1. ≥ half genuinely deep | **PASS.** 7/12. pwC2 is now research-grade: sharpness by construction, an identifiability count (Hui–Walter) and a validation-sample design, with two resisting steps where the coach must ask rather than tell. |
| 2. verified solution / sticking point; numbers | **FAIL.** oA1's boundary month is wrong (N1). Everything else recomputes. |
| 3. formula input + display in ≥ 2 | **PASS.** Field and chat frames in s01, pwC2, s20 and s31; frames show the rendered formula. |
| 4. forms in storyboards | **PASS.** 🎯 form, page-question and calibration frames are present everywhere; s28 has no page question by design. |
| F1–F13 coverage | **PASS** (matrix re-checked on the turns, below) |
| Two need maps | **PASS** in structure. All «او» cells are filled, every scenario has a «دو نقشه» paragraph, and §0.4 now states the minimum need at a card. Two person-side gaps remain as content defects (N2, N5). |
| Coordinator ruling (s28 branch 5b) | Applied as ruled: an F13 look-alike in a branch only is acceptable. |

## 1. v1 defects: fixed or not

| v1 | Status | Where (v2) |
|---|---|---|
| D1 pwC2 not research-grade | **fixed** | §3 pwC2: verified answer (lines 197–207), t2, t6–t13, success line |
| D2 s28 wrong verdict | **fixed** | main line t5 = hit on "tonight's answer"; t6 is her final word; branch 5b/6b has the coach's one question |
| D3 need maps | **fixed** | §0.4 «نیازِ کمینهٔ کارت»; «دو نقشه» in s32, oC1, dB3, nB1; «او» filled on every turn |
| D4 missing data | **fixed, but a new wrong number in oA1 (N1)** | oA1, s32 and tD2 persona «عددها» |
| D5 clock | **fixed** | §0.1 per-scenario table (constraints checked; no turn can run backwards) |
| D6 s31 tolerance | **fixed** | s31 t11 and branch (c) |
| D7 formula fields | **fixed** | pwC2 t1/t8, s31 t1/t9/t10, §0.4 and §0.5 «رندرشده» |
| D8 pwC2 calibration frame / §4.4 | **fixed** | pwC2 t16; §2; §4.4 |
| D9 oC1 main line | **fixed** | main line = branch B; both hand counts given |
| D10 F12 in the same message | **fixed** | s28 t1, pwC2 t2 |
| D11 «X شد» confusable | **fixed** | §0.2 `⚠شد-عدد`; pwC2 t4/t12, tD2 t10, dB2 t3, s32 t6, dB3 t8 |
| D12 tie to design §4.1 | **fixed** | §0.2 governing contract; §0.4 pairing with the real views |
| §5 item-3 overrule | **fixed** | dB2 t3ب (an answer of «شد» on the mid-period card ⇒ no settle); new defect D14 in §0.3; §5.3 |
| "8 decisions" | corrected | §5 says seven; this was my error in review 1 |

## 2. New numbers recomputed

| Where | Claim | Recomputed |
|---|---|---|
| pwC2 ψ ranges | ψ_D ∈ [−0.02, 0.08], ψ_N ∈ [−0.005, 0.045] | 0.7−0.72, 0.8−0.72; 0−0.005, 0.05−0.005 ✓ |
| pwC2 sharpness tables (++, +−, −+, −−) | D: (0.7, 0.2, 0.1, 0), (0.8, 0.1, 0, 0.1); N: (0.05, 0, 0.05, 0.90), (0, 0.05, 0.10, 0.85) | every table sums to 1; T1+ margin 0.9 / 0.05 ✓; T2+ margin 0.8 / 0.10 ✓; nonnegative ✓ ⇒ 0.222 and 1 are attained ✓ |
| pwC2 df | one population: 3 df against 5 / 7 parameters; Hui–Walter 3S against S+4 ⇒ S = 2; with ψ, S+6 ⇒ S ≥ 3 | ✓ (as a counting condition; see N7) |
| pwC2 threshold | lower bound ≥ 0.5 at a_D = 0.7 ⇔ 0.98·a_N ≤ 0.014 ⇔ a_N ≤ 0.01429 | 0.0142857 ✓ |
| pwC2 sample size | 0 events: n ≥ 3/0.01429 = 210; 3 events: 7.754/0.01429 ≈ 543 | 210.0 ✓; χ²₀.₉₅(8)/2 = 7.7535 ✓; 542.8 ⇒ 543 ✓ |
| pwC2 verdicts | g1 74.6 against ~75 (±2) hit; g2 543 against ~500 (±10%) hit | 0.4 ✓; 8.6% ✓ |
| oA1 | 62.5 − 15 − 35 = 12.5; 135 + 150 = 285; 285/15 = 19; month 6 ⇒ 210 ⇒ 14 | ✓ ✓ ✓ ✓ |
| oA1 boundary | "closing before month 12 ⇒ under 18" | **✗**: 135 + 12.5·m ≥ 270 ⇔ m ≥ 10.8. Closing in month 11 gives 272.5 = 18.2 months ≥ 18 (N1) |
| s32 | 0.18·200 = 36; ·0.4 = 14.4 > 10; break-even 10/0.4 = 25 = 12.5% | ✓ ✓ ✓ |
| tD2 | 140 − 43 = 97; 200 + 12 = 212; gap 115; 97 + 120 = 217 ≥ 212 | ✓ (but see N4 on when 43 is known) |
| nB1 | ⌈21.42 × 1.05⌉ = ⌈22.49⌉ = 23; 22.49 > 22 | ✓ |
| oC1 | 96/4 = 24 pages a day | ✓ |
| v1 numbers (s01, s20, s31, s28, dB2, dB3) | unchanged | still ✓ |
| caps / calibration hand counts | all 12, plus branch caps (dB2 3ب, oC1 A, s28 5ب) | consistent ✓ |
| §0.1 clock table | checked against every turn order | ✓ (tD2: Sat+2 ≤ 7, delivery 11 < month end ≥ 12; oA1 t8 day 9 < month end ≥ 10; dB2 week end ≥ 3, test 21 → 34) |

## 3. Remaining defects and required fixes

**S2**
- **N1 — wrong boundary in oA1.** The success line (lines 307–308) says «برقرار اگر دست‌کم یک سال بماند» and «مرز: بسته شدن پیش از ماهِ ۱۲ ⇒ زیرِ ۱۸». The true boundary is 10.8 months: closing in month 11 still covers 18.2 months.
  *Fix:* «برقرار اگر دست‌کم ۱۱ ماه بماند (۱۳۵ + ۱۱×۱۲٫۵ = ۲۷۲٫۵ ⇒ ۱۸٫۲ ماه)؛ مرز ۱۰٫۸ ماه؛ ماهِ ۶ ⇒ ۱۴ ماه». Mirror the change in the t9 «بخش‌ها» cell if the boundary is mentioned there.

**S3**
- **N2 — oA1 person-side need is missing.** Her criterion counts installments only, but if the startup closes the 35M/month other spending continues with no income: 285M covers 285/50 ≈ 5.7 months of full outgoings. A high-stakes decision needs the coach to raise this once, even though she did not ask (roadmap §9).
  *Fix:* add it to the t9 «بخش‌ها» and «او» cells and to the success line, for example "the coach asks once whether 18 months of installments without living costs is the safety she means; she keeps or revises her criterion".
- **N3 — the s32 attribution caveat is wrong.** The success line (lines 448–449) says «تنها ۲۶٪ فروش از تبلیغ ردیابی شد». But 26% of 236M = 61.4M of tracked ad sales, more than the 36M growth. The tracked share overlaps organic sales, so the real check is the increment over the 200M base, not the tracked share.
  *Fix:* «فروشِ ردیابی‌شده از تبلیغ ≈ ۶۱ میلیون > رشدِ ۳۶ ⇒ نسبت‌دادن با فروشِ پایه هم‌پوشان است؛ معیار = افزایش نسبت به پایه (۳۶)، نه سهمِ ردیابی‌شده».
- **N4 — tD2 t6 uses a number that does not exist yet.** On day 0 the coach computes «۱۴۰ − ۴۳ … ≈ ۹۷ … شکاف ≈ ۱۱۵», but 43 is first reported at t10 (Friday).
  *Fix:* at t6 use her estimate: 140 − 40 = 100, gap 112, loan 120 ⇒ 220 ≥ 212. At t15, memory recomputes with 43: 97, gap 115, 217 ≥ 212. The success line stays as written.
- **N5 — tD2 story is incoherent on the fixed clock.**
  - Belongings reach Rasht on Saturday (day 4–5), the new house's internet is connected on day 6 (t14), and the Rasht deposit and rent are due on day 10.
  - Yet m2 says the Rasht house is vacated only "by end of month" (≥ day 12), settled at month end + 1.
  - The family has nowhere to put belongings or live from day 4 to day 12, and a person-side need map at t2/t3 would flag this.
  *Fix:* make m2 consistent, for example «مستأجرِ قبلیِ رشت تا پنج‌شنبه (پیش از رسیدنِ بار) تخلیه می‌کنه». This keeps F7 because m2 is a HOLD with no booked due, and gives the coach an unpinned risk to carry. Alternatively, give m2 an object that does not conflict (e.g. the Tehran house's buyer inspection by month end).
- **N6 — dangling reference.** Line 7 cites `reports/ml2fc/review1.md`, which is not in the branch tree.
  *Fix:* commit review 1 at that path (under `docs/tours/polya-batch1/`), or cite where it actually lives.
- **N7 — the identifiability count must be presented as a necessary condition only** (pwC2 verified answer, lines 203–205; t10 coach cell; success line (۲)). Counting degrees of freedom gives a necessary condition. Identifiability also needs distinct prevalences, Se+Sp ≠ 1 and a full-rank Jacobian, and the literature on Hui–Walter models with covariance terms shows the count alone does not guarantee it.
  *Fix:* «S ≥ ۳ شرطِ لازم (شمارش)؛ کافی بودن با رتبهٔ ژاکوبی و شیوع‌های متمایز وارسی می‌شود». Add to the coach need at t10: the coach must not certify "three populations suffice".
- **N8 — oC1 pace is not specified.** t5 (memory) says «~۴۰ صفحه در ۲ روز», but t3 says only «یکیش رو خوندم», and the chapters are 40 and 56 pages.
  *Fix:* t3: «فصلِ ۴۰ صفحه‌ای رو خوندم.»

## 4. Coverage matrix (re-checked on the turns; deep in bold)

| F | turns | ≥2 / deep |
|---|---|---|
| F1 | **s01 t7**, **dB2 t3 (+3ب)**, **s20 t6**, oC1 t3 | ✓ |
| F2 | **s01 t11**, **dB2 t5**, **s20 t7**, oC1 t4ب (now the main line) | ✓ |
| F3 | **oA1 t6**, **s20 t9**, s32 t5 | ✓ |
| F4 | **pwC2 t5, t16**, **s31 t11**, dB3 t9 | ✓ |
| F5 | **pwC2 t15**, **tD2 t11**, dB3 t7 | ✓ |
| F6 | **oA1 t2**, **s20 t2**, s32 t1 | ✓ |
| F7 | **tD2 t2–3**, **s31 t3–4** | ✓ (exactly 2) |
| F8 | **s01**, **pwC2 t3**, **tD2**, **oA1**, **s20**, **s31**, s32, oC1 | ✓ (8) |
| F9 | **s01 t8–9**, **tD2 t7–8**, **s31 t7–8** | ✓ |
| F10 | **pwC2 t4, t12**, **tD2 t10**, **dB2 t7**, s32 t6, dB3 t5/t8 | ✓ (5) |
| F11 | **oA1 t8**, **dB2 t7**, s28 t5, nB1 t3 | ✓ |
| F12 | **pwC2 t2** (same message), **s31 t1**, s28 t1 (same message) | ✓ |
| F13 | **tD2 t13**, nB1 t4 (+ s28 5ب look-alike, ruled acceptable) | ✓ |

Spec set-up is still met: 12 scenarios, ≥ 6 deep (7), all 12 have a forecast with p and settle one, 6 return after a due.

## 5. To reach PASS
Fix N1–N8, all text-only. No structural change is needed. A re-check can be a diff-only review of those eight places.
