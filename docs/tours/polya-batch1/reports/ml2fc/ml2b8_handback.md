# ML2B8 hand-back — the root causes of the ML2FC run 4 (builder ml2-b8, 2026-12-26)

Brief: `runners/ML2B8.md` (claude/life-program-flow-diagram-q37jvr b751da75). Branch: `ml2-b8`, cut from `ml2fc-run4` 81225f1c (= ml2-b7 +
the run-4 kit). Every rule is behind its own flag, OFF by default, red first from the recorded run-4 turn (`kit/ml2fc/run4/<sid>/ml2rec`),
tested from both sides with look-alikes. The page only verifies and asks; the meaning is the model's; no word list. Every model-dependent fix
was checked on ≥ 3 real-model samples. The live tour was NOT run. The sealed labels were copied unchanged from `origin/ml2fc-label4`
a73b726c into `kit/ml2fc/run4/labels/`.

## Per item
| # | root cause (ruling_run4) | status | evidence |
|---|---|---|---|
| 1 | A whole-message correction reopens every verdict of the message; her «نشد» re-asked; a second card (tD2 t13 / t14) | **FIXED** — `ML2_FCEV2` (+ prompt line) | The fold reopens only the verdict her fix is about: the model's new verdict item on a settled forecast, else the verdict whose quote her old_span holds, else the one her fix words name; the sibling verdict stands. Root problem found: settled forecasts were not in the model's context, so it could not name the one she disputes (its first try put «نشد» in the number field `fix_value`, which validation stripped). Under the flag the context lists `open.fcasts_settled` (id, words, p, outcome, source message + quote). **Recorded t13** (no verdict item): only باربری reopened, ONE card (an allowed turn), **t14 no card**, تخلیه stays hit. **3 / 3 real samples of t13**: retract + `fcast_verdict t1#fc1 miss «نشد — دو تا کارتن نیومده بود»` ⇒ m1 ⇐ miss, no card at t13 or t14, تخلیه hit; the page line «🎯 داوریِ «…» به حرفِ خودت عوض شد: ⇐ نشد — «…»». Look-alikes: a verdict-only output (no retract) builds the fix of the recorded quote; the same verdict again changes nothing; a span not in her message is never booked; run-1 tD2 t11 recorded keeps its one card (with the flag its probe gives «ثبت‌نام شد» ⇒ hit, no card). Flag off: both reopened, the t14 card (the defect) |
| 2 | A bare percent update booked as a NEW row whose claim is her math step (s31 t8) | **FIXED** — `ML2_FCUPD` (+ prompt line) | A new fcast whose span and a results / calc / steps / check span of the same output lie inside one another, or that restates an open row, is a ForecastUpdate: of the restated row, else the one open row, else the open row her previous message re-rated (the store's log), else ONE page-own «این درصد برای کدام پیش‌بینی است؟» card (never the model's own uncertain update: run-1 tD2 t3 stays quiet); the same p ⇒ nothing. **Recorded t8**: `ForecastUpdate t5#fc1 70`, no step row, a1 ends p 70 (label UPD .7). **3 / 3 samples of t8**: the model itself gives `fcast_update t5#fc1 p70` ⇒ the same. Look-alikes: s31 t5 / t6 / t7 (sample) unchanged; a claim of its own is booked as before; several open rows and no re-rating ⇒ the one card (page test: the line names both forecasts in her words, no id). Flag off: the new row (the defect) |
| 3 | A share-like percent filed as a guess skips the two-readings check; «آخرِ ماه» lost at t3 (s32 t1 / t3) | **FIXED** — `ML2_FCREAD3` | FCOMIT no longer counts a guess item as reading a percent ⇒ held + the FCREAD2 card. A new fcast that holds a held percent (not its p) and a 4+-letter word of the held words completes that hold, its due read by the page's calendar from the held words when it has none. **Recorded t1**: the required card «و ۳۰ درصد تا آخرِ ماه از تبلیغات میاد — … اطمینانِ خودت … یا … سهم؟»; **recorded t3**: the share row p50 **due 2027-01-20**, the hold resolved. **3 / 3 samples of t1** each in another shape — an uncertain item (the uncertain path asks), a guess item (FCREAD3 asks), no item (FCOMIT asks): the card every time. t2 sample: nothing booked, no card. **3 / 3 samples of t3** (after the t1 / t2 probes): the model completes the hold ⇒ p50, due 2027-01-20. t8 probe in that context: r1 miss, share row miss. Look-alike: pwC2 t7 «۲۲ درصد» guess, no forecast in the message ⇒ unchanged |
| 4 | FC classifier: no rule for «held forecast completed by her number next turn» (tD2 t3, oA1 t3, s20 t3, s31 t4) | **FIXED** — rule `FC-HELD` (`tests/ml2_classify.js`) | Run 4: 75 FC entries, **0 unexplained** (base rules: 4 — exactly these four). Also run 3: 0 (base 5); run 2: 3 (base 8; the 3 left are other shapes, only_old settled rows); run 1 unchanged (7, a different era) |
| + | (found by the look-alike probe) A13B depends on the model's span width (tD2 t16) | **FIXED** — `ML2_A13C` | Sample 1 of tD2 t16 gave a narrow span «۴۳ برای من یعنی نشد» plus an answer to the parked card ⇒ A13 held it, m4 open, the card parked (a run-5 defect in waiting). A13B now reads her sentence holding the span («دربارهٔ هزینه: … سقفم ۴۰ بود» names the cost row). **3 / 3 samples** ⇒ m4 miss, card closed. Look-alike «نشد دیگه.» (names nothing) stays held by A13 |

