# ml2-s6 — RESUME card (ML2 step S6: per-field scorer, real-model arm script, contract x4)

Branch `ml2-s6` (from `ml2-s4` 660ff074), worktree `S/wt_ml2s6`. Local commits only; never pushed by ml2-s6.
Mandate: design `docs/decisions/2026-12-23-ml2-design.md` §3.1, §4.1, §6 (real-model arm), §7.4, §9 row S6; STATE 2026-12-23 «ml2-s4 DONE»
rulings (1) coach must see the ✗ (report only), (2) `results[].calc_id`, (4) `deadline_done.outcome`. No shadow / diff-log code (ml2-s3).
Page behaviour must not change (`APP.Q31.ML2` default off; nothing calls X48 / EV49 / Q51).

## Plan
1. Contract ml2.x3 ⇒ ml2.x4: `results[].calc_id` (EV49 `feeds` by id; number compare only for the old shape, marked for removal),
   `deadline_done[].outcome {span}` (dd12 labelled); V50 id check; flattened schema + equivalence test + version strings.
2. `tests/ml2_score.js` (per field P / R / exact, verifier drop rate, irreversible errors caught vs let through) + `tests/test_ml2_score.js` self-test.
3. `tests/ml2_real_arm.js` (Gemini, key only from env or proxy injection; NO KEY ⇒ clean exit; schema-acceptance probe; rate limit;
   resumable; `--n` stratified) + 16-scenario live-arm plan (design §6).
4. Coach-context ✗ finding (file:line; report only).
5. Gates + docs.

## Where we are
1. DONE b8506598 — contract ml2.x4 (schema, V50 calc_id check, EV49 feeds by id + `FEEDS_NUMBER_FALLBACK` for the old shape, Result.calc_id,
   DeadlineDone.outcome ⇒ row.outcome); dd12 + 6 results labelled; eval asks unchanged 27/27 same list (`S/ml2s6/asks_after_x4.txt`);
   design §4.1 x4 entry; REMOVAL_CANDIDATES row. bind_oracle on lla.d5c11aae0c.js 373/373 (`S/ml2s6/bind.log`).
2. DONE d0e229cb — `tests/ml2_score.js` + `tests/test_ml2_score.js` (108 checks NO ERRORS); the eval runner exports expand/loadAll.
3. DONE 328b40a0 — `tests/ml2_real_arm.js` + `tests/test_ml2_real_arm.js` (40 checks, injected fetch). Run here once with no key:
   «NO KEY — real-model arm not run (HTTP 400: API key not valid…)», exit 0 — Gemini checks the key before the schema, so schema
   acceptance (STATE Q1) is still unmeasured.
- [ ] live-arm plan (design §6) · [ ] 4 coach ✗ · [ ] 5 gates + docs

## Next step
Live-arm plan section in the design, then the coach-context ✗ finding.
