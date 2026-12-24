# ml2rec_x5 — QUARANTINED recorded set (contract ml2.x5)

The 663 `ml2rec.v1` records of `tests/fixtures/ml2rec/` (14 round-33 runs, 198 turns; 20 round-34 runs, 465 turns) as they stood on
`ml2-b1` f5c10d32, before the ml2.x6 re-recording of builder ml2-b2 (coordinator ruling Q5: «re-record the recorded set BEFORE any STORY
switch (keep the old records quarantined)»). Same layout: `<run>/<sid>/ml2rec/tNNN.json`; the authored outputs (`author.json`), the
classified logs and the expected replay diffs stay in `tests/fixtures/ml2rec/` (the authored outputs are unchanged by the re-recording).

Kept, never read by a gate: an x5 output fails the x6 validator, so `ml2_rec.js check` and the replay tests read only `tests/fixtures/ml2rec/`.
Use: the old-vs-new comparison of the r34 real-model arm (ml2-b1's `gemini-3.5-flash.r34` run was scored against these references) and any
audit of what the x5 page booked. Listed in `docs/overhaul/REMOVAL_CANDIDATES.md`; deletion needs the owner's approval.
