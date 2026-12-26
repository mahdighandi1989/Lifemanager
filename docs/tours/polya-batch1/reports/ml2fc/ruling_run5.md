# Ruling on ML2FC run 5 (coordinator, 2026-12-26)

Run 5 (ml2fc-run5 186cd0ec, page ml2-b9 da9ceb1c, 33 flags, labels ml2fc-label5 2e598e84): 11/12 PASS, deep 6/7, q 10 vs BASE 13,
required 9/9, 0 forbidden, calibration 30/2/0. Trend 3→4→7→9→11, deep 0→0→2→5→6. Loop guard (ruling_run4) NOT triggered.

- FC switch stays OFF: one scenario fails (s31 t12) and a batch needs zero defects.
- The run-4 defects are fixed live (tD2 t13/t14, s31 t8, s32 t1); FCEV3 fired live and was right (nB1 t4).
- Root causes for ML2B10:
  1. A13 holds a verdict + card answer across an unchanged resend (s31 t12). When the card is the only open page question, the turns between
     changed nothing, and the verdict and answer agree on the card's own forecast, the page settles it. The card made from an `uncertain` item
     must carry the forecast id it is about.
  2. A held verdict is never silent: whenever the page holds a verdict she stated in plain words, she gets one plain line saying it is held and why.
  3. Minor (not counted): a claim span that drops the subject of her clause (dB2 t2 «حدودِ ۶٫۵ بشه») is widened to her clause's subject.
- Robustness as ruling_run4: ≥3 real-model samples per model-dependent root-cause turn, each must hold on all samples.
- New loop guard: run 6 must beat 11 total / 6 deep PASS (i.e. 12/12, 7/7, zero defects), or the FC line stops and the owner is told.
  A run 6 with zero defects ⇒ propose turning the FC switch on (still flagged, reversible), after the full gate.
