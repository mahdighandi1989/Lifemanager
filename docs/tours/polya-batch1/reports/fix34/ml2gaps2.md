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
- Running: replays `S/ml2gaps2/rp0` (base build) and `rp1` (this build).

## State: IN PROGRESS
