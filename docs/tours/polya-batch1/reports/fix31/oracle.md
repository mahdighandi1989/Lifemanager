# Round-31 oracle builder — hand-back

Branch `worktree-agent-a79702a89d3b59d51`, head **b5c561ff** (on BASE31 04e8378e). Two commits, not pushed:
- a779b1c3 `test(lla-tour): R31 F8 oracle — reference recompute + 1074 generated properties (C205)`
- b5c561ff `test(lla-tour): R31 corpora F6 (407) and F2 (430) with C211-C216 entries, disputed list, tools`

Written only under `apps/learning-architecture/tests/variants/`. Copies in T: `T/ORACLE_R31_F8/`, `T/CORPUS_R31_F6.json`, `T/CORPUS_R31_F2.json`, `T/DISPUTED_R31.md`, `T/CORPORA_R31_README.md`. I fixed no code, read no fixer branch and never read page source. No symlinks. A grep found no e-mail addresses.

## Counts
| File | Entries | Detail |
|---|---|---|
| `ORACLE_R31_F8/properties.json` | **1074** | 39 contexts (A 8, B 8, C 12, D 11) and 155 data. Per datum: correction 155, natural digit-collision look-alike 75, synthetic look-alike 96, second correction 155, take-back 155, range 155, no-value negation 155. Also observed 114 (the runners' own sentences replayed in order), negative 8, carried R30 6 (F8-077…082). |
| `CORPUS_R31_F6.json` | **407** | 18 ruling entries (C211 ×5 lifecycles + 2 look-alikes; C212 F6-031 +2, F6-050 +1, F6-119; C213 F6-063, F6-042 +3) and 389 round-31 sentences. 4 are `needs_ruling`. |
| `CORPUS_R31_F2.json` | **430** | 16 ruling entries (C214 +4 look-alikes; C215 D31-8 + 3 no-share cases + 2 look-alikes; C216 +1; A31-11/21; B31·D23; D26-24) and 414 round-31 sentences. Clauses read: 479 equations, 91 remainders and 326 marked unread-by-oracle. |

Every entry cites its ruling(s) and its source run and turn (`src`, `round31X/<sid> pN`). Each F8 property states:
- the bound quantity (`bound`, `datum_after` with history);
- the exact stale set (`stale`, no more and no less), plus `not_stale`;
- every proposal, exact (`p/q`) and in her scale (C45/C161/C67);
- her text unchanged (`her_text_unchanged`);
- the digit-collision texts that must not change (`must_not_change`).

The ask is given where one is due (C200 «پس چند است؟», C88 «کدام عدد؟», C47 a choice with no number). Also listed: `accepted`, `accept_stale_base` (C87/C111) and `superseded` (C160).

## How the expectations were computed and checked
**F8 (`ORACLE_R31_F8/`)**
- `recompute.py` is an independent reference recompute. It uses exact `Fraction` arithmetic and the dependency closure over the relations her words record.
- A proposal uses the current value of every datum (C89). A range gives «از … تا …» on monotone dependants, checked on 11 points (C199). A dispute gives no number. A take-back supersedes earlier proposals. An acceptance re-bases the line. Her own fix re-records the line.
- Each context was read turn by turn from the round-31 transcripts and cross-referenced to CORPUS_R30_F8; 79 of its 85 ids map to a context, and the other 6 are carried.
- `verify.py` checks two things:
  - regeneration is byte-stable;
  - 35 values that rulings or findings state in words are reproduced. These include 66 (A31-39), 16.5625 (A31-42), 6,000 (A31-24), 2.4 bn / 240 M (A31-28), 15/11 (F8-001), 2,430 (C197 ×2), 43 / 7 (C198, D31-10), 12 and 14 (D31-13), 16.2 (B31·D12), 8.4 / 8,400 (B31·D19), 160/9, 121/3 and 17 (C31-31), √15.73, 62 / 31 (B31·D9), the ranges 2.3–2.5 bn, 5,880–6,720 and 3,400–3,600, the four C200 runs, B31·D17 and A31-42's stale set. **ALL OK.**

**F6**
- I wrote an independent Jalali calendar. It agrees with the calendar facts in CORPUS_R30_F6.
- Every date was computed from the turn's own page clock. Every weekday in an expectation was recomputed from its date: 5 slips were caught (4 automatically, 1 by hand).
- All 389 sentences were classified by hand against the rulings. 72 simple ones were first classified by rule and then checked by hand; 29 of those were corrected (`R31_corpus_tools/f6/over.txt`).
- `verdict_in_round31_auto` comes mechanically from the page lines: held 238, failed 34, unknown 117.

**F2**
- I wrote an independent reader, `fnum.py`. It handles:
  - scale words, fractions and percents;
  - «نصفِ», chains, quotient with remainder, and «و خرده‌ای، یعنی …».
- It applies C9 rounding or truncation at her last digit in her scale, C16/C44, C13 / B31·D23, and C180 (same sentence only).
- I checked by hand all 88 ✗ / «؟» equation verdicts and all 42 numeric remainder verdicts. This found and fixed about 15 reader errors before the final run.
- The cases the rulings name are reproduced:
  - D31-8: 13 − 6×2 = 1 ✓;
  - A31-11: ✗ 38.04;
  - A31-21: «؟ نسنجیده»;
  - F2-001 «از ۵۰ تا ۷ تا»: ✗ 8;
  - D30-5: ✗ 7;
  - A30-9: ✓.

## Disputed (for the coordinator) — not guessed
- `ORACLE_R31_F8/DISPUTED.md` D1–D13:
  - D1: hypotheticals that restate premises (`stale_disputed`).
  - D2: A s02 «۴ میلیون و ۲۰۰ − ۲۰۰ … تعمیر».
  - D3: rejecting a proposal «۲۲۰ نیست».
  - D4: a closure member whose recompute equals its recorded value (`same_value`).
  - D5: tA1 Wh line in the flow closure.
  - D6: **B31·D27.** The decision calls «۱٫۵، ۳٫۰۶» coincidental. The oracle puts them in the closure through fill time «۱۰۲» = E/48/60. The S2 stands either way.
  - D7: nB3 «۱۸ + ۷ = ۲۵» upstream line.
  - D8: nB3 cake range bound to the upper end.
  - D9: pwC1 count «۱۲» as a choice.
  - D10: proposals use the exact intermediates, never her slips.
  - D11: acceptance by «حدودِ».
  - D12: the builder's own phrases in generated sentences.
  - D13: a decision line → ask with no number.
- `DISPUTED_R31.md` F6-D1–D8:
  - D1: a weekday equal to today.
  - D2: «تا آخرِ هفته‌ی بعد» with suggested days vs C92.
  - D3: restating an asked day on that day.
  - D4: «آخرِ ماه».
  - D5: past tense with a future date.
  - D6: a bare «فردا.» with no act.
  - D7: «هفته‌ی بعد» without a weekday.
  - D8: «جمعهٔ بعد» said on a Sunday.
- `DISPUTED_R31.md` F2-D1–D3:
  - D1: the implicit scale of a bare operand.
  - D2: 15 remainder clauses with several numbers per part, marked `never ✓ unread`.
  - D3: 326 claims the oracle's reader does not parse; the C17/C138 floor only.

## Not done
- `verdict_in_round31` is null in the F2 corpus: I did not read the page's 📜 marks per clause.
- The F8 oracle covers 79 of the 85 CORPUS_R30_F8 ids by context; the other 6 are pointers only.
- I did not run the independent C204 judge pool. DECISIONS lists it under the oracle builder, but FIX31 gives it to each fixer.
- The F8 contexts were built from the round-31 transcripts, not from the r31 fixtures: the harness fixer's branch was not named to me.
