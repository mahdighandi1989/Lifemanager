# date37 — round-37 rebuilder: date / plan / recurring / deadline reader (brief: runners/REBUILD37.md)

## ▶ RESUME
- **DONE — handed back 2026-12-27.** Branch `rb37-date37`, final code = commit 52f201a6 (bundle lla.2ebc93e111.js, build S/date37/head5.html); later commits docs only. Nothing in flight.
- Suite `tests/test_tour1_r37_date37.js`: base 30/34 defective → final 8/34 (≤ ⅓ = 10), look-alikes broken 0/68; flag `LLA_Q31=RB37_DATE37_OLD` ⇒ 30/34 (two-sided).
- Full r31 replay (112 runs) vs S/fix36b/NEW112 (same base build): 387 changed turns in 19 runs = 371 intended + 16 environment, 0 unexplained, 0 defective (S/date37/diff_final.md); closed questions 257 ⇒ 255 (qcount).
- Pass-B set (66 = fix36b's 65 + test_tour1_r36_fix36b) on the final build: 66/66 rc 0 with pass lines (logs S/date37/pb/); docs gate 14 passed; build --check in sync.
- Open (not fixed, in suite): A33-7, A33-26, R35-D-3, R35-D-6, C31-19, C31-49, C31-47, C22-5. Handed over: A34-8, C35-1, C34-16, R36-D-43 → dossier37. Ruling request: D31-27 (fcast[].when).

## History
- Branch `rb37-date37` (worktree `S/wt_date37`), base 6c809fa7 (work branch head; code = ceb2d851). Pushed after every green step.
- Scratch: `S/date37/` (diag.js = replay one fixture run to step N + an eval; base.html = build of the base).
- Fixtures: `apps/learning-architecture/tests/fixtures/r37_date37/` packed with `tests/r36_pack.js` (LLA_PACK_OUT): A_s03, B_nB1, B_aB3, B_s14, B_s19, C_aC3, C_oC1, D_aD2, D_s34, D_tD2, D_tD4, D_xR.
- DONE step 1: inventory `reports/rebuild37/date37_inventory.md` (88 ids, 174 instances; r36 = 40).
- DONE step 2: spec `reports/rebuild37/date37_spec.md` (6 decisions, one owner each, inputs, states, look-alikes).
- DONE step 3: replay suite `apps/learning-architecture/tests/test_tour1_r37_date37.js` (34 instances = every round-36 date-family instance with a packed run + A_s01 r35; 8 hand look-alikes + 60 recorded look-alike lines `fixtures/r37_date37/LOOKALIKES.json`, calibrated: lines the base build itself did not reproduce were dropped). Base build (S/date37/base.html = code ceb2d851): defective 30/34, look-alikes broken 0 after calibration.
- DONE step 4: module `src/app/a50_date37.js` + call sites; final build S/date37/head2.html (bundle lla.b88556a0ad.js): defective 8/34 (A33-7, A33-26, R35-D-3, R35-D-6, C31-19, C31-49, C31-47, C22-5), look-alikes broken 0/68.
- DONE docs: WORKLOG 211 / PROGRESS 208 / §12 146 (next free here; brief said 212/209/147), REMOVAL_CANDIDATES «Round-37 date37», AUDIT_LOG, experiences update; docs gate 14 passed; build --check in sync.
- RUNNING (step 5 targets/gates): flag-on suite `LLA_Q31=RB37_DATE37_OLD` (S/date37/suite_old.*); full r31 replay NEW dump on head2 (S/date37/NEW112, base = S/fix36b/NEW112 = same base build md5 8c638b97); then pass-B set (S/date37/pb_list.txt, 66) on head2; then qcount (S/m36/qcount.js) and hand-back.
- DONE flag two-sided: suite with `LLA_Q31=RB37_DATE37_OLD` on head2 = 30/34 defective (= base), look-alikes 0/68 broken. C22-5 check tightened (row text still the deadline phrase on head) ⇒ head 8/34 confirmed.
- RESUMED 2026-12-27 after the weekly-limit stop: NEW112 had 86/112 dumps (all complete JSON) — the 26 missing re-run (`--only` S/date37/miss.txt); pass-B had 6/66 green — the other 60 re-queued (3 lost in flight re-added) in 3 lanes, logs S/date37/pb/.
- 2026-12-27 found on the head2 runs and fixed (commits 26be53d5, c33f5b47): date36's own two-sided test (DT36_PRL on must restore «کدام؟»; nextOcc36(d) without anchor = d + one period; its plan_done «moved» check updated to the B36·D3 rule, old expectation kept with RB37_DATE37_OLD), bank r27 #136 («دومی! اگه با یه سنسور نشه…» is no plan: condVeto keeps a plan only when the «اگه» sits in content after «…:»), and relabel corrupting words («پس‌پس‌فردا», «یکیکشنبه»: now whole-word). Final build = S/date37/head4.html (bundle lla.2a163cdbe8.js). RUNNING on it: NEW112d full replay, pass-B 66 (S/date37/pb), suite shards (suite_h4_*).
- 2026-12-27 head4 results: suite 8/34 · LA 0/68; full replay vs S/fix36b/NEW112: 387 changed turns in 19 runs (S/date37/diff_h4.md); pass-B 39/66 run, 2 red: r32_ask B32_D23 (resent rule matched a bare date phrase «سه‌شنبه‌ی هفته‌ی بعد، ۱۰ آذر.» — narrowed to ≥ 65% of the sentence, commit 52f201a6) and r32_dates C32-13/C31-47 (expected the old uncorrected text; regex now accepts her corrected words). FINAL build = S/date37/head5.html (bundle lla.2ebc93e111.js). RUNNING on it: all 66 pass-B (S/date37/pb), suite (suite_h5_*), full replay of the 19 head4-changed runs (S/date37/NEW112e; the other 93 runs are identical to head4 by construction: the only change narrows a rule that never fired in them).

