# ml2b2 — hand-back to the coordinator (second ML2 builder: the real meaning errors)

Branch `ml2-b2` (from ml2-b1 f5c10d32), pushed. Resume card: `ml2b2.md`. Everything stays behind APP.Q31.ML2 / ML2_SHADOW (default OFF).
Tools and their outputs: `ml2b2_tools/` (they hold scratch paths; S = /tmp/claude-0/s/967059300564/scratchpad).

## Per-ruling status
- **Q1 G10**: accepted, nothing to change. The replaced datum keeps its own unit with the exact conversion; her new datum is stored word for word (tested two-sided in test_ml2_b2 q2).
- **Q2 A_s02**: DONE, red-first. A datum written without a unit gets no unit for its old value. The row is «1.6 ⇒ 150 سانت» (`old_unit ""` / `new_unit` hers) in `corr`, in `state.corrections` and in the shadow's `context.open.corrections`. No metre is inferred. The record holds 150 سانت. This reads «stays without one» as being about the OLD value only; the new datum carries her unit.
- **Q4a answers**: DONE (verifier, then the prompt). `EV49.shownQuestions`: an answer binds only to `last_question` while that question is open. A parked question is held. A context without `last_question` keeps the questions it lists. The shadow passes Q51 only the answers EV49 booked. On b1's own outputs this holds r34 dB3 t14, nB3 t5 and tD1 t7.
- **Q4b fcast_verdict**: DONE. The x6 field `fcast_verdict.approx_span` holds the forecast's own sign of approximation, checked inside its text. An outcome number that differs from the forecast's number (her restated p excluded) books no verdict: it is dropped with one closed question. Rejected alternative: a numeric fallback without the sign. It held three correct labels (f29_178, f28_150, r31 past04).
- **Q4c plan_done**: DONE, and widened after reading dB3 t8. A close is held with one «which?» when her words fit another open plan OR deadline at least as well (`V50.namesApart`):
  - a word counts from 3 letters;
  - two forms of one stem meet;
  - a record closed by another item of the same output is no rival.
  - `deadline_done` gets the same rule.
- **Q4d take-back of the final answer**: DONE and made exact. A said fix is refused only when the words it takes back are her final answer's words in the store. Another sentence of the same message stays a said fix (r34 pwB2 t7). The eval contexts carry no store answer, so on the eval set only the prompt line acts. There r29_079 and inf_04 are now kind `ans`, but they still have wrong rests / old words.
- **Q5 ml2.x6**: DONE. `problem_ref` is on every report item, `parts` items are `{span, problem_ref}`, and `fcast_verdict` has `approx_span`.
  - **Errata (a widening):** `problem_ref ""` on an item means the message's problem. 189 of 986 first attempts had failed on it; on a 120-case sample, retries went from 22 to 3.
  - The recorded set was re-captured under x6 before any STORY switch (authored outputs unchanged). The 663 x5 records are quarantined in `tests/fixtures/ml2rec_x5/` (README, REMOVAL_CANDIDATES).
- **Q6 refresh**: DONE. `ml2_rec.js refresh --cap DIR [--fxr DIR]` writes dropped/asks only from a byte-identical capture output, and logs each write (`_refresh_writes.jsonl`). Checked on a real re-capture of B_pwB2: it would write exactly t7. The later contexts of that run had moved, so the run was re-recorded whole.
- **Q3 disputed labels**: nothing relabelled. `ml2b2_disputed.md` holds:
  - the 41 cases (22 eval + 19 r34);
  - A1–A3, new disputed cases from the b2 runs: f2_034, move01, dB1 t16;
  - B1–B2, runner-authored recorded references that Q4d now refuses: A_s08 t14/t15, D_s38 t5.

