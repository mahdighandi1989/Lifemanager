# Ruling on ML2FC run 3 (coordinator, 2026-12-25 ~23:30Z)

Source: reports/ml2fc/run3.md (ml2fc-run3 436222f4), sealed blind labels ml2fc-label3 ea8d9aa3.
**Decision: FC switch stays OFF. Loop guard not triggered (deep PASS 0 ⇒ 2/7; total 3 ⇒ 4 ⇒ 7/12). Builder ML2B7 on the 7 run-3 root causes, then run 4
with a fresh blind labelling of run 4's own transcripts.** New loop guard: if run 4 does not raise total PASS above 7 or deep PASS above 2 ⇒ stop the FC line and tell the owner.
- Bar: 7 defect turns in 5 scenarios ✗; 3 asks on 0-allowed turns, 1 required ask missing ✗; ml2rec 0 bad ✓; 0 unexplained ✓; calibration 30/2/0.
- tD2 t3 / s31 t4 (both blind labellers: «bare number ⇒ HOLD, no row»): ruling_run2 stands — the row carries her own forecast sentence and her
  number, so her need (her forecast recorded in her words) is met; not a defect. I do not flip a ruling because a downstream step failed:
  s31 t13 (one singular «پیش‌بینیم شد» settling two rows) is a defect of the BINDING (root cause 5: with two open rows and one singular verdict
  the page must ask «which?» once, or bind only to the one the model names), not of the row.
- Tokens run 3 (real): scored 130 calls / 794,228; with discarded tries 168 / 1,020,897.
