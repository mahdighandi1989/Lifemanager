# Round 34 fixer «disp34» — the DISPLAY family (review 2026-12-23 §4.A.2–3)

## ▶ RESUME
- Worktree `scratchpad/wt_disp34`, branch `fix34-disp34`, base merge33 f4318b29. Not pushed; main untouched.
- DONE: fixtures (c12357f1), s21 kit (42ef6301), src (be331658 + f22d2a31 + 717d309f), test, docs (938e0c92; reserved numbers 201/198/136 ⇒ gate green once stale33's 200/197 land — scratch proof 14 passed).
- Final build = scratch `disp34/new6.html` (src of 717d309f). Base = `disp34/base.html`, base dump `disp34/BASE` (24 runs).
- RUNNING (detached): NEW dump `disp34/NEW` (`dump1.sh`), regressions `disp34/reg6/SUMMARY` (`leg.sh`, one job). If stopped: re-launch the same commands; then `tour1_r31_fullreplay.js diff BASE NEW --only $(cat disp34/runs.txt)` and classify.
- Earlier evidence: test PASS on new4 (20 blocks), 19 named failures on base; on new4: bind_oracle 373/373, r33_fcast, r33_take, r33_bigint green.

## Ids taken (fam.py DISP tags ⇒ rows of `T/round33{A,B,C,D}/defects.md`, by order within each scenario) + C33-1 kit
Proof = `apps/learning-architecture/tests/test_tour1_r34_disp.js` (block names in brackets); red on f4318b29 build, green on be331658.
| Id | Where | Status | Proof / reason |
|---|---|---|---|
| B33·D6 | B nB1 post, B s19 post | FIXED | [B_nB1_noop], [B_s19_noop]: no 📜 row with an empty/equal side (Markdown + DOM); 🎯 verdict rows now «داوریِ پیشین: …»; look-alike: real «گامِ ۲ …» ⇐ «۳۰ ÷ ۱٫۵ …» row stays; two-sided [B_nB1_DS34_NOOP] |
| B32·D19 | B oB1 post | FIXED | [B_oB1_noop] |
| B28·D15 | B s18 p9/post | FIXED (no-op verdict row); triple ✏️ list: see note | [B_s18_noop]. The «listed 3×» list in «پیام‌های اخیرِ صفحه» is joined by «؛ » and now deduplicated by the same gateway when it is a system line; the ✏️ panel's own list (`chLineMulti`) was not exercised by the replay ⇒ not proven |
| D30-9 | D tD3 p22 | FIXED | [D_tD3]: line shows «… ۹۰ تا ۱۰۰» ⇐ «… ۸۰ تا ۹۰»; look-alike «۱۰۰» ⇐ «۹۰» stays; two-sided [D_tD3_DS34_NOOP] |
| B33·D14 | B nB2 p15 | FIXED | [B_nB2_tech]: «ثبت نشد — گزارشِ مربی نگفت مالِ کدام مسئله است»; look-alike: her own «Excel» line untouched; two-sided [B_nB2_DS34_TECH] |
| C32-2b | C aC2 s35 | FIXED | [C_aC2_tech] |
| C28-22 | C pC3 s30 | FIXED | [C_pC3]: step card day in Persian; two-sided [C_pC3_DS34_TECH] |
| B32·D1 | B s15 c2, B bp2 p12 | FIXED | [B_s15]: model register «شما» taken (no word veto) ⇒ «تاریخِ تولدتان»; [B_bp2] no «توانِ تو»; two-sided [B_s15_DS34_REG] |
| A31-3 | A s01 p65 | FIXED | [A_s01_reg]: no pronoun rewrite request for the all-«تو» reply; two-sided [A_s01_DS34_REG] |
| C31-15 | C pwC1 p17 | FIXED | [C_pwC1_reg]; two-sided [C_pwC1_DS34_REG] |
| C33-6 | C s25 s6/s7 | FIXED (code), not in the test | `a38 lab34`: field labels quoted in «اول این‌ها: «…»» go through the register gateway (they were skipped as «her words»). The toast is not captured in the replay state ⇒ proof is the replay diff only |
| C33-1 | C s21 kit | FIXED (kit) | [kit21] (no browser): position Kf5/Qd1/Ra1 vs Kf8; 1.Qd7 legal, quiet, no mate in one, the ONLY mate-in-two key, Kg8 forced, 2.Ra8#. On the base kit: 4 named failures (b7 illegal; Ra8#/Qd8# mate in one; 7 keys) |
| B27·D4 | B s19 p10 | PARTLY (display) / OPEN (data) | the pure-ZWNJ pair «می رم،» ⇐ «می‌رم،» is no longer shown; the plan record itself lost its ZWNJ («هفته ای») in the plan-correction substitution — her line rewritten, not display (take/stale area) |
| B31·D31 | B tB1z post | OPEN | «گامبهگ» comes from a44's normalised stems in the loop check reason (`a44_route.js` reason «واژه‌های مشترک: …»); mapping a stem back to her word is a new matcher ⇒ not a display rule |
| C31-2 | C s21 s78 | NOT-DISP | statement of the 2nd problem drops «g6» — a statement-building (story/parse) defect, not a display transform |
| C28-7 | C pC3 p14 | NOT-DISP | 🧩 map name = raw statement instead of title: naming decided by the page (story family) |
| C28-5 | C pwC2 s94 | NOT-DISP | title «و یه سومی: …» — problem naming (story) |
| C33-18 | C s23 s106 | NOT-DISP | statement «۳۰هه» double suffix — the statement record was rewritten (take/verify) |
| C28-21 | C aC1 s12 | OPEN | ««…»» is in the 🧭 bar of the page view (not a system line); the gateway's «« »» rule covers system lines and 📜 only |
| C22-5 | C s22 s129 | NOT-DISP | the row text «مهلتش …» is the date reader's choice of span (DATE family) |
| C31-14 | C oC1 p22 | NOT-DISP | rules dropped from the prompt for space — prompt budget, not her display |
| C31-16 | C oC1 s61 | OPEN | 3-line plan collapsed into one line in 📜 (plan text normalised at capture; the 📜 shows the stored text) |
| A33-5 | A s09 p28 | NOT-DISP | coach-facing text («حسابِ صفحه …») — not shown to her; scale reading is ARITH |
| A29-22 | A pA2 p10 | NOT-DISP | missing source label = model `src` report / story, not a display transform |
| A33-24 | A s01 p65/p68 | NOT-DISP | «۲٫۷ ثبت نشده بود» vs «⇐ ۲٫۷» — a take-back chain inconsistency (TK) |
| A31-4 | A s01 p49/p52 | OPEN | 📌 label keeps the superseded day words — the label is her plan text; choosing which words are «superseded» is a date-meaning decision (DATE) |
| D26-32 | D s31 p10 | NOT-DISP | CHANGED to the model's own text (judges: model) |
| D31-31 | D s35 p14 | PARTLY | «۲۰ آبانهه» is a record rewrite (suffix doubled, TK/DATE); the pair «۲۰ آبان» (⇐ «۱۵ آبانه») is a real change ⇒ shown |
| D31-3 | D arD2 📜 | OPEN | «(۲۴ ⇐ ۲۶، ۳۲ ⇐ ۴۰ …)» in the 📜 retract summary uses old ⇐ new while every other line uses new ⇐ old; its builder was not traced in this cycle (a candidate is a27 `chLineMulti`, which writes «o» ⇐ «n») — not changed, not proven |
| R33-D-7 | D pwD1 p8 | NOT-DISP | «تأییدِ تو ✓» on a ✗ step she did not confirm — prior-verdict scope decision (PRIOR) |
| R33-D-20 | D dp3 p7 | NOT-DISP | prompt text (pinned goal «🎯 مجهول هنوز «» …») — model-facing; the empty «» comes from the goal record (story) |
