# ruled35 — quarantined overlay of the reviewer's label rulings

`overlay.json` holds the 31 RELABEL rows (28 that fall in the scored sets) and the 1 BOTH-ACCEPTABLE row of `docs/tours/polya-batch1/reports/fix35/ml2_disputed_rulings.md` as patches over the CURRENT labels. Only the ml2-b3 comparison tool (`docs/tours/polya-batch1/reports/fix35/ml2b3_tools/compare.js`) reads it, to report scores on both label sets side by side. No test or gate reads it, and the current labels stay as they are until the coordinator decides to adopt the ruled set.