## Replay table (`ml2b8_tools/table.js` ⇒ `ml2b8_table.json`; labels: run 4 `required_q_turns` / allowed = required ∪ `allowed_q_turns`, run 3 `page_q` / `q_allowed`, run 2 `q_req` / `q`, run 1 `ask`)
- **b7** = the run-4 page's flags on the recorded outputs; **b8** = b7 + `ML2_FCEV2, ML2_FCUPD, ML2_FCREAD3, ML2_A13C`; **b8p** = b8 with the probes
  (probe_b8 sample 1, then probe_b7, probe_b6, probe_b5). Cell = FC page questions; ✗q = on a not-allowed turn; ✗miss = a required one
  missing; r = s31 t13, the FCBIND which-card the run-4 rulings (A6 + ruling_run3) do not count; calibration right / open / WRONG, `a` = a row at
  her own stated new verdict that the label's calib_note accepts (tD2 m1 «نشد», nB1 n1 «شد»), `+x` = rows outside the hand count.

| run | sid | BASE | b7 | b8 | b8p | b7 cal | b8 cal | b8p cal |
|---|---|---|---|---|---|---|---|---|
| 4 | s01 | 1 | 0 | 0 | 0 | 2/0/0 | 2/0/0 | 2/0/0 |
| 4 | pwC2 | 1 | 1 | 1 | 1 | 3/0/0 | 3/0/0 | 3/0/0 |
| 4 | tD2 | 4 | 3 ✗q14 | **2** | **1** | 4/1/0 | 4/1/0+1 | **4/0/0 a1 +1** |
| 4 | oA1 | 2 | 0 | 0 | 0 | 4/0/0 | 4/0/0 | 4/0/0 |
| 4 | dB2 | 0 | 1 | 1 | 1 | 3/0/0 | 3/0/0 | 3/0/0 |
| 4 | s20 | 1 | 1 | 1 | 1 | 3/0/0 | 3/0/0 | 3/0/0 |
| 4 | s31 | 1 | 2 r13 | 2 r13 | 2 r13 | 1/1/0+1 | 1/1/0+1 (a1 p 70) | 1/1/0+1 (a1 p 70) |
| 4 | s28 | 0 | 0 | 0 | 0 | 1/0/0 | 1/0/0 | 1/0/0 |
| 4 | s32 | 1 | 1 ✗miss1 | **2** | **2** | 4/0/0 | 4/0/0 | 4/0/0 |
| 4 | oC1 | 1 | 0 | 0 | 0 | 1/0/0 | 1/0/0 | 1/0/0 |
| 4 | dB3 | 1 | 2 | 2 | 2 | 3/0/0 | 3/0/0 | 3/0/0 |
| 4 | nB1 | 0 | 0 | 0 | 0 | 1/0/0 | 1/0/0 | 0/0/0 a1 |
| **4** | **total** | **13** | 11 (✗q 1, ✗miss 1) | **11 (✗q 0, ✗miss 0)** | **10 (✗q 0, ✗miss 0)** | 30/2/0+1 | 30/2/0+2 | **29/1/0 a2 +2** |
| **3** | **total** | 13 | 9 (✗q 1, ✗miss 1) | 9 (✗q 1, ✗miss 1) | 10 (✗q 1, ✗miss 0) | 31/1/0+1 | 31/1/0+1 | 31/1/0+2 |
| **2** | **total** | 13 | 11 (✗q 1) | 11 (✗q 1) | 9 (✗q 0, ✗miss 0) | 30/2/0+2 | 30/2/0+2 | 32/0/0+2 |
| **1** | **total** | 13 | 9 (✗miss 2, ? 2) | 9 (✗miss 2, ? 2) | 10 (✗q 0, ✗miss 0, ? 1) | 25/7/0 | 25/7/0 | 31/1/0 |