## Scores — current labels, span equivalence (design §6.1 «Second full run»)
| set | outputs · code | P | R | item-exact | verified-and-wrong | harmful | real |
|---|---|---|---|---|---|---|---|
| 986 | b1 run · b1 code | 80.4 | 90.4 | 64.0 | 849 | 121 | 18 |
| 986 | b1 run · b2 code | 80.4 | 90.4 | 63.1 | 860 | 121 | — |
| 986 | b2 run · b2 code | 79.4 | 90.6 | 62.5 | 898 | 117 | 15 |
| 986 | b2 run · strict spans | 79.4 | 90.6 | 49.0 | 1096 | 147 | — |
| 465 r34 | b1 run · b1 code | 67.3 | 83.5 | 59.7 | 985 | 78 | 15 |
| 465 r34 | b1 run · b2 code | 67.3 | 83.5 | 59.4 | 982 | 71 | — |
| 465 r34 | b2 run · b2 code | 67.4 | 82.6 | 58.3 | 984 | 71 | 5 (+1 page gap) |

Notes on the table:
- The r34 b2 run used the same (quarantined) contexts and case ids as b1's run.
- Under x6, an item's problem is part of its exactness, so item-exact falls by about one point on the same outputs.
- 120-case sample (b1 / b2 pre-errata / b2 errata): harmful 8 / 9 / 9.

## Every remaining harmful item read (`ml2b2_harmful.json`)
For corrections, «same effect» was decided by folding both items.
- **eval 117** = span-boundary 80, disputed label 22, real 15 (14 cases):
  - deadline outcome is a feeling: dd04, dd07, dd13;
  - retract without an id or value instead of uncertain: un05, inf_26;
  - duplicate close: pl120;
  - a value answer read as yes or skip: book04 ×2, fcd07;
  - take-back as `ans` without rests / old words: r29_079, inf_04;
  - a step report booked as a said fix: inf_03 (new);
  - step retract without the old span: inf_12;
  - said row with nothing to rewrite: inf_24, inf_25 (new).
- **r34 71** = span-boundary 51, disputed reference 14, real 5, page gap 1:
  - real: A_s02 t14 (explained rounding booked as a fix), dB3 t15 (no-op day), nB3 t15 (per-table datum rewritten), dp2 t4 (new line forced onto old inputs), pwA1 t9 (new: objection booked as a said fix);
  - page gap: pwC1 t32 «۹ متر مکعب در ساعته» is refused, because the unit table reads a compound only with «بر».
- **b1's real errors**: of the 18 in eval, 5 are gone. Of the 15 in r34, 11 are gone. The verifier alone, on b1's outputs, catches 5 of the 15 r34 ones. Per-item fates: `ml2b2_tools/oldreal_out.json`.

## Real tokens (gemini-3.5-flash, accepted call of each record)
| run | total | in | out | thoughts | retried records |
|---|---|---|---|---|---|
| 986 | 4 302 924 | 2 422 294 | 464 648 | 1 415 982 | 189 |
| 465 | 3 181 279 | 1 671 816 | 333 087 | 1 176 376 | 55 |
| 120-case errata sample | 522 410 | | | | 3 |

The first attempts of the retried records are not in these sums.

## Gates (final build)
- All NO ERRORS: test_ml2_b2 48 (26 red on ml2-b1 sources; q6 3 red on the b1 ml2_rec.js), b1 32, store 6685, verify 621, ask 126, score 125, eval_schema, extract 53, real_arm 45, shadow 76, coachctx 41, replay 88. Replay kept the four DIFF.json unchanged, with no BLESS.
- `ml2_rec.js check` 663/0, refresh --dry 0 changes. build.py + --check in sync. Docs gate (handbook + supervisor_ownership) 14 passed.

## Open questions
1. Value answers: «نه، … پنجشنبه‌ست» was booked yes, and «موعد نداره» skip. A structural check is needed: value_span ≠ a yes/no span. Not ruled.
2. A take-back of an answer without `rests` (solved stays): should the verifier require rests for kind `ans`?
3. Retracts with no target id and no value (un05, inf_24–26): hold as uncertain instead of letting the fold refuse them?
4. Unit «X در ساعت»: read it as a compound like «بر»? This is a closed-grammar change, so it needs a ruling.
5. `EV49.PROBLEM_BOUND` does not yet hold the new x6 items (steps, stuck, …): should they be held while problem_ref is uncertain?
6. The reviewer's rulings on `ml2b2_disputed.md`, including B1–B2 (authored said-fixes of a final answer in the recorded set).
7. A real-arm run on the NEW (re-recorded) r34 contexts was not made. The comparison used b1's contexts on purpose.
