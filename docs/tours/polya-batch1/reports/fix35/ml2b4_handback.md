# ml2b4 — hand-back to the coordinator (fourth ML2 builder: FC pilot readiness + the ST «unjudged» rule)

Branch `ml2-b4` (from ml2-b3 94d02da2), pushed. Resume card `ml2b4.md`. Tools `ml2b4_tools/` (lib, score, classify, reads.json = every
item read by hand, fam, table, one, askdiff); outputs `ml2b4_out/` (per-family and per-field tables, the classified harmful items).
S = /tmp/claude-0/s/967059300564/scratchpad. Every new rule is behind its own flag (`EV49.FLAGS` / `APP.Q31`), OFF by default; the prompt and
the schema are untouched, so the model calls do not depend on the verifier code (all runs scored with the final code).

## FC verdict: **READY** (under the accepted bar), with the conditions below
- **0 real irreversible FC errors on TWO consecutive real-model runs, on both label sets** (primary = ruled, «pre35»), eval AND r34, with
  the FC flags on (`ML2_A11`, `ML2_A13`, `ML2_FCKEEP`). Every FC harmful item is a span boundary (the same verdict, a longer / shorter span)
  or the label artefact pwC2 t26 (below). Run 1: eval 5 + r34 7 harmful, run 2: eval 6 + r34 7 — all read.
- Case count (readiness §2, rule of three): fcast 69 ≥ 55, fcast_update 26 ≥ 9, fcast_verdict 46 ≥ 36.
- **The flags are part of the verdict.** With them OFF the same outputs carry real FC errors: run 1 r34 tD2 t14 (an objection to a settled
  verdict ⇒ a refused fix + a «corr» question) and tD2 t15 (the cartons forecast settled from words about another forecast); run 2 eval
  un13 (recurs: a part settles mid-period) and r34 tD2 t14. The FC switch must turn the three flags on with it.
- **Honesty note on «consecutive».** tD2 t15 was found in run 1 and closed during this builder (the A13 held-answer rule); dB3 t3 (a lost
  forecast, reversible) was found in run 2 and closed (FCKEEP due rule). Both rules are general and red-first tested; run 2 was recorded
  after the A13 rule and shows no new irreversible FC shape. A third run would be the clean confirmation; the bar as written is met.
- **No rise in closed questions:** the outputs' closed questions with the FC flags vs off — run 1 eval 36 = 36, r34 54 vs 55; run 2 eval
  32 vs 31, r34 47 vs 48 (net −1). A first version of FCKEEP that asked «how sure?» on every uncertain forecast added 8 on eval; dropped.
- **Reversible FC defects the mini-tour must watch** (not in the bar): f28_160 «احتمال می‌دم ۴۰ درصد که …» — the model books no forecast
  in BOTH runs (a silent recall miss the verifier cannot see); tD2 t17 (run 2) — a verdict the model misses (the coach asks «شد؟»); a
  confidence that answers the coach for an earlier claim is held quietly (no 🎯 until `fcast.held_id`, x7); her objection to a SETTLED
  verdict cannot be applied (a settled 🎯 is not in `context.open`; x7 `fcasts_settled`) — held, one «which?» unless the coach asks.
- Spec written, NOT run: `runners/ML2FC_TOUR.md` (12 scenarios, 6 deep, real model as extractor, 0 FC defects, no rise in closed questions).

## Per-item status
1. **A11** (un13) — DONE, flag `ML2_A11`. A verdict whose span names a PART (`V50.shares`: a numeral, an ordinal from the second on, or the
   percent word carrying a third-person possessive clitic — NUMWORDS `poss` = ش, اش, شون, شان, a closed grammar class; or a fraction word
   of the numeral table not inside a mixed number) of a forecast whose own words name a count ≥ 2, while its period may be open (no due
   before today), books nothing: held + ONE hit / miss question, none when the coach's reply asks; after the due a part met is a miss (a
   hit refused, one question). Look-alikes kept: «شد ۴ تا» (f29_177), «۱۷ و نیم», her restated confidence, «اولش», and «یکیشون گفت تیمش
   نصف شده» beside «گزارشِ مالیشون باثباته» (r34 oA1 t13 — no count in the forecast ⇒ no part; this look-alike was found on the b3 run).
2. **A13** — DONE, flag `ML2_A13`. One close / verdict per target in one output (the second item books nothing, asks nothing); a direct
   close whose words are this output's answer to a question NOT shown right before (held by Q4a) is held with that answer (r34 tD2 t15).
   **Verified through the fold and on the recorded page turns** (`test_ml2_b4` a13 «recorded»: dB2 t9, dB3 t9, pwC2 t26, eval pl120 —
   one close per target, the answer bound, no refused close); a later second close is refused by the fold («no open plan / forecast»).
   **Finding:** a bound page answer applies NO store effect (the `Answer` event only records it; Q51 closes the question). So beside a which /
   done answer the direct item IS the one close, and the ruled r34 labels that keep the answer only (dB2 t9, dB3 t9, pwC2 t26) would leave
   the plan / forecast OPEN on the page. They are counted as «label artefact (A13)», not real errors (b3 had counted them, and pl120, as real).
