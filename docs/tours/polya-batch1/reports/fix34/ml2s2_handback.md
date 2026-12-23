# ml2-s2 — RESUME card (ML2 step S2: the event log and store `a49_events.js`)

Branch `ml2-s2` (from `ml2-s1` 01a1e01c), worktree `S/wt_ml2s2`. Local commits only; never pushed by ml2-s2.
Mandate: design `docs/decisions/2026-12-23-ml2-design.md` §3.3, §8.1, §9 row S2; STATE 2026-12-23 ruling Q3 (commensurable units before the ST switch). Nothing calls the module; page behaviour unchanged.

## Done
1. Red-first: `tests/test_ml2_store.js` written first; without the module it exits 1 (MODULE_NOT_FOUND). Log: `S/ml2s2/redfirst.txt`.
2. `src/app/a49_events.js` (`APP.EV49`, also `module.exports` under node), registered in `build.py` between a47 and a50. No Arabic-script character, no digit pattern, no DOM/storage/clock (tested).
3. V50 extension (the design puts the unit table in the verifier): the same `UNITS` literal now carries exact ratios (`*f`, groups `~g`); new `unitInfo`, `unitsIn`, `unitRatio`; copula suffix «ـه» read on a unit. Still 10 table literals. `test_ml2_verify.js` 529 ⇒ 538, NO ERRORS. Eval runner output identical before/after (diff empty, 938 cases).
4. `tests/test_ml2_store.js`: 5,170 checks, NO ERRORS (seed 20261223; seeds 1, 2, 3, 77, 9001 and N=3000 also green). Six deliberate mutations each turn it red.
5. Bundle = previous bundle with a50 ⇒ a49 + a50(new), byte for byte (prefix and suffix identical); `llaBundle.js` differs only in the bundle hash. `build.py --check` in sync.
6. bind_oracle 373/373 NO ERRORS, exit 0 (`S/ml2s2/bind.log`, `bind2.log`).
7. Docs: WORKLOG (202), PROGRESS 199, HANDBOOK §12 row 137; AUDIT_LOG line; experiences `## Update 2026-12-23 … «ml2-s2»`. Docs gate 14 passed.

8. On the final head (bundle `lla.dc6bb2c884.js`): bind_oracle 373/373 NO ERRORS exit 0 (`S/ml2s2/bind3.log`); `test_tour1_r33_fcast.js` PASS exit 0 (closed questions 40, `fcast2.log`); `test_tour1_r33_take.js` NO ERRORS exit 0 (`take2.log`). Earlier head gave the same (`bind.log`, `fcast.log`, `take.log`). In-page smoke: `APP.EV49`/`APP.V50` present, fold + take-back work in the browser, 0 page errors.

## State: DONE — handed back
Nothing for ml2-s2 after the hand-back. The coordinator renumbers docs at merge if S0 lands first. S3 (shadow mode) is the first caller of `APP.EV49` and `APP.V50`.
