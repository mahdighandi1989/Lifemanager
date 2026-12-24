# ruled35 — quarantined overlay of the reviewer's label rulings

`overlay.json` holds the 31 RELABEL rows (28 that fall in the scored sets) and the 1 BOTH-ACCEPTABLE row of `docs/tours/polya-batch1/reports/fix35/ml2_disputed_rulings.md` as patches over the CURRENT labels. Only the ml2-b3 comparison tool (`docs/tours/polya-batch1/reports/fix35/ml2b3_tools/compare.js`) reads it, to report scores on both label sets side by side. No test or gate reads it, and the current labels stay as they are until the coordinator decides to adopt the ruled set.

## ml2-b4 (brief ML2B4): the ruled labels are primary
- The 18 eval rows of `overlay.json` are applied in `tests/ml2_eval/cases` (they stay in `overlay.json` under `eval_applied`, as the record).
  The labels as they were before are the quarantined `pre35.json` (ops `set` = the old value, `unset` = a field the ruling added); it is
  shown beside the primary scores for this one cycle, then it is a removal candidate.
- The r34 rows stay an overlay: the r34 reference is the runner-authored output in `tests/fixtures/ml2rec`, which also drives the page
  replay (`test_ml2_replay.js`), so it is not rewritten. The b4 scoring tools (`docs/tours/polya-batch1/reports/fix35/ml2b4_tools/`)
  apply these rows as the PRIMARY r34 reference and show the raw reference («pre35») beside.
