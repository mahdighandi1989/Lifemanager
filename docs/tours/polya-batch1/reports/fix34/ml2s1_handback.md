# ml2-s1 — RESUME card (ML2 step S1: the meaning-blind verifier `a50_verify.js`)

Branch `ml2-s1` (from `ml2-bank` c9ade330), worktree `S/wt_ml2s1`. Local commits only; never pushed by ml2-s1.
Mandate: design `docs/decisions/2026-12-23-ml2-design.md` §3.2, §8.2, §9 row S1. Nothing calls the module; page behaviour unchanged.

## Done
1. Red-first: `tests/test_ml2_verify.js` written first; without the module it exits 1 (MODULE_NOT_FOUND). Log: `S/ml2s1_redfirst.txt`.
2. `src/app/a50_verify.js` (`APP.V50`, also `module.exports` under node), registered in `build.py` after a47. 10 closed-class table literals in one TABLES block; no Arabic-script character outside it.
3. Eval runner `tests/test_ml2_eval_schema.js` imports norm / spanIn / readings / numEq / hasReading / evalExpr / calcCheck / checkSpans / checkIds from the module. Output before = after (diff empty, 938 cases, NO ERRORS). Mutations of a50 turn it red.
4. Bundle = previous bundle + a50 text, byte for byte. `build.py --check` in sync.
5. `tests/test_ml2_verify.js`: 529 checks, NO ERRORS.
6. bind_oracle green 373/373, NO ERRORS (`S/ml2s1_bind.log`); `test_tour1_r33_fcast.js` PASS, exit 0 (`S/ml2s1_fcast.log`); `test_tour1_r33_take.js` NO ERRORS, exit 0 (`S/ml2s1_take.log`).
7. Docs: WORKLOG (201), PROGRESS 198, HANDBOOK §12 row 136 — the asked numbers (203 / 200 / 138) were refused by the gate (no gaps), next free used; AUDIT_LOG line; experiences `## Update 2026-12-23 … «ml2-s1»`. Docs gate 14 passed.

## Next step
Nothing for ml2-s1 after the hand-back. The coordinator renumbers the docs at merge if S0 lands first. S2 (`a49_events.js`) and S3 (shadow mode, the first caller of `APP.V50`) build on this.
