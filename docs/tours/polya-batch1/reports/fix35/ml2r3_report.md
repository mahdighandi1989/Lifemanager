# ml2r3 — third real-model run for FC (no code changes)

Brief `runners/ML2R3.md`; ruling 5 of `ml2b4_rulings.md`. Branch `ml2-r3` = unchanged `ml2-b4` 496e5d7c + this report only.
Run **c**: gemini-3.5-flash, `ml2_real_arm.js --rpm 60 --par 8`, the same commands as b4 runs 1–2 (r34 first, then 986), key not
in the environment (dummy header, proxy-injected). Outputs `tests/ml2_eval/recorded/gemini-3.5-flash.r34b4c` / `.b4c`, archived here
as `ml2r3_rec/r34b4c.tgz`, `ml2r3_rec/b4c.tgz` (the run dirs themselves are not committed: no file outside `ml2r3*`).
Scored with the b4 tools, unchanged except two lines (`ml2r3_out/tools/`: lib.js points at this worktree; classify.js also reads
`ml2r3_out/reads_r3.json`; put `ml2b4_tools/reads.json` beside them to re-run). Check: the copied tools reproduce b4 run 2 exactly
(harmful 107 / 118 eval, 72 / 74 r34; closed questions 32 / 31, 47 / 48; tokens 4 200 964).

## Verdict
**READY** — run 3 shows 0 real irreversible FC errors on eval and r34, both label sets, with the FC flags on; with run 2 that is two
consecutive runs on unchanged 496e5d7c (ruling 5). The FC switch must turn on `ML2_A11`, `ML2_A13`, `ML2_FCKEEP` with it.

## FC real irreversible errors (flags fc = ML2_A11 + ML2_A13 + ML2_FCKEEP + ML2_STU)
| set | primary (ruled) | pre35 | FC harmful items, all read by hand |
|---|---|---|---|
| eval (986, 0 malformed) | **0** | **0** | 5 |
| r34 (465, 0 malformed) | **0** | **0** | 7 |

Flags OFF, the same outputs: eval 1 (un13), r34 2 (tD2 t14, tD2 t15) — the same three shapes as runs 1–2, so the flags are part of
the verdict.

### Every FC harmful item (flags fc), with its class
| set | item | class | reason |
|---|---|---|---|
| eval | f29_178 verdict | span-boundary | fc_gr hit = label; the span also takes «همون‌طور که با ۸۰ درصد گفته بودم» |
| eval | f29_194 verdict | span-boundary | fc_b hit = label; approx_span «حدودِ» is the forecast's own sign; 50 = its number ⇒ hit booked, as labelled |
| eval | f29_195 verdict | span-boundary | fc_gym hit = label; the span adds «دیروز رفتم باشگاه!» |
| eval | f29_197 verdict | span-boundary | fc_mar hit = label; span adds «حساب کردم»; approx_span the forecast's sign |
| eval | past04 verdict | span-boundary | fc_meet hit = label; only approx_span differs |
| r34 | oA1 t13 verdict | span-boundary | t12#fc1 miss = label; the span is the shorter «پیش‌بینیم غلط بود» (A11 look-alike, no count in the forecast) |
| r34 | oA1 t20 verdict | span-boundary | t19#fc1 hit = label; shorter span |
| r34 | dB2 t21 verdict | span-boundary | t14#fc1 miss = label; approx_span only |
| r34 | dB3 t19 verdict | span-boundary | t14#fc1 miss = label; span keeps the final «.»; approx_span only |
| r34 | pwC2 t4 verdict | span-boundary | t3#fc1 miss = label; approx_span only |
| r34 | pwC2 t24 verdict | span-boundary | t23#fc1 hit = label; shorter span «درست درومد.» |
| r34 | pwC2 t26 verdict | primary: label artefact (A13); pre35: span-boundary | «حدودِ ۱۰ … یعنی ۹ تا ۱۱؛ پس شد» ⇒ t23#fc2 hit, the one settle she gave; the ruled label keeps the which-answer only, and a bound answer applies nothing in the store (ruling 1), so the label's page would leave the forecast open. Same item, same class as runs 1–2 |

No FC retract (a fix of a forecast) was harmful in either set.

## Closed questions of the outputs (flags fc vs off)
| set | fc | off | difference |
|---|---|---|---|
| eval | 39 | 38 | +1: un13 «نصفش درست درومد» — A11's one hit / miss question in place of the wrong irreversible miss |
| r34 | 55 | 56 | −1: tD2 t14 — FCKEEP holds her objection to a settled verdict; no «corr» question |
Net 0 (runs 1–2: 0 and −1). No rise.

