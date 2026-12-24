# ml2rec35 — RESUME card (grow the ML2 recorded set from round 34; recorder only, no page / ML2 code change)

Brief: `docs/tours/polya-batch1/runners/ML2REC35.md`. Branch `ml2-rec35` (from `ml2-int` fa739e22), worktree `S/wt_ml2rec35`
(S = /tmp/claude-0/s/967059300564/scratchpad). Scratch: `S/ml2rec35/` (captures capN/, logs). Pushed after every step.

## Selection (20 round-34 runs, 10 deep; none of the r33 set's scenario ids)
Deep: A_oA1 (job stay/leave, multi-day), A_pwA1 (olympiad 2^n ∤ n!, prior work), A_s03 (olympiad: points in a square / triangle),
B_pwB2 (job move vs mother, multi-day), B_dB2 (IELTS 6⇒7, multi-day exam plan), B_dB3 (promotion exam 9⇒16, multi-day),
C_pwC2 (disease probability + forecasts), C_pwC1 (solar drip irrigation, prior work, correction chains), D_tD1 (parquet: savings or loan),
D_oD1 (smart pill box: idea ⇒ map, tests, new problems, multi-day).
Not deep: A_s02, A_tA1, B_nB3, B_nB1, B_dB1, C_s29, C_oC1, D_s35, D_dp2, D_tD2.
All FAILED in round 34 (round34{A,B,C,D}_handback.md), most ≥ 15 coach turns.

## Steps
1. DONE — fixtures: `tests/r34_pack.js` byte-identical from cf26bbd8 (sha1 5a1ed969); `tests/fixtures/r34_tour/` = the 20 runs
   (LLA_PACK_ONLY). `tests/ml2_rec.js`: run name `r34_tour/<G_sid>` ⇒ fixture r34_tour/<G_sid>.json, records under
   `tests/fixtures/ml2rec/r34_tour_<G_sid>/`; `--fx DIR`; bare names = r33 unchanged (check 198 / 0 bad).
2. DONE — capture 1 (no author: the X48 prompts) ⇒ S/ml2rec35/cap1 (all 20 runs).
3. IN PROGRESS — author.json per run under tests/fixtures/ml2rec/r34_tour_<run>/ (code-blind, from the prompts; ids only as the
   context lists them) ⇒ capture ⇒ re-author ⇒ capture until 0 failed / 0 unexplained drops. Working gap notes: ml2rec35_gaps.md.
   ALL 20 authored (tools used: docs/tours/polya-batch1/reports/fix35/ml2rec35_specs/ — view/spans/jal/mk/tally; the C_pwC1, D_tD1,
   D_tD2, C_pwC2 author files are generated from spec_*.py with mk.py). Every capture clean except recorded gaps (ml2rec35_gaps.md).
4. DONE — final capture S/ml2rec35/final (all 20, 465 turns, 3 drops = recorded gaps G6/G14); `fix` ⇒ tests/fixtures/ml2rec/r34_tour_*/;
   `check` 34 runs / 663 records / 0 bad. Classified (CLASS.json per run, hand-read: ml2rec35_specs/class_list.json): 1200 entries — intended 748,
   side-effect 442 (8 harmful = named gaps G2×3, G7, G10×2, G14, G15), environment 10, unexplained 0; agree 295 (table: ml2rec35_tally.txt).
5. gates: check 663/0 bad; eval_schema NO ERRORS; build + --check in sync; docs gate (handbook + supervisor_ownership) 14 passed;
   test_ml2_replay first run: 87 passed + 1 error (gaps Q2 «whole recorded set» closure now saw the r34 ≈ lines) ⇒ the four whole-set
   closures of its gaps section restricted to the r33 directories (R33DIRS; r33 behaviour unchanged) ⇒ ONLY=gaps NO ERRORS; full re-run 88 checks NO ERRORS. Official replay = capture on B_dB1, D_dp2, C_pwC2 (0 entry differences). DONE docs (WORKLOG 212, PROGRESS 209, HANDBOOK §12 147, AUDIT_LOG); hand-back.

## State: DONE — handed back (ml2rec35_handback.md)

## Next step (none for this worker)
Final capture of all 20 (one dir), `ml2_rec.js fix`, `check`, tally (tally.js over <cap>/_diff), explain unexplained, harmful list; then gates, docs.
(old) Author the not-yet-authored runs (view: S/ml2tools/view.js S/ml2rec35/cap1/r34_tour_<run>); capture each
(`node tests/ml2_rec.js capture --runs r34_tour/<run> --out S/ml2rec35/c_<run>`), fix drops that are authoring errors, record real gaps.
The captures in S/ are scratch: a resuming session re-captures from the committed author.json files (deterministic).
