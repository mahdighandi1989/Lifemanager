# Ruling on ML2FC run 2 (coordinator, 2026-12-25 ~18:05Z)

Source: reports/ml2fc/run2.md (ml2fc-run2 9d303629), sealed blind labels ml2fc-label2 96682915.
**Decision: FC switch stays OFF; builder ML2B6 on the 8 root causes; then run 3 with a fresh blind labelling of run 3's own transcripts.**
- Bar: 0 FC defects ✗ (11 defect turns, 8/12 FAIL, 0/7 deep PASS); 5 of 9 required questions missing ✗; pwC2 rise on not-allowed turns ✗;
  dB3 rise accepted (exactly the required t5, t8); ml2rec 0 bad ✓; 0 unexplained ✓ (8 hand-classified).
- Trend: run 1 → run 2 = 3 → 4 PASS; run 1's 14 defect turns are gone (different causes now). Not a loop, but the deep ones still all fail.
  Guard against a vicious circle: if run 3 does not raise deep PASS above 0, stop the FC switch line and report to the owner with the causes.
- Label disagreement tD2 t3: NEW booked the held forecast with her own t2 sentence as the claim + her number — not wordless, the need
  (her forecast recorded in her words) is met ⇒ not a defect. The label stays as sealed; recorded here.
- Coach `fcast_verdict` outside OLD_FC_* is a switch defect (two deciders) — root cause 5, must be fixed before any switch.
- Tokens run 2 (real): scored 128 calls / 745,394; incl. discarded s01 tries 143 / 839,088.
