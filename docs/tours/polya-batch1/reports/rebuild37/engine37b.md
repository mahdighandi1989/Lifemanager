# REBUILD37 · engine37b — follow-up of engine37 (ruling_engine37.md)

## ▶ RESUME
- **Branch / worktree:** `rb37-engine37b` from c19520f8, worktree `S/wt_engine37` (same as engine37), flag `RB37_ENGINE37_OLD`.
- **Scope:** (1) BLOCKING C s23 (C36-10, C32-7): class (ج) recompute from her written derivation only, never a datum as a result, no number when unverifiable;
  (2) a45 prior-rebind (A36-5 residual, R36-D-17/18); (3) if cheap R35-D-30.
- **Done (code):** E9 `verifyItems` (a38 staleCore25 end), E12 `sameProbList` (a38 props29), E14 `pairOf` (a27), E15 `nameStep` + result-into-step only through a strong link (a45). R35-D-30 tried (E16) and reverted: the pair D21 drops the magnitude, not cheap.
- **Suite:** C-s23 checks moved O ⇒ D; look-alikes bp2 / r31 nB3 / pwD1 / xP; A36-5 residual ⇒ D; R36-D-17/18 D + flag.
- **Iterations (all on scratch, base for diffs = engine37 dump `S/rb37e/NEW112` of 5a20d5ed):** 60eec87a run found r35_stale35 A34-5 (filled «۱۶۶۴۰») and r31 regressions (A_s02/C_aC3/B_nB2 «۵٫۷ ⇒ ۶ میلیون», A_tA1 «۱۳ ⇒ ۱۷», tD1, pwB2) ⇒ fixed in later commits: no fill where the engine found no origin; her results written in words keep the engine reading; operands that are this correction's dependants stay verified; a ⟳ step / same-label redo keeps the result link.
- **b817dd26 pass-B (stopped at 59/66):** red r24_correction (B24·D16), r25_correction (D25-19), r26_correction_bank (#59/#68), r25_prior (A25-3), r28_prior (B28·D9) ⇒ fixed in 90ecbbfc: «datum» = the current value of a datum ON RECORD (props29 parts / correction register), not the absence of a marker word; no fill for «a + a»; a syntax slip that had silenced (c) fixed; E15b only for a one-step report; E15a (result-into-step block) WITHDRAWN — R36-D-17/18 back to OPEN.
- **Done (FINAL on 90ecbbfc, started 21:35 UTC):** `S/rb37e/g/run.sh` (suite head + dump NEW112) and pass-B 4 lanes (`S/rb37e/g/pb`). Base suite reused (`S/rb37e/b/suite_base.log`). Next: diff vs `S/rb37e/NEW112`, attribute, qcount, hand-back.

## Results (FINAL code 90ecbbfc, page `S/rb37e/g/head.html`)
### Suite `tests/test_tour1_r37_engine37.js`
- head: **NO ERRORS (40 checks: 18 defect, 15 look-alike, 7 flag)**; kind-O open **3**: R36-D-17, R36-D-18 (E15a withdrawn), R33-D-5 (optional «also»).
- base 6c809fa7 (`S/rb37e/b/suite_base.log`, same base build): 19 of the 21 defect checks of that run red (the two green: A36-4 p16 and C s23 p23 are shapes base never reaches); look-alikes green on base except the C s23 p21/p23 recompute check, which was then re-labelled a defect check (red on base).
- engine37's 4 open (A36-5 residual, C s23 ×3) are FIXED; remaining 3 ≤ 4.
### Per id
| id | result | proof |
|---|---|---|
| C36-10 p17 (C s23) | FIXED | «۳ ⇒ ۳٫۷۵» (30 ÷ 8), never ۳٫۳۳ — E12 (no other-problem input) + E9 (her written «۲۴ ÷ ۸», 24 ⇒ 30) |
| C32-7 p21 | FIXED | no «۱۰ ⇒ ۱۶» (10 = the current value of the datum «۸ ⇒ ۱۰ تیکه» on record); 24 ⇒ 36, 3 ⇒ 3.6 with the current inputs |
| C s23 p23 | FIXED | no «۳ ⇒ ۰» (3 = datum «۲ ⇒ ۳ تیکه» on record); 24 ⇒ 48 |
| C36-10 p25 | FIXED | «۳٫۷۵»: بی پیشنهاد — its operand 30 is the stale step 1 (E9 b), pair from the model's old 10 (E14) |
| A36-5 residual | FIXED | «با ۱۸ همون ۳۷ درصده» binds step 2 by the model's step name (E15b), step 1 stays ⟳ |
| R36-D-17 / R36-D-18 | OPEN | blocking a weak result-into-step link broke r25_prior A25-3 / r28_prior B28·D9 (the designed C8 resume binding) ⇒ withdrawn |
| R35-D-30 | OPEN | not cheap: the pair D21 drops the magnitude («۵ میلیون» ⇒ «۵») before the statement rewrite |
| R33-D-5 (optional) | OPEN | «۴۰ ⇒ ۵۲»: «پس ۴۰ دقیقهٔ مترو» reads like her own «پس …» results (r26 A26-34 needs those kept) |
### Whole-tour r31 replay vs engine37 (`S/rb37e/NEW112`, 5a20d5ed), NONREPRO excluded
`{"runs":112,"turns":8281,"changed":118,"excluded":199}` — 8 runs, **0 unexplained**:
| class | turns | runs |
|---|---|---|
| intended — E9: a number only on a verified written relation | 105 | C_pwC1 28 («۵۴ میلیون ⇒ ۶۰ میلیون» area-scaled, the C29-10 family, now no number); A_s07 3 («۱۶ ⇒ ۱۸» for the measured height, A31-33, gone); D_tD1 74 («۲۲٫۴ ⇒ ۲۴٫۶۴» ⇒ «بی پیشنهاد»: the page-accepted step with an operand of the stale step 1 — conservative, a correct number withdrawn) |
| environment — nondeterministic order (re-dump of the same build differs) | 9 | B_s19 |
| environment — row order with equal timestamps | 1 | D_arD2 |
| environment — page path | 3 | A_tA1, C_tC1, C_tC1t |
### Closed questions
257 ⇒ 257 (`S/rb37e/qcount.js`).
### Gates
- pass-B **66/66 rc=0** on `S/rb37e/g/head.html` (65 of `S/fix36b/tests.txt` + `test_tour1_r36_fix36b.js`; `S/rb37e/g/pb/status.txt`).
- docs gate 14 passed; `build.py --check` in sync.
- Not run: live tour (as briefed), python/frontend merge gate (merger's job).
## ▶ RESUME
engine37b DONE and handed back. Next = coordinator ruling / merge onto merge37.
