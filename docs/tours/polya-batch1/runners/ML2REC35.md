# ML2REC35 — grow the ML2 recorded set from round 34 (worker brief)

Coordinator decision 2026-12-24 (owner: «هرکاری که پیشرفت سریع میکنه بدون افت کیفیت انجام بده»). ML2's recorded set is 14 r33 runs / 198 turns.
That is too small to judge a family switch. This job grows it from the round-34 live tour, prioritising the long scenarios (≥15 turns),
where only 2/46 passed. It changes NO page code: it is a recorder, not a fixer. The cap of 3 concurrent fixers stays.

- Branch `ml2-rec35` from `ml2-int` fa739e22; worktree `/tmp/claude-0/s/967059300564/scratchpad/wt_ml2rec35`. Push only this branch.
- Read first: `apps/learning-architecture/AGENTS.md`, `docs/decisions/2026-12-23-ml2-design.md` §6.1 «As built (S5)», `tests/ml2_rec.js` header,
  `docs/tours/polya-batch1/reports/fix34/ml2s5.md`.
- Fixtures: take `apps/learning-architecture/tests/r34_pack.js` byte-identical from `fix35-take35` commit cf26bbd8 (`git show cf26bbd8:<path>`),
  pack round 34 from `T=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya` (read only) into `tests/fixtures/r34_tour/`. Make `ml2_rec.js`
  accept the r34 fixture dir (env or flag) without changing its r33 behaviour.
- Selection: ≥ 20 round-34 runs, never one already in the r33 set by the same scenario id unless its r34 text differs; every ML2 family touched;
  ≥ half deep; first the long FAILED scenarios (round34{A,B,C,D}_handback.md list verdicts). List the selection and why in the hand-back.
- Authoring: write each turn's extractor output from that turn's X48 prompt only (prompts.txt + system.txt + schema), never from page code or
  the old engine's output; iterate capture ⇒ author next turns ⇒ capture as the context requires. `by: runner-opus`. No owner data, no e-mail.
- Then: `ml2_rec.js fix` + `check` (0 bad), replay diff with `tests/ml2_classify.js` per family: report agree / intended / side-effect /
  harmful / unexplained counts. Unexplained must be explained (classifier rule or a named ML2 gap). Do NOT fix ML2 code: list each harmful gap
  with run/turn/expected/actual for a later builder.
- Gates: `node tests/ml2_rec.js check`, `tests/test_ml2_replay.js`, `test_ml2_eval_schema.js`, build.py + `--check`, docs gate (14 passed).
- Docs (ML2 line numbering): WORKLOG 212, PROGRESS 209, HANDBOOK §12 147, AUDIT_LOG, experiences merge if a lesson. Resume card
  `docs/tours/polya-batch1/reports/fix35/ml2rec35.md` refreshed + pushed after every step (a resuming worker continues from it).
- Commits `type(scope): summary`, no trailers. Never force-push. Disk: check `df` before big dumps; delete only your own dumps.
- Hand-back: selection, turn count, per-family table, harmful gaps, token use, open questions.
