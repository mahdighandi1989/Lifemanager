# Round 34 fixer «disp34» — the DISPLAY family (review 2026-12-23 §4.A.2–3)

## ▶ RESUME
- **STATE: DONE.** Branch `fix34-disp34` (worktree `scratchpad/wt_disp34`), base merge33 f4318b29; not pushed; main untouched.
- Final build = scratch `disp34/new9.html` (src of f96bb1ca): `test_tour1_r34_disp.js` PASS 22 blocks. Evidence in scratch `disp34/` (BASE/NEW/NEW8 dumps, diff7.md, diff_as01*.md, reg7/, leg8/, legb/).
- Next = coordinator: merge after stale33 (WORKLOG 200 / PROGRESS 197 / HANDBOOK row 135 are stale33's — until they land the docs gate reports the number gap; proved green with placeholders in a scratch copy: 14 passed). Watch a27 `regIn`/`regOf`/`replyCheck`/`regStore25`/`chLine20` and `tests/q31_legacy.json` at merge.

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
| C28-21 | C aC1 s12 | FIXED (system line + 📜) | replay C_aC1 t12…: «برگشت به مسئلهٔ اصلی ««…»»» ⇒ «…«…»…»; the same doubled quote inside the 🧭 bar of the page view (r.x) is not covered by the gateway — OPEN there |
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

## Flags
`APP.Q31.DS34_NOOP`, `APP.Q31.DS34_TECH`, `APP.Q31.DS34_REG` — default false (new behaviour); true = old path; runtime-read, presettable via `window.__llaQ31`; recorded in `docs/overhaul/REMOVAL_CANDIDATES.md`; each has a two-sided block in the test.
Kept on purpose (not word guesses): the elder age rule («سالمند «شما» می‌گیرد» — reply guard branch and `regOf`), the young-age default, the profile, an explicit request («با من تو حرف بزن», `regAsk23`).

## Replay (24 r33 runs; BASE = f4318b29 build, NEW = final build; `tour1_r31_fullreplay.js diff`, no exclusions) — 551 of 2093 turns changed in 17 runs
Most changed turns are carry-over: once a stored line changes, every later turn's message list / 📜 log differs.
| Run | Turns | Class | Why |
|---|---|---|---|
| A_s01 | 35 | intended + environment | A31-3: no pronoun rewrite request ⇒ the coach's first (all-«تو») reply is shown; model `reg` stored. c373 (after the coordinator ruling): the real removal of a deadline's day (record `fixHist` old = day, new = empty) is shown as «روزِ برنامه برداشته شد (پیش‌تر: ۱۳ آذر ۱۴۰۵) — …» instead of the bare «—» (⇐ «۱۳ آذر ۱۴۰۵»). Environment: 🎯 list order, card order at equal due, a `past32_<time>` id (the same two also differ between two dumps of one build) |
| B_s15, B_bp2 | 5, 37 | intended | B32·D1: the model reported «شما» ⇒ the page's lines and views are in «شما» |
| B_s18, B_oB1, C_s23 | 34, 51, 114 | intended | statement pair whose two clipped sides are identical ⇒ only the current value is shown (no fake «اصلاح شد ⇐ same») |
| B_nB2, C_aC2 | 3, 23 | intended | «ثبت نشد: «pid» …» ⇒ plain line |
| C_pC3 | 1 | intended | C28-22 |
| C_s25 | 3 | intended | C33-6 toast labels in «شما»; model `reg` stored |
| C_s22 | 3 | environment + intended | case ids / key order; `reg` key |
| C_aC1 | 70 | intended | C28-21 ««…»» ⇒ «…» in a system line |
| D_tD3 | 47 | intended | D30-9 |
| D_pwD1 | 1 | intended | 🎯 verdict history row «داوریِ پیشین: …» instead of «باز» ⇐ «» |
| B_s19 | 56 | intended + environment | B27·D4 windowed pair ⇒ whole values; `reg` key; 🎯 order |
| C_pwC1 | 67 | intended | C31-15: the reply is not rewritten for «مسیرِ شما» |
| C_pwC2 | 1 | intended | `reg` key in coach state |
Unchanged: B_nB1, B_tB1z, C_s21, C_oC1, D_s35, D_arD2, D_dp3 (📜 fixes are not in the dump unless the dossier was open — the test reads them).
**Unexplained: 0.** Closed questions to her (distinct page question lines in these 24 replays, `scratch disp34/qcount.js`): **110 ⇒ 110**, no run changed.

## Regressions (final build new7 unless noted; `LLA_BROWSER_TIMEOUT=3600`, from `apps/learning-architecture/tests/`)
| Test | Result |
|---|---|
| test_tour1_r34_disp.js | PASS (20 blocks); base f4318b29: 19 named failures + kit 4 |
| test_tour1_r31_bind_oracle.js | 373/373 (NO ERRORS) |
| test_tour1_r33_fcast.js, test_tour1_r33_take.js, test_tour1_r33_bigint.js, test_tour1_r32_corr.js | green |
| test_tour1_r17_coach.js, test_tour1_r19_coach.js (rn6), test_tour1_r23_ageclass.js, test_tour1_r28_surface.js | red flags-off by design (they assert the quarantined word-based register: sign-check veto of the model's register, her-word count, reply pronoun guard); green with `DS34_REG` on via `tests/q31_legacy.json` (r19 except rn2 #14, below) |
| test_tour1_r19_coach.js rn2 bank #14 «plan pl1 already done», test_tour1_r27b_history.js #200 (page asks her forecast number) | red — **pre-existing**: identical failure on the base build f4318b29 (not this fixer; areas TK33_DONE / FC33_READ) |
| test_tour1_r24_age.js, test_tour1_r20_coach.js, test_tour1_r31_f8_pilot.js, test_tour1_r28_correction.js | green |
Not run here (left to the merged-tree gate): the other correction/story/today/prior page tests that assert «اصلاح شد ⇐» text (r19b_coach, r19b_live, r21_coach, r22_prereq, r23_correction, r23_today, r24_correction, r24_story, r25_correction, r25_prior, r25_today, r26_prior, r28_story*, r29_correction, r31_stage), the classify/live/loop/answer tests, `python -m pytest tests/ -q`, `cd frontend && npm run build`. Interim on new4 (before the last three ds34 refinements): bind_oracle, r33_fcast, r33_take, r33_bigint green.

## Closed questions to her
110 ⇒ 110 in the 24 replays (no run changed). No new ask was added; the register path removed a model-facing rewrite request (to the coach, not to her).

## Open ruling requests
1. **Reply pronoun guard.** Following the review (§4.A.2 «reads only the model's register and is off at its default»), the word-pattern reply guard is off except the elder age rule. True mixed-pronoun replies of a non-elder coach are no longer bounced by the page; they become model-quality defects for the round-34 judges. Confirm, or name a non-pattern check.
2. ~~Empty-side rows~~ — ruled: real removals are shown as labelled rows (done, see below).
3. ~~s21 kit~~ (confirmed). «Key = 1.Qd7» could not be kept in the old position (Kf6 gave mate in one by Ra8#/Qd8#, and seven keys). I moved the white king to f5, which makes 1.Qd7 the unique key; her story lines were rewritten to match. Confirm the new position.

## Coordinator rulings 2026-12-23 (after the first hand-back)
- Pronoun guard off except the elder rule: accepted. s21 position (Kf5) confirmed; FEN in c1 fixed by the coordinator (750f079a/758e479c).
- **Empty side ≠ no-op.** Only equal sides, both sides empty, or an empty new side where nothing was removed are hidden. A real removal is decided from the record: a 📜 history row taken from the record's own applied history (`fixHist`/`corr`) whose old value is set and whose new value is empty ⇒ a labelled row («روزِ برنامه برداشته شد (پیش‌تر: …)» for a day field, ««…» برداشته شد» otherwise, with the reason of that history row). The text gateway (`AS.ds34`) no longer touches pairs with an empty new side at all (text cannot tell). Proof: test blocks [A_s01_removal] (green on the new build, red on 69b0a3f7's build) and [A_s01_removal_DS34_NOOP] (flag on ⇒ the bare pair returns).
- A_s01 re-dumped on the new build: vs BASE 35 changed turns (as before); vs the previous NEW only c373 (intended: the labelled row) + c108/c314 (environment). The other 23 runs are untouched by this change (scan: the only «—»-style empty-new pair in all BASE dumps is A_s01 c373). Unexplained: 0.