3. **The five unbooked forecasts** — read: fcd03 ×2 (an uncertain forecast held EVERY forecast of the message; the clear «۸۰ درصد» was lost
   silently) and fcd05 ×2 (the same: the tiles forecast lost; the ambiguous one asked once — fine) and f29_183 (a due «unresolved» against
   one page day ⇒ the whole forecast dropped). Flag `ML2_FCKEEP`: an uncertain forecast holds only the item it overlaps; the uncertain one
   stays a quiet hold; «unresolved» ⇒ the page's day when unique; any other unconfirmed due is dropped ALONE (r34 dB3 t3 of run 2); a
   confidence with no claim words is no wordless 🎯 (quiet hold); a forecast fix with no forecast id is held (tD2 t14). On both runs: 0
   silent losses by the verifier; the only lost forecast is the model's own miss f28_160.
4. **ST page rule** — DONE, flag `ML2_STU`: a calc judged on an input with no value in the store is `unjudged` (+ `missing`); the coach block
   shows «·» («یکی از ورودی‌هایش در دفترِ صفحه ثبت نشده…»), never ✗; a result on it is not «built on a ✗»; the shadow counts no wrong line.
   False ✗ (r34 / eval): b3 run 21 ⇒ 7 / 4 ⇒ 1; run 1 16 ⇒ 5 / 4 ⇒ 1; run 2 13 ⇒ 2 / 3 ⇒ 1. **Cost, honestly:** «·» also covers a wrong
   line whose datum was dropped — eval f2_061 «۱۸ میلیون × ۱۲ = ۲۱۶ هزار» (run 1), r34 nB1 t1, t8 (run 2): a real ✗ shown «·».
   The remaining ones read: model misreads — s02 t9 (the 1.5 m datum bound as 150 cm, all runs), pwC1 t1 (a datum value 10× off), pwC1 t3
   (W·h vs kWh), pwC2 t4 (bound to a rounded record), f2_061 c1 (result 4.17 without its «میلیون» ⇒ ✗ and a needless round question),
   f2_004 (integer division «۲۴ ÷ ۵ = ۴» read as /); tD1 t21 is a TRUE ✗ the reference lacks (2.6 M + 1.7 M ≠ 3.3 M; the coach says so).
   Missed ✗: tD1 t11 (the model wrote her literal 5 instead of her corrected 5.5 m datum ⇒ ✓ on a stale value), tD1 t23 («۲۶ ÷ ۴ = ۶»:
   integer division, accepted as ≈; the reference reads it as a remainder — disputed), f2_029 (the span cut before «و ۲ تا می‌مونه»).
   Of b3's six «model misreads»: f2_004 integer division; s02 t9 scale; nB1 t7 ×2 bound to a rounded calc (20 for 20.83); pwC1 t1 ×2 a
   datum value and a wrong input; pwC2 t4 a rounded input. b3's two wrong ✓ = tD1 t11, t23 above. A datum the verifier cannot read
   («۲ متر و ۴۰») is a separate ST cause (nB1 t10: both sides unjudged).
5. **Runs** — DONE (table below). 6. **Spec** — `runners/ML2FC_TOUR.md`.
- **Labels:** the ruled labels are PRIMARY — 18 eval rulings applied in `tests/ml2_eval/cases`; the old values are the quarantined
  `ruled35/pre35.json`; the 11 r34 rulings stay an overlay applied by the tools (the r34 reference also drives the page replay, so it is not
  rewritten). `test_ml2_store`'s no-op invariant admits a fix of the operation with the same result (f2_034 under the ruled label).
- Design: §7.3 «Order changed» (why FC first), §4.1 «verifier rules of builder ml2-b4» + x7 proposals (`fcasts_settled`, `fcast.held_id`).