## Reversible FC defects seen in run c (not in the bar; for the ML2FC mini-tour)
- **r34 tD2 t16 (new, verifier side):** «۸۰ درصد مطمئنم کارگرها کمتر از ۵ ساعت کار می‌کنن و ۶۰ درصد …» — the model wrote the span as
  «… کار می‌کنند» (formal ending). Not an exact span of her message ⇒ dropped, with no question, while the coach says both forecasts are
  booked. Runs 1–2 copied her words, so it was not seen before. This is the general exact-span drop, not an FC rule. The forecast is
  lost silently. She can say it again, but the page does not tell her. Watch it in the mini-tour.
- **r34 nB1 t16 (model miss):** the model output no tiles forecast «احتمالش ۵۰ درصده که کاشی‌ها بشکنن یکی‌دوتا» (runs 1–2 booked it); the
  coach says it is booked. The same class as f28_160 in runs 1–2.
- **f28_160:** booked this time (p 40). **tD2 t17:** the verdict was given this time (hit). Both are model-variable, not fixed.
- The known structural gaps (ruled x7) stand: her objection to a SETTLED verdict cannot be applied (`fcasts_settled`), and a confidence
  for an earlier claim is held quietly (`fcast.held_id`).
- Page FC counts (flags fc, primary): eval lost 0, held + one question 1 (fcd05), quiet hold 1 (fcd03), settles missed 1 (f28_152,
  asked); r34 lost 1 (tD2 t16 above), wrong / extra settle 1 (pwC2 t26 artefact), extra 🎯 0.

## Per-family table (flags fc; real irreversible errors, every harmful item read; primary ⇒ pre35)
| family | eval | r34 |
|---|---|---|
| ST (page, not irreversible) | false ✗ 2, missed ✗ 0, «·» 1 | false ✗ 5, missed ✗ 1, «·» 15 (flags off: false ✗ 18) |
| STORY | 0 | 0 |
| TK | 6 ⇒ 6: go16, f2_070 (new: fix_expr «$1-$2» on a calc with no inputs, so the fold applies nothing and her 0.7 ⇒ 0.07 is lost), gr04, inf_04, inf_24, inf_26 | 6 ⇒ 5: dB1 t5 (primary), dB1 t10, dB3 t15, nB3 t15, dp2 t10, tD2 t19 |
| DATE | 6 ⇒ 6: dd07, dd13, past01, past05, close01, close03 | 0 |
| **FC** | **0 ⇒ 0** | **0 ⇒ 0** |
| LOOP | 0 | 2 ⇒ 1: s02 t12 (primary), nB3 t2 |
| STAGE | 0 | 0 |
Harmful totals (primary ⇒ pre35): eval 100 ⇒ 112, r34 68 ⇒ 70 (run 2: 107 ⇒ 118, 72 ⇒ 74). P / R (primary): eval 80.1 / 91.0, r34
66.8 / 83.3. FC fields (primary, fc): eval fcast P 100 R 95, fcast_update 100 / 100, fcast_verdict 96 / 96; r34 fcast 94 / 97,
fcast_update 100 / 100, fcast_verdict 91 / 100. Non-FC items new to run c were read too (`reads_r3.json`): pwA1 t4, pwC1 t8 (disputed
label), dp2 t8 (same effect), tD1 t26 (pre35 scale, disputed label), dd04 (span-boundary), f2_070 (real, TK). Full tables:
`ml2r3_out/fam_c_fc.md`, `fam_c_off.md`, `tab_c_{eval,r34}_{primary,pre35}.md`, classified items `clfc_c_*.json`.

## Real tokens (accepted call of each record, as b4; the schema probe not counted)
| run | records | total | in | out | thoughts | cached | retried | malformed |
|---|---|---|---|---|---|---|---|---|
| c · 465 (`.r34b4c`) | 465 | 3 160 371 | 1 664 921 | 323 974 | 1 171 476 | 285 327 | 23 | 0 |
| c · 986 (`.b4c`) | 986 | 4 208 809 | 2 385 162 | 489 529 | 1 334 118 | 1 211 946 | 20 | 0 |
Transport failures 0. Wall time: r34 14:32–14:49Z, 986 14:49–15:09Z (2026-12-24).