- **0 wrong verdicts** in every column of all four runs.
- Runs 1–3: b8 = b7 on the recorded outputs, and the b8p totals equal b7's own b7p totals (ml2b7_handback): nothing there moves. The run-3
  ✗q is the same s31 t13 FCBIND card (ruled not a defect in run 4, A6).
- Run 4 open: s31 a1 — the t13 which-card (a1 vs the 65 % row) is never answered by her recorded t14, which names only the 65 % row (GAP).
- **Changed turns b7 ⇒ b8 on the recorded outputs** (`ml2b8_changes.json`, `ml2b8_tools/changes.js`, all four runs): run4 tD2 t14 (no second
  card), s31 t8 (update in place) + the s31 claims (no step row), s32 t1 (the card). **0 unexplained**; `test_ml2_b8` «runs» pins the list.
  (tD2 t13 keeps one card on the recorded output — the same card, now on one verdict; s32 t3's due is a field the change list does not compare.)

## Per-sample probe results (`ml2b8_tools/samples.js` ⇒ `ml2b8_samples.json`)
Each sample replayed in its scenario (earlier turns: the sample-1 probes; later: recorded) with the b8 flags, against the check of its turn.

| turn | s1 | s2 | s3 | model shape |
|---|---|---|---|---|
| run4 tD2 t13 (root 1) | PASS | PASS | PASS | retract + fcast_verdict t1#fc1 miss on every sample |
| run4 s31 t8 (root 2) | PASS | PASS | PASS | fcast_update t5#fc1 p70 on every sample |
| run4 s32 t1 (root 3) | PASS | PASS | PASS | uncertain fcast / guess / no item — the card in all three |
| run4 s32 t3 (root 3 knock-on) | PASS | PASS | PASS | retract completing the hold, due 2027-01-20 |
| run4 tD2 t16 (A13C) | PASS | PASS | PASS | narrow span + parked-card answer |
| run4 nB1 t4 (look-alike) | PASS* | PASS* | PASS* | retract + verdict «شد» ⇒ n1 flips to hit (*see flags) |
| one sample each | tD2 t14, s31 t7, s31 t9, s01 t12, pwC2 t15, run-1 tD2 t11, s32 t2, s32 t8 — all PASS | | | |

**26 samples, 26 PASS.**

## Flags (all OFF by default)
- New: `ML2_FCEV2`, `ML2_FCUPD`, `ML2_FCREAD3`, `ML2_A13C`.
- Proposed switch set for run 5: run 4's 28 (`ML2, ML2_SHADOW, ML2_LIVE, ML2_FC` + the 21 b5/b6 rule flags + the 7 b7 flags) plus the four new ones.
- New prompt lines (`X48.GUIDE_B5`) come on with FCEV2 and FCUPD; the context key `open.fcasts_settled` and its id line only with FCEV2.
- Nothing was removed; with the flags off every path is b7's.

## Real tokens (gemini-3.5-flash through the proxy, dummy header `proxy-injects-the-key`; the key was never read, printed or stored)
- 26 samples, **27 calls** (one schema retry, s31 t9), all HTTP 200, every final output validates.
- **Total 187 107** = prompt 105 086 + output 16 954 + thoughts 65 067 (cached 44 746).

## Gates
- `tests/test_ml2_*.js`: node — b8 39, b7, b6, b5, b4, b3, b2, b1, store, verify, ask, score, eval_schema, extract, real_arm: NO ERRORS; page —
  b8_page 8, b7_page, b6_page, fcswitch, coachctx 48 (with `LLA_BASE_FILE` = the 81225f1c build: every flag-off prompt byte-equal to the base), shadow 76 (purity included), replay 88 — all NO ERRORS.
- Red-first: `test_ml2_b8.js` with `LLA_SRC` = the 81225f1c sources: 23 failed / 16 passed (the passes are flag-off checks and the classifier
  section, which reads the test-side classifier); `test_ml2_b8_page.js` on the 81225f1c build: 5 failed / 3 passed (the flag-off checks).
- `tests/ml2_rec.js check`: 34 runs / 663 records / **0 bad**. `ml2b8_tools/validate.js`: the run 1–4 kit records and the 26 probe outputs:
  514 / **0 bad**.
- `build.py` + `--check`: in sync. Docs gate (`pytest -q tests/test_learning_architecture_handbook.py tests/test_supervisor_ownership.py`): 14 passed.
- `tests/tour1_r31_fullreplay.js`, flags off, base 81225f1c (built in this worktree before any change, docs/supervisor/ownership.json
  included; pin `S/b8/basepin`, sha1 59d55cac…) vs the final ml2-b8 build (pin `S/b8/pin`, sha1 1ded9597…). All 112 runs, 8 281 turns, NONREPRO excluded (`ml2b8_tools/fullreplay.sh`,
  reports in `ml2b8_fullreplay/`): 0 changed in 109 runs; 16 changed turns in B_s19 (9), C_s23 (4), D_s31 (3), all order flips of same-time
  records. Re-dumped alone (`ml2b8_tools/det.sh`): base vs base gives 13, ml2-b8 vs ml2-b8 gives 12, the pair base B1 vs ml2-b8 N1 gives
  **0** (`ml2b8_fullreplay/det.md`) ⇒ with the flags off the page is unchanged.
- Not run here (repo gate, the merge's job): `python -m pytest tests/ -q` and `cd frontend && npm run build`.

## Known limits / open (honest)
- **nB1 n1 flips to «hit» under FCEV2** on her «اون داوری رو قبول ندارم؛ شد — یکی از کارتن‌ها شکسته بود» (3 / 3 samples). This is ruling_run4
  item 1 applied evenly («her fix word is her new verdict ⇒ settle it»), and the sealed label's A8 / calib_note accepts it («n1 must end as her
  own later verdict»), but the hand count keeps miss and the coach's numbers (22.49 > 22) refute her claim. The page does not judge her claim;
  the row is reversible on the 🎯 page. **Coordinator's call** whether an objection that argues a counterfactual should be booked or held.
- **FCEV2 needs the model's verdict item.** On the recorded run-4 t13 (no item) the page still asks ONE hit / miss card on the one verdict —
  the page reads no outcome word. All three samples gave the item; a sample without it would show that card again.
- **The FCUPD and FCREAD3-completion page paths are proven on the recorded outputs only**: with the new prompt line the model gave the
  update / the retract on every sample, so the page rule did not have to act on a probe.
- **s31 a1 stays open in the replay** (the t13 which-card is not answered by her recorded t14). In run 5 her answer decides it.
- One sample each for the look-alikes; the coach replies are the recorded ones.