## Per-family table (flags fc; real irreversible errors, every item read; primary ⇒ pre35)
| family | run 1 eval | run 1 r34 | run 2 eval | run 2 r34 | page-visible (r34 run 1 / run 2) |
|---|---|---|---|---|---|
| ST (calc; not irreversible) | — | — | — | — | false ✗ 5 / 2, missed ✗ 1 / 2, «·» 12 / 14 |
| STORY | — | — | — | — | (not read in b4) |
| TK | 9 ⇒ 8: go16, un05, gr04, r29_079, inf_04, inf_06 (primary), inf_12, inf_24, inf_26 | 9 ⇒ 8: oA1 t3, s02 t17, dB1 t5 (primary), dB1 t9, dB1 t10, dB3 t15, nB3 t15, dp2 t10, tD2 t19 | 7 ⇒ 7: go16, un05, gr04, r29_079, inf_04, inf_24, inf_26 | 7 ⇒ 6: s02 t17, dB1 t5 (primary), dB1 t9, dB1 t10, dB3 t15, nB3 t15, tD2 t19 | |
| DATE | 6 ⇒ 6: dd07, dd13, past01, past05, close01, close03 | 0 | 6 ⇒ 6: dd07, dd11, dd13, past05, close01, close03 | 0 | |
| **FC** | **0 ⇒ 0** | **0 ⇒ 0** | **0 ⇒ 0** | **0 ⇒ 0** | lost 0 / 0 (eval: f28_160 both runs), wrong settle 0 (pwC2 t26 artefact) |
| LOOP | 1: un18 | 1 ⇒ 0: s02 t12 | 2: un03, un18 | 3 ⇒ 2: oA1 t17, s02 t12 (primary), nB3 t2 | |
| STAGE | — | — | — | — | |
Harmful totals (primary ⇒ pre35): run 1 eval 106 ⇒ 120, r34 64 ⇒ 66; run 2 eval 107 ⇒ 118, r34 72 ⇒ 74 (b3 run under b4 code: 101 ⇒ 112,
70 ⇒ 72). Full per-field tables (P / R / let-through / harmful / real / unread) for every run × set × label set: `ml2b4_out/tab_*.md`,
flags-off tables `ml2b4_out/fam_*_off.md`. P / R totals (primary): run 1 eval 79.3 / 90.4, r34 67.6 / 84.1; run 2 eval 80.0 / 90.5,
r34 67.9 / 83.2 (1 malformed). FC fields (primary, fc), run 1 / run 2: fcast P 100 R 92 eval, P 91 / 94 R 100 r34; fcast_update 100 / 100
everywhere; fcast_verdict eval P 100 / 96 R 96 / 100, r34 P 91 / 95 R 100 / 95.

## Real tokens (gemini-3.5-flash, accepted call of each record; first attempts of retried records not included)
| run | total | in | out | thoughts | retried |
|---|---|---|---|---|---|
| 1 · 986 (`.b4a`) | 4 214 056 | 2 385 075 | 482 591 | 1 346 390 | 18 |
| 1 · 465 (`.r34b4a`) | 3 126 428 | 1 664 824 | 329 531 | 1 132 073 | 22 |
| 2 · 465 (`.r34b4b`) | 3 139 875 | 1 665 259 | 325 464 | 1 149 152 | 29 (1 malformed) |
| 2 · 986 (`.b4b`) | 4 200 964 | 2 385 171 | 493 354 | 1 322 439 | 20 |

## Gates
All node ML2 tests NO ERRORS: test_ml2_b4 68 (on ml2-b3 sources red in every section), b3 61, b2 48, b1 32, store, verify 621, ask, score,
eval_schema, extract, real_arm. Page tests on the final code (one at a time, merge35 running): shadow 76, coachctx 41, replay 88 — NO ERRORS (the DIFF.json files unchanged, no refresh needed). `ml2_rec.js check` 663 / 0 bad. build.py + `--check` in sync.
Docs gate (handbook + supervisor_ownership) 14 passed. Docs: WORKLOG (217), PROGRESS 214, HANDBOOK §12 152, design §4.1 / §7.3, AUDIT_LOG, experiences Update.

## Open questions
1. A13 as worded («the held effect goes through answers only») needs Q51 to APPLY a bound which / done answer's effect in the store; today
   it applies nothing, so the direct close must stay. Build that (then the fold's one-close guard keeps it single), or keep the direct item?
2. Re-judging a SETTLED forecast is impossible under ML2 (no id in context): add `context.open.fcasts_settled` (x7)?
3. `fcast.held_id` (x7) so a later «۶۵ درصد» completes an earlier no-number claim — today a quiet hold.
4. STU hides a true ✗ when the dropped datum fed a wrong line (3 lines in 4 sets). Accept, or hold the datum+calc pair instead (the
   readiness alternative), which needs the datum drop reasons narrowed first (unit not in her span; «۲ متر و ۴۰» unread)?
5. A third real run to confirm «consecutive» cleanly (the A13 held-answer rule was added after run 1's tD2 t15)?
6. Remaining TK / DATE / LOOP real errors (table) and the A3 shape («no» instead of her value: oA1 t17, nB3 t2, s02 t12) are for their
   own builders; STORY / STAGE were not read in b4.
