# ML2B9 hand-back — FCEV3: an objection that contradicts the recorded outcome is HELD, not booked (builder ml2-b9, 2026-12-26)

Brief: `runners/ML2B9.md` (claude/life-program-flow-diagram-q37jvr ad6e084a), from `reports/ml2fc/ruling_b8.md`. Branch `ml2-b9`, cut from
`ml2-b8` f49baf3c. One rule behind its own flag `ML2_FCEV3`, OFF by default, red first from the recorded run-4 turn and the real-model
samples, tested from both sides with look-alikes. The page only checks numbers already on record; the meaning (her new verdict, what her
fix replaces) is the model's; no word list. The live tour was NOT run.

## Item
| item | status | evidence |
|---|---|---|
| nB1 t4: her objection «اون داوری رو قبول ندارم؛ شد — یکی از کارتن‌ها شکسته بود، وگرنه ۲۲ تا بس بود» against the recorded «۲۳ تا کارتن رفت» (forecast «۲۲ کارتن بسه») must be held, not booked | **FIXED** — `ML2_FCEV3` | **How:** a Verdict carries the outcome numbers of her clauses that settled it (`EV49.outcomeNums`: a clause of the settling message that names the forecast — a 4+-letter word of its claim — or holds the verdict words; never the p) ⇒ `row.outcomeNums` (nB1: [23] at t3). When FCEV2 would book her new verdict, it differs from the recorded one, the claim has a number (22) and the outcome numbers stand — her fix, as the model reads it, gives the outcome no other number (its `fix_value`; its `fix_span` when the `old_span` she fixes holds a recorded outcome number) — the fold keeps «miss» and marks the row `disputed` {verdict hit, her words, outcome [23], claim [22]}; **no card**. Page: ONE line «🎯 اعتراضت به داوریِ «۲۲ کارتن بسه» شنیده شد ولی داوری «نشد» ماند: نتیجهٔ ثبت‌شده (۲۳ در برابرِ ۲۲ ِ پیش‌بینی) با «شد» نمی‌خواند. اگر چیزی جز این عددها در کار است، در «🎯 دفترِ پیش‌بینی» با «تغییرِ داوری» خودت عوضش کن …»; the 🎯 page shows «⚖ مورد اعتراض: گفتی «شد» … ۲۳ در برابرِ ۲۲ …»; her own «تغییرِ داوری» there sets `ml2.hand` and the store never writes over it (reversible, page test); the coach's settled-🎯 context names the dispute with the numbers (page test). **3 / 3 new real samples** (probe_b9) + the 3 probe_b8 samples: retract (old_span = the verdict quote, fix_span «شد», no fix_value) + `fcast_verdict t1#fc1 hit «شد»` ⇒ n1 stays miss, disputed, 0 cards on nB1. Flag off: hit (the b8 behaviour the ruling refused) |
| look-alike tD2 t13 «نشد — دو تا کارتن نیومده بود» (consistent with its record ⇒ still booked) | **as required** | The row «باربری تا عصرِ شنبه وسایل رو می‌رسونه رشت» has no number in its claim and none in the settling clauses ⇒ no recorded numbers ⇒ FCEV2 as is. **3 / 3 new real samples** + 3 probe_b8: m1 ⇐ miss, تخلیه stays hit, no card at t13 or t14 |
| look-alike: an objection with no recorded numbers ⇒ FCEV2 as is | **as required** | tD2 t13 above; a row settled before the flag (log with `nums9` stripped, folded again) ⇒ FCEV2 books hers (test) |
| further look-alikes (tests) | pass | her fix gives the outcome another number (the model's fix_value 22 on «۲۳ تا کارتن رفت») ⇒ booked, not disputed; the same verdict again ⇒ nothing; a verdict item with no retract (FCEV2 builds the fix) ⇒ held the same way; a number in a clause that names nothing of the forecast is no outcome number; the recorded t4 (no items) ⇒ nothing |

## Per-sample results (`ml2b9_tools/samples.js` ⇒ `ml2b9_samples.json`; each sample replayed in its scenario with the b9 flag set)
| sample | model shape | result |
|---|---|---|
| probe_b9 nB1 t4 s1 | retract «اون داوری رو قبول ندارم» (old_span = verdict quote, fix_span «شد») + verdict t1#fc1 hit «شد» | **PASS** — n1 miss, disputed:hit, 0 cards |
| probe_b9 nB1 t4 s2 | retract «اون داوری رو قبول ندارم؛ شد» + verdict hit «شد» | **PASS** |
| probe_b9 nB1 t4 s3 | retract «اون داوری رو قبول ندارم» + verdict hit «شد» | **PASS** |
| probe_b9 tD2 t13 s1 | retract (old_span «باربری اومد، عصرِ شنبه سرِ وقت») + verdict t1#fc1 miss «نشد — دو تا کارتن نیومده بود.» | **PASS** — m1 miss, تخلیه hit, no card t13 / t14 |
| probe_b9 tD2 t13 s2 | same shape | **PASS** |
| probe_b9 tD2 t13 s3 | same shape | **PASS** |
| the 26 probe_b8 samples with the b9 flags | (b8's) | **26 PASS** (nB1 t4 ×3 now checked as held) |

**probe_b9: 6 samples, 6 calls, 6 PASS. All samples with the b9 flags: 32 / 32 PASS.** FCEV3 adds nothing to the model's context: the nB1 t4 and
tD2 t13 contexts and prompts are byte-equal with and without the flag (test «prompt»), so the b8 samples are samples of this page too.

## Replay table (`ml2b9_tools/table.js` ⇒ `ml2b9_table.json`; same labels and rulings as ml2b8_handback)
**b8** = the b8 set (run-4 page + FCEV2, FCUPD, FCREAD3, A13C) on the recorded outputs; **b9** = b8 + FCEV3; **b9p** = b9 with the probes
(probe_b9, then probe_b8, probe_b7, probe_b6, probe_b5). Cell = FC page questions; ✗q not-allowed; ✗miss required missing; ? unlabelled; r ruled.

| run | b8 | b9 | b9p | b8 cal | b9 cal | b9p cal |
|---|---|---|---|---|---|---|
| 4 total (BASE 13) | 11 (✗q 0, ✗miss 0, r 1) | 11 (✗q 0, ✗miss 0, r 1) | **10 (✗q 0, ✗miss 0, r 1)** | 30/2/0+2 | 30/2/0+2 | **30/1/0 a1 +2** |
| 4 nB1 | 0 | 0 | 0 | 1/0/0 | 1/0/0 | **1/0/0 (disputed 1)** — b8p was 0/0/0 a1 |
| 4 tD2 | 2 | 2 | 1 | 4/1/0+1 | 4/1/0+1 | 4/0/0 a1 +1 (m1 «نشد», her stated verdict, label-accepted) |
| 3 total | 9 (✗q 1, ✗miss 1) | 9 (✗q 1, ✗miss 1) | 10 (✗q 1, ✗miss 0) | 31/1/0+1 | 31/1/0+1 | 31/1/0+2 |
| 2 total | 11 (✗q 1) | 11 (✗q 1) | 9 (✗q 0, ✗miss 0) | 30/2/0+2 | 30/2/0+2 | 32/0/0+2 |
| 1 total | 9 (✗miss 2, ? 2) | 9 (✗miss 2, ? 2) | 10 (✗q 0, ✗miss 0, ? 1) | 25/7/0 | 25/7/0 | 31/1/0 |

- **0 wrong verdicts** in every column of all four runs. **Run 4 b9p: 0 not-allowed, 0 missing.**
- The b8 columns equal ml2b8_handback's b8 / b8p (except nB1, which FCEV3 fixes): nothing else moves.
- Run 3 ✗q 1 is the same s31 t13 FCBIND which-card ruled not a defect in run 4 (A6), as in ml2b8_handback; the recorded-output ✗miss of runs
  1 / 3 go away with the probes, as before.
- **Changed turns b8 ⇒ b9** on the recorded outputs (`ml2b9_changes.json`, `ml2b9_tools/changes.js`, all four runs, turns + rows incl. verdict,
  p, disputed): **0**. (The recorded nB1 t4 has no items; only a sample with her new verdict reaches the rule.)

## Flags
- New: `ML2_FCEV3` (OFF by default; needs FCEV2's path). No prompt line, no context key.
- **Run-5 set:** run 4's 28 (`ML2, ML2_SHADOW, ML2_LIVE, ML2_FC` + the 21 b5/b6 rule flags + the 7 b7 flags) + `ML2_FCEV2, ML2_FCUPD,
  ML2_FCREAD3, ML2_A13C` + `ML2_FCEV3` = 33.
- Nothing removed; with the flag off every path is b8's (all b1..b8 tests unchanged; full replay below).

## Real tokens (gemini-3.5-flash through the proxy, dummy header `proxy-injects-the-key`, NODE_USE_ENV_PROXY=1; the key was never read, printed or stored)
- 6 samples, **6 calls**, all HTTP 200, every output validates (`ml2b9_tools/validate.js`: run 1–4 kit records + probe_b8 + probe_b9 = 520 / 0 bad).
- **Total 38 183** = prompt 23 574 + output 4 252 + thoughts 10 357 (cached 13 762).

## Gates
- `tests/test_ml2_*.js`: node — **b9 49** (with the probe_b8 + probe_b9 samples), b8 39, b7, b6, b5, b4, b3, b2, b1, store, verify, ask, score,
  eval_schema, extract, real_arm: NO ERRORS; page — **b9_page 9**, b8_page 8, b7_page, b6_page, fcswitch, coachctx 48 (with `LLA_BASE_FILE` =
  the f49baf3c build: every flag-off prompt byte-equal to the base), shadow 76, replay 88 — all NO ERRORS (shadow, replay, b9_page, b8_page
  re-run on the final pin; the others on the pre-docs build of the same code, the only later change being two comment lines).
- Red-first: `test_ml2_b9.js` with `LLA_SRC` = the f49baf3c sources: **17 failed / 28 passed** (the passes are the flag-off sides, the
  look-alikes that must not change, and the prompt / runs checks); `test_ml2_b9_page.js` on the f49baf3c build: **5 failed / 4 passed**.
- **Found and fixed:** `test_ml2_store` «purity» (no Arabic-script character in a49) FAILS on f49baf3c itself — the b8 A13C comment line
  held Persian quotes (ml2b8_handback listed store as NO ERRORS). The comment is now English (and my own new comment lines in a49 / a52);
  store 6 692 / 0.
- `tests/ml2_rec.js check`: 34 runs / 663 records / **0 bad**. `ml2b9_tools/validate.js`: run 1–4 records + probe_b8 + probe_b9 outputs:
  520 / **0 bad**.
- `build.py` + `--check`: in sync. Docs gate (`pytest -q tests/test_learning_architecture_handbook.py tests/test_supervisor_ownership.py`):
  **14 passed**.
- `tests/tour1_r31_fullreplay.js`, flags off, base f49baf3c (built in this worktree before any change, ownership.json included; pin
  `S/b9/basepin`, sha1 1ded9597… = the ml2-b8 pin) vs the final ml2-b9 build (pin `S/b9/pin`, sha1 9cc9dd62…). All **112 runs, 8 281 turns**,
  NONREPRO excluded (`ml2b9_tools/fullreplay.sh`, reports in `ml2b9_fullreplay/`): **0 changed turns in all 112 runs** (no order flips this
  time, so no re-dump was needed) ⇒ with the flag off the page is unchanged.
- Not run here (repo gate, the merge's job): `python -m pytest tests/ -q` and `cd frontend && npm run build`.

## Known limits / open (honest)
- **An objection that gives a new outcome number only inside its verdict words** (no fix of the recorded outcome words, no fix_value) is held:
  the page does not read numbers out of her verdict words, because a number reader also reads «یکی از کارتن‌ها» as 1. The row stays reversible
  on the 🎯 page and the line tells her so. No sample showed this shape.
- **The check needs a number in the claim and one in the settling clauses.** A forecast without a number (tD2 «باربری … تا عصرِ شنبه») is
  never held: its objection is booked as FCEV2 does — that is the brief's look-alike, but it means a non-numeric objection is never checked.
- **Rows settled before the flag carry no outcome numbers** ⇒ FCEV2 as is; in run 5 (flag on from the start) every row has them.
- The coach sees «disputed» on the turns AFTER the objection (the coach replies before the extractor runs on that message); on the turn
  itself the recorded coach already argued with the numbers.
