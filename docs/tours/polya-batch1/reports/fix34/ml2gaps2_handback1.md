# ml2-gaps2 — RESUME card (rulings Q1 + Q2 of STATE «ml2-gaps DONE»)

Branch `ml2-gaps2` (from `ml2-int` cae6c27c), worktree `S/wt_ml2gaps2`. Local commits only; never pushed by ml2-gaps2. Evidence: `S/ml2gaps2/`.

## Plan
1. Q1 — Calc events keep `derive.vals` (each input's value when she wrote the line); the fold judges on them; a value now ≠ the value then ⇒ stale
   (never ✗); P1 refined in design §3.3; property tests P9 / P1 / P10 (store `gaps2`).
2. Q2 — digit step = number-word step (`wstep`), mixed numbers' thousand reading × carried thousand, copula / adjective suffix on a scale word
   (the unit table's suffix section). R1 half-unit unchanged.
3. Measure old vs new a49/a50 over the recorded set + eval set (`S/ml2gaps2/verdicts.js`, `cmp.py`): every verdict / drop / ask change listed.
4. `ml2_rec.js refresh` (events + skipped), replay of the 14 runs (base `rp0` / new `rp1`), reclassify, before ⇒ after table.
5. Gates; docs (WORKLOG / PROGRESS / HANDBOOK §12, design §3.2 / §3.3 / §4.1, AUDIT_LOG, experiences `## Update`).

## Where we are
- DONE fa51dfaa — code + red-first tests (red logs `S/ml2gaps2/red_*.log`); fa30850f — recorded set refreshed (198 records, `evv` a49 stamp).
- Measured (S/ml2gaps2/v_base.json ⇒ v_new.json): exactly two lines change — A_s04 «۱۱ / ۵ = ۲٫۲ میلیارد» ✗ ⇒ ✓ + stale (t16–t27),
  A_s06 «نصفش هم میشه ۱ میلیون و ۳۰۰» ✗ ⇒ ≈ (t2–t7); no drop / ask change; eval set: no change.
- DONE — replays: base `S/ml2gaps2/rp0` (= the ml2-gaps table exactly: 467 entries, harmful 3) ⇒ `rp1` reclassified `rp1/ml2diff_c`
  (465 entries; intended 249, side-effect 214, environment 2, unexplained 0; harmful 2). ST only_ml2 30 ⇒ 28, paired 16 ⇒ 14; others unchanged.
- DONE — every take-back probed (`S/ml2gaps2/tb.js`: each applied correction of each eval case / recorded session taken back, old vs new):
  12 of 104 change, all ✗ ⇒ ✓+stale or +stale (`tb_changes.txt`); eval set: 0.
- DONE d42d6485 — docs (WL210 / PR207 / §12 145, design §3.2 / §3.3 / §4.1, AUDIT_LOG, experiences); docs gate 14; build --check in sync;
  bind_oracle 373/373; ml2 node tests NO ERRORS. `S/ml2gaps2/gates.sh` (replay, shadow, coachctx with LLA_BASE_FILE, fcast, take).
- DONE — gates: test_ml2_replay 88 NO ERRORS; test_ml2_shadow 76 NO ERRORS; test_ml2_coachctx 48 NO ERRORS (flag off: 103 prompts = base
  build, differences only in record ids / clock tokens); bind_oracle 373/373; test_tour1_r33_fcast PASS (40 closed questions, flags off);
  test_tour1_r33_take NO ERRORS; ml2 node tests verify 614 / store 6,684 / ask / eval_schema / extract / score / real_arm NO ERRORS;
  `ml2_rec.js check` 198 records, 0 bad; docs gate 14; build --check in sync; bundle diff vs base = a49 / a50 lines only.

## State: DONE — handed back
