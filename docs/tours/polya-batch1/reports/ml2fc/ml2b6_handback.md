# ML2B6 hand-back — the root causes of the ML2FC run 2 (builder ml2-b6, 2026-12-25)

Brief `runners/ML2B6.md` (claude/life-program-flow-diagram-q37jvr daf9c757). Branch `ml2-b6` from `ml2fc-run2` 9d303629. Every rule is behind
its own flag, OFF by default, red-first from the recorded run-2 turn (`kit/ml2fc/run2/<sid>/ml2rec`) and two-sided with look-alikes. The page
only verifies and asks: the checks read punctuation, numerals, «…» quotes, the unit table's percent / unit words and her own words — no word
list. The live tour was NOT run. Sealed labels copied unchanged from `origin/ml2fc-label2` 96682915 into `kit/ml2fc/run2/labels/`.

## Per item
| # | root cause (run2.md) | status | evidence (red ⇒ green) |
|---|---|---|---|
| 1 | FCASK «the coach already asks» = any «؟» | **FIXED** — `ML2_FCASK2` | `V50.asksSame`: a question sentence of the coach's reply that holds one of her item's numbers, or a «…» quote of her words (or of the named forecast's words) inside that question. pwC2 t12 («چرا ۳ رخداد؟») and tD2 t10 (the loan) now ask ONE hit / miss card; oA1 t2 («۶۰ درصد» quoted), dB3 t6 («انگار»), pwC2 t4 (74.6 in the question), pwC2 t14 («رد»), tD2 t9 («نشد») still ask nothing. `test_ml2_b6` fcask2 12 checks |
| 2 | held ambiguous percent ⇒ only ⏳ | **FIXED** — `ML2_FCREAD2` | FCOMIT's hold asks ONE two-readings question (Q51 `fcast_p`) unless the coach asks the same: s20 t2, s32 t1 in both runs, nowhere else in the 243 turns. a41 line «❓ 🎯 «…» — این درصد را دو جور می‌شود خواند: اطمینانِ خودت … یا اندازه‌ای که پیش‌بینی‌اش می‌کنی (سهم)؟»; the ⏳ notice of the same words is not repeated (page test read2). Her answer again to the closed card binds nothing and asks nothing (probe run-1 s32 t3 had made a «recheck») |
| 3 | held completion: claim / p | **FIXED** — `ML2_FCHELD` | (a) held with her sentence when it says more than the span: s31 t3 «تقریباً مطمئنم» ⇒ «تقریباً مطمئنم تا عصرِ شنبه اثباتِ کامل رو می‌نویسم», t4 row p65 due 2027-01-02 (a past reading of «شنبه» is not a due) — now the same shape as tD2 t3, which ruling_run2 accepted; (b) p only from the model's `fix_value`: s32 t2 «منظورم سهمه … نمی‌دونم» (fix_value "") completes nothing, the hold stays, no card (the coach asks) — probe t3 completes it with p 50, claim keeps the share «۳۰ درصد»; (c) the held percent that IS her p leaves the claim: oA1 j3 «تا آخرِ ماه ظرفیتِ استخدامشون پر میشه», s20 z3 likewise (`V50.dropPercent`). tD2 t3 unchanged |
| 4 | her tolerance refused (a49 approx rule) | **FIXED** — `ML2_FCTOL2` | `EV49.tolReading`: t from her verdict words, o = the number nearest F in those words or her message right before, the model's verdict must equal |o−F| ≤ t (or t % of F), t < |F|, t < |o|. pwC2 t5 «تا ۲ واحدِ درصد فرق» (|74.6−75| ≤ 2) and t16 «تا ۱۰ درصد فرق» (43 ≤ 50) booked hit, no «نتوانستم داوری کنم». Look-alikes refused as before: «۵۳ تا شد» (no tolerance), a number from her earlier message as t, an absolute 10 against 43 with a «hit» |
| 5 | coach `fcast_verdict` a second decider | **FIXED** — under `ML2_FC`; `OLD_FC_COACH` | a41 `AS.DO.fcast_verdict` returns a quiet note to the model and changes no record under the switch; the two 🎯 prompt lines become context only («کنش (fcast_verdict) … نده»). `OLD_FC_COACH` brings it back; its verdict is marked `ml2.coach`, so a52 `applyFC` no longer takes it for her hand verdict — the store's later verdict still settles it, FCEV can reopen it. `test_ml2_b6_page` coach (7 checks; red on the base build: the coach's «نشد» stood and blocked the store's «شد»). REMOVAL_CANDIDATES row added |
| 6 | `unresolved` due ⇒ «Invalid Date» | **FIXED** — `ML2_FCDUE2` | a52 `applyFC` writes only a calendar day; tD2 t5 m5 row due "" ⇒ news «… · بی موعد …», no «Invalid Date» (`test_ml2_b6` fcdue2, page test due2) |
| 7 | one sentence, one confidence, «هر دو» split | **FIXED** — `ML2_FCONE` (+ prompt line) | items with the same `p_span` (written once) inside one sentence whose words name their count ⇒ ONE forecast with her sentence (s01 t4); run-1 s01, dB2 t2, a no-count look-alike unchanged. A listed part reported is a part for A11 (`V50.partNamed`): s01 t7 «پیش‌تأییدِ وام اومد» held, no settle, no card (the coach asks). Probe with the prompt line: the model itself gives ONE item; t7 gives nothing; t11 gives f2 miss «ودیعه هنوز نیومده» |
| 8 | model omitted the near-number verdict | **FIXED** — `ML2_FCMISS` (+ prompt line) | page: an open forecast (no due or due reached, a number of its own) whose words meet a clause of hers with a numeral that no FC item reads ⇒ held + ONE hit / miss card unless the coach asks the same; a unit word («درصد») names no forecast; fires only on dB2 t8 (both runs) and run-1 oA1 t8 (quiet: the coach asks). Probe with the prompt line: the model gives `uncertain` «رایتینگ ۶»; an uncertain verdict now holds only the verdicts it overlaps, so the listening hit of the same message is booked |

## Replay table (`ml2b6_tools/table.js` ⇒ `ml2b6_table.json`; labels: run 2 sealed `q` / `q_req`, run 1 `ask`)
b5 = the run-2 page's flag set, recorded outputs · b6 = + the b6 flags, recorded outputs · b6p = b6 with the real-model probe of the
model-dependent turns (`kit/ml2fc/probe_b6`; run 1 also uses the b5 probe on the turns b6 did not re-probe). Cell = FC page questions
(✗q = on a not-allowed turn, ✗miss = a required one missing, ? = run-1 turn with no label). Calibration = store vs hand: right / open / WRONG (+ rows
outside the hand count: tD2 t3 and s31 t4, the shape ruling_run2 accepted).

| run | sid | BASE | b5 | b6 | b6p | b5 cal | b6 cal | b6p cal |
|---|---|---|---|---|---|---|---|---|
| 2 | s01 | 1 | 0 | 1 | 0 | 1/0/**1** | 1/1/0 | 2/0/0 |
| 2 | pwC2 | 1 | 2 ✗q5,16 ✗miss12 | 1 | 1 | 1/2/0 | 3/0/0 | 3/0/0 |
| 2 | tD2 | 4 | 0 ✗miss10 | 1 | 1 | 5/0/0+1 | 5/0/0+1 | 5/0/0+1 |
| 2 | oA1 | 2 | 0 | 0 | 0 | 4/0/0 | 4/0/0 | 4/0/0 |
| 2 | dB2 | 0 | 0 ✗miss8 | 1 | 1 (t8 q_req) | 3/0/0 | 3/0/0 | 3/0/0 |
| 2 | s20 | 1 | 0 ✗miss2 | 1 | 1 | 3/0/0 | 3/0/0 | 3/0/0 |
| 2 | s31 | 1 | 1 | 1 | 1 | 2/0/0+1 | 2/0/0+1 | 2/0/0+1 |
| 2 | s28 | 0 | 0 | 0 | 0 | 1/0/0 | 1/0/0 | 1/0/0 |
| 2 | s32 | 1 | 1 ✗miss1 | 3 ✗q8 | 2 (t1, t6 q_req) | 4/0/0 | 3/1/0 | 4/0/0 |
| 2 | oC1 | 1 | 0 | 0 | 0 | 1/0/0 | 1/0/0 | 1/0/0 |
| 2 | dB3 | 1 | 2 | 2 | 2 (t5, t8 q_req) | 3/0/0 | 3/0/0 | 3/0/0 |
| 2 | nB1 | 0 | 0 | 0 | 0 | 1/0/0 | 1/0/0 | 1/0/0 |
| **2** | **total** | **13** | 6 (✗q 2, ✗miss 5) | 11 (✗q 1) | **9 (✗q 0, ✗miss 0)** | 29/2/**1** | 30/2/0 | **32/0/0** |
| **1** | **total** | **13** | 6 (✗miss 5, ? 2) | 9 (✗miss 2, ? 2) | **10 (✗q 0, ✗miss 0, ? 1)** | 25/7/0 | 25/7/0 | **31/1/0** |

- b6 (recorded only) still shows what the old outputs cannot carry: s32 t8 (a recorded verdict on the share row the old output booked at t2,
  which b6 rightly no longer books) and s01 t7 (remapped verdict of the split row) — both replaced in b6p by the real model.
- Per-scenario rises over BASE in b6p are only on `q_req` turns (run 2: dB2 t8, s32 t1 + t6, dB3 t5 + t8; run 1: dB2 t8, s32 t1 + t6, dB3
  t5 + t8, all `ask: 1`) — the ruling_b5 addendum's condition. Run-1 «?»: s01 t11 (the FCSURE card on «پس درست درومد دیگه؟», no run-1 label;
  run 2's label of the same turn allows it).
- The one open in run 1 b6p: s01 f2 (the b5 probe holds her question as uncertain; the card asks; the replay has no answer turn).
- **Changed turns b5 ⇒ b6 on the recorded outputs: 20** (`ml2b6_changes.json`, `ml2b6_tools/changes.js`), each one of the fixes above:
  run 1 oA1 t8 (FCMISS quiet), dB2 t8 (FCMISS), s20 t2 / s32 t1 (FCREAD2); run 2 s01 t4 (FCONE), t7 (consequence), t11 (FCASK2 card,
  allowed), pwC2 t5 / t16 (FCTOL2 / FCTOL), t12 (FCASK2), tD2 t10 (FCASK2), oA1 t3 / s20 t3 (FCHELD claim), dB2 t8 (FCMISS), s20 t2 /
  s32 t1 (FCREAD2), s31 t4 (FCHELD sentence), s32 t2 (FCHELD no p), s32 t3 / t8 (consequence of t2). **0 unexplained.**

## Flags (all OFF by default)
New: `ML2_FCASK2`, `ML2_FCREAD2`, `ML2_FCHELD`, `ML2_FCTOL2`, `ML2_FCONE`, `ML2_FCMISS`, `ML2_FCDUE2`, and `OLD_FC_COACH` (true only to bring
the coach's old action back beside the switch). The switch set for run 3 = b5's (`ML2, ML2_SHADOW, ML2_LIVE, ML2_FC, ML2_A11, ML2_A13,
ML2_FCKEEP, ML2_FCDUE, ML2_FCSURE, ML2_FCCAL, ML2_FCASK, ML2_FCTOL, ML2_FCOMIT, ML2_FCEV`) + the seven new flags. Prompt lines come on with
FCHELD / FCONE / FCMISS (`X48.GUIDE_B5`).

## Real tokens (gemini-3.5-flash through the proxy, dummy header `proxy-injects-the-key`; key never read, printed or stored)
20 probe calls, all HTTP 200, every output validates: **124 617** total = prompt 68 337 + output 11 846 + thoughts 44 434 (cached 11 839).
One earlier call went out without the proxy (Node fetch ignores HTTPS_PROXY unless `NODE_USE_ENV_PROXY=1`) and got HTTP 400 «API key not
valid» — no tokens; rerun through the proxy. Note: dB2 t9 and s32 t3 / t8 were probed before the last two a49 refinements (closed-answer
skip, uncertain-verdict overlap); their contexts differ only in one open row, the outputs were re-scored with the final code.

## Gates
- `tests/test_ml2_*.js`: every one NO ERRORS — node: b6 55, b5 53, b4 68, b3 61, b2 48, b1 32, store 6692, verify 630, ask 126, score 125,
  eval_schema, extract 53, real_arm 45; page: b6_page 13, fcswitch 19, coachctx 41 (flag-off prompts unchanged), shadow 76 (its purity
  section first caught a Persian word in a new a52 comment — replaced, comment only, purity re-run 3/3), replay NO ERRORS.
- Red-first: `test_ml2_b6.js` with `LLA_SRC` = the 9d303629 sources: 23 failed / 21 passed (every section red; the passes are its flag-off
  checks); `test_ml2_b6_page.js` on the 9d303629 build: 9 failed / 4 passed (the 4 are the flag-off checks).
- `tests/ml2_rec.js check`: 34 runs / 663 records / **0 bad**; `ml2b6_tools/validate.js`: the 121 + 122 kit records and the 20 probe outputs
  validate with X48.validate — 263 / **0 bad**.
- `build.py` + `--check`: in sync. Docs gate 14 (`pytest -q tests/test_learning_architecture_handbook.py tests/test_supervisor_ownership.py`): 14 passed.
- **`tests/tour1_r31_fullreplay.js`, flags off, base 9d303629 (built in its own worktree, docs/supervisor/ownership.json included) vs ml2-b6**
  (all 112 runs, 8 281 turns, NONREPRO excluded; `ml2b6_tools/fullreplay.sh`, reports `ml2b6_fullreplay/`): 0 changed in 109 runs; 16
  changed turns in B_s19 (9), C_pC2 (2), D_tD2 (5) — all order flips of same-time records. Re-dumped alone: base vs base gives the same 16,
  base vs ml2-b6 gives **0** (`ml2b6_fullreplay/det.md`). ⇒ with the flags off the page is unchanged.
- Not run here (repo gate, the merge's job): `python -m pytest tests/ -q` and `cd frontend && npm run build`.

## Known limits / open (honest)
- Her closed answer to the two-readings card is recorded but applies nothing in the store (design: a bound answer applies no effect); the
  completion comes from the model's retract on the held id (it did so in every probe).
- `V50.asksSame` reads the coach's QUESTION sentence for her numbers and the question's stretch for quotes; a coach who asks the same thing in
  other words without her number or a quote is not recognised (the page then asks once — a possible extra question, never a lost one).
- FCMISS needs a forecast with a number of its own and a numeral in her clause; an omitted verdict without numbers is still the model's.
- x7 `fcasts_settled` (her objection to a settled verdict) is still the known gap; under the switch the coach now points her to «تغییرِ داوری».
- One probe sample per turn; the coach replies are the recorded ones (written for the old engine). Run 3 with fresh blind labels is the test.
