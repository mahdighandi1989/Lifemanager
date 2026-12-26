# Ruling on ML2FC run 4 (coordinator, 2026-12-26)

Run 4 (ml2fc-run4 81225f1c, page ml2-b7 3cfcfd66, labels ml2fc-label4 a73b726c): 9/12 PASS, deep 5/7, q 11 vs BASE 13, required 8/9, 0 forbidden,
calibration 30/2/0. Trend 3→4→7→9, deep 0→0→2→5. Loop guard (ruling_run3: beat 7 / 2) NOT triggered.

- FC switch stays OFF: three scenarios fail (tD2, s31, s32), and a batch needs zero defects.
- All three defects come from model outputs that differ from run 3 on the same text ⇒ the page must check them, not trust them.
  ML2B8 must harden each one and prove it on ≥3 real-model samples per root-cause turn, so a fix does not depend on one lucky sample.
- Root causes for ML2B8:
  1. A whole-message correction reopens every verdict of that message (tD2 t13). Reopen only the verdict she names. Her fix word («نشد») is her new verdict ⇒ settle it, no re-ask. No second card (t14).
  2. A bare percent that updates an existing row is booked as a NEW row whose claim is her math step (s31 t8). A new forecast whose claim is a math step/result extracted in the same turn, or that restates an open row, must be an update of that row (or one which-card), never a new row.
  3. A share-like percent filed by the model as a guess skips the two-readings check (s32 t1). The «percent that no item reads as confidence» check must also cover a percent inside a guess item when the clause allows two readings. Knock-on: the t3 row keeps «آخرِ ماه» as due.
- Minor (not counted): the FC classifier has no rule for «held forecast completed by her number next turn»; ML2B8 adds it so these are no longer explained by hand.
- New loop guard: run 5 must beat 9 total / 5 deep PASS, or the FC line stops and the owner is told.
