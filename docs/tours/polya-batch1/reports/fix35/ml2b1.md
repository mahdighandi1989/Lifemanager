# ml2b1 — RESUME card (first ML2 builder after the real-model arm)

Brief: `docs/tours/polya-batch1/runners/ML2B1.md` (on main's tour branch). Branch `ml2-b1` (from `ml2-gem` cc9a35da), worktree
`S/wt_ml2b1` (S = /tmp/claude-0/s/967059300564/scratchpad). Scratch: `S/b1/` (diagnostics, logs). Pushed after every step.
Everything behind APP.Q31 flags, OFF by default. Key: injected by the proxy for generativelanguage.googleapis.com; scripts send the dummy.

## Plan (order chosen so the long model run overlaps the code work)
- 6 prompt guidance (a48) + real-arm `--par` / `--rec` ⇒ launch the 986-case run in the background (out: recorded/gemini-3.5-flash.b1/)
- 1 G15 scale on a fix · 2 G10/G11 unit on a fix / replaces · 3 G14 «۲ و ۴ دهم» · 4 scorer span equivalence · 5 goal_update words
- 7 contract `prob` + provenance (design + red-first, flag-off) · 8 the 465 recorded r34 turns, scoring, harmful items read one by one
- gates, docs (WORKLOG 214, PROGRESS 211, HANDBOOK §12 149, AUDIT_LOG), hand-back

## Steps
1. DONE — read brief + design §3/§4/§6/§8, rec35 hand-back gaps, WORKLOG 213, _score.json.
2. DONE ba7af863 — item 6: a48 `X.GUIDE` (8 boundary lines, generic English examples; test: none is/contains an eval message);
   real arm `--par N` (reserved start slots) + `--rec <dir> --rec-runs <re>` (recorded turns as cases, reference = authored output).
3. DONE 447524fd — full real arm, gemini-3.5-flash, new prompt: 986/986 valid ⇒ `tests/ml2_eval/recorded/gemini-3.5-flash.b1/`;
   465/465 r34 turns ⇒ `….r34/` (case id now <run>-<session>-tNNN: 15 ambiguous ids found, their files removed and re-run).
4. DONE 861e0ceb — items 1 (G15 scaleFix), 2 (G10 compound unit «U بر U» inside the UNITS literal, replaces carries fix_unit;
   G11 retract owns the fix), 3 (G14 mixed number «A و B <ordinal>»), 5 (V50.goalWordsOk), 7 (state.prov + EV49.ofProblem,
   event prob_from), 4 (scorer spanEq, --strict-spans). Red-first: tests/test_ml2_b1.js 23/32 red on ml2-gem sources, 32/32 after;
   test_ml2_score spans 7 red → 17/17. Whole-set old vs new a49/a50 (986 labels + 663 recorded turns): exactly 6 differences,
   all the named gaps (A_s02 t8, D_dp2 t11 ×2, D_tD1 t24 ×2, D_tD1 t26). Old 120: harmful 13 (gem) → 11 (strict) → 9 (equiv).

5. DONE — scores side by side (design §6.1 table; `_score_compare.json` in both dirs): 986 P 80.4 R 90.4, item-exact 49.3 (S6) / 64.0
   (equiv), harmful 149 → 121; r34 harmful 91 → 78. Every harmful item read: `ml2b1_harmful.json` (eval 81/22/18, r34 44/19/15 =
   span-boundary / disputed / real). Tools: `reports/fix35/ml2b1_tools/` (cmp, harm, hclass, mkclass, wholeset; scratch paths inside).
6. DONE 79b38621 — docs: WORKLOG 214, PROGRESS 211, HANDBOOK §12 149, design §4.1 (b1 changelog + ml2.x6 proposal) + §6.1 (full run),
   AUDIT_LOG, experiences/model-reports-state-page-validates.md Update 2026-12-24. build --check in sync; docs gate 14 passed.
7. DONE — gates: test_ml2_b1 32, store, verify, ask, score 125, eval_schema, extract 50, real_arm 45, shadow 76, coachctx 41,
   replay 88 — all NO ERRORS (replay first showed 4 «stale recording» errors: a49 changed ⇒ `ml2_rec.js refresh` (524 records),
   D_tD1 t24 drops taken from its re-capture S/b1/cap, session ids kept); `ml2_rec.js check` 663/0; build --check in sync; docs gate 14.

## State: DONE — handed back
