# date37b — follow-up of date37 (ruling_date37.md, 2026-12-27)

## ▶ RESUME
- **DONE — handed back 2026-12-27.** Branch `rb37-date37b`, final code = 7cba836b (bundle lla.9289f20d89.js, build S/date37b/h5.html); 33624ccd and later = docs only. Nothing in flight.
- Suite: 7/35 defective (D31-27 and A33-7 FIXED; date37: 8/34), look-alikes broken 0/72; flag on ⇒ 31/35.
- Full r31 replay S/date37b/N5: vs S/fix36b/NEW112 390 changed = date37's 387 classified + C_s23 ×4 same-minute event order − A_s05 #83 (environment); vs 52f201a6 (S/date37/FINAL) 10 changed, all environment (order, page URL); 0 unexplained. qcount 257 ⇒ 255 (vs 52f201a6 255 ⇒ 255).
- Pass-B 66/66 rc 0 (S/date37b/pb); docs gate 14 passed; build --check in sync.
- OPEN → round 37 decides: C31-47, R35-D-3, R35-D-6, C31-19, C31-49, C22-5, A33-26 (roots in WORKLOG 212 / hand-back).

## History
- Branch `rb37-date37b` (worktree `S/wt_date37b`), base 9d39e1cc (date37 hand-back; code 52f201a6). Same flag `Q31.RB37_DATE37_OLD`, same suite `tests/test_tour1_r37_date37.js`, same gates. Scratch `S/date37b/`.
- DONE step 1 (commit 1764f264): `coach_state.fcast[].when` in the coach contract (a27 «# گزارشِ وضع» line), verified by `A.D37.whenOk` (substring of her message) in a41 `PR.fcast33`, used by `PR.bookPred` (`predDue` on her day words; else the old reading). Suite: instance D31-27 + look-alikes (when not in her message, no when, day inside the text). Red on the 52f201a6 build, green on the new one.
- DONE cheap OPEN fixes (same commit), each with an existing suite instance + a new look-alike: A33-7 (`«X افتاد ⟨روز⟩»` replaces the older unanswered question of the same act — a41 fell31 branch), R35-D-3 (`D37.corrOld`: in a message the model reported as a day correction, a sentence whose only day is the corrected-away day is not a plan), C31-47 (`D37.movedAsk`: a27 askUser20 no longer says «چیزی برای عوض کردن نبود» when the same message moved an open date question).

- h1 suite: 7/35 defective (D31-27, A33-7 FIXED), but A33-7's own turn changed two recorded look-alike lines and the booked row kept the old text; C31-47 and R35-D-3 not fixed (C31-47: the retract line is written before the date reader moves the question; R35-D-3: no retract record — the model sent plan.same, and the same-path is not reached for that message).
- commit ab1987a7: A33-7 — the linked plan carries her newest words (one record, `textHist` keeps the old); the two A_s02 lines left LOOKALIKES.json (instance turn); C31-47 — `D37.fixNothing` rewrites that line of the turn after the move; the R35-D-3 attempt reverted (no verifiable record ⇒ OPEN).
- FINAL candidate build S/date37b/h3.html. RUNNING: suite s3a/s3b, full replay S/date37b/N3 (bases S/fix36b/NEW112 and S/date37/FINAL = 52f201a6), pass-B 66 in 3 lanes (S/date37b/pb, tests of wt_date37b).
- C31-47 attempts (deferred rewrite in datePend, then in an afterTurnHook) did not change the recorded turn: the «چیزی برای عوض کردن نبود» note is composed by the a27 retract path (askUser20) independently of the date reader ⇒ reverted (7cba836b), OPEN with that root.
- FINAL build = S/date37b/h5.html (commit 7cba836b): code diff vs 52f201a6 = D31-27 (`fcast[].when`) + A33-7 only. RUNNING on it: suite s5a/s5b, flag-on suite next, full replay S/date37b/N5, pass-B 66 (S/date37b/pb).

