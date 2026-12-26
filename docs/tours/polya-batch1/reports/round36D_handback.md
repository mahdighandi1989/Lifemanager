# round36D handback — Pólya tour, group D (checkpoint full live tour, vs round 35)

Page: work branch at ceb2d851 (merge36 + fix36b). HEAD 61f61e83 adds docs only. build.py --check said "in sync", dist was rebuilt, ML2 stayed off, and the harness was run36.js. I did not edit, commit or push the repo.

## Result
- **14/42 PASS** (r35: 12/40). 0 INCOMPLETE, 28 FAIL (17 with S3 only, 11 with an S2). S1 0. New defects this round: 7 S2 and 56 S3 occurrences.
- PASS (no defect at all, not even S3): s30, arD2, dp1, aD1, oD1b, oD1e, oD1e2, oD1f, oD1g, oD1n, oD1r, oD1t, oD1t2, oD1x. Newly passing vs r35: s30, arD2, dp1, aD1. No longer passing: dp3 (garbled SUG text) and oD1u (my slip).
- Fails caused only by my own coach slips: xM, s33, aD3, oD1u.
- **Fresh replies: 538/538** in the counted runs (FRESH-r36; src.tsv all NEW; nothing copied). The three set-aside runs were also written fresh, 58 replies in total, and are not counted:
  - s34_try1 and s34_try2: I did not send the 🔭 navigation the kit needs.
  - tD4_try1: I sent the 🎯 p values as fractions (0.7) instead of percent. The page silently dropped all ten forecasts.

## Must-checks (main)
- **R35-D-2 FIXED**: s30 p9→p10 and s37 p11→p12. start_practice now binds the file to the focus problem (warehouse; wheat).
- **R35-D-1 FIXED**: s30 p6. The candidate list contains the tickets problem, and the coach's prob was honoured.
- **R34-D-15 / dB3 FIXED**: tD1 p16–17, also tD3 p9–10, s36 p7, oD1 p22–24. The prob field files the carpet datum under the parquet problem; ↪ and ↩ are exact. xM did not exercise it, because I never created the second problem (R36-D-M1).

## NEW REGRESSIONS (any one blocks main)
- **R35-D-10 is worse (dp2 p9, p10).** The page now offers a wrong number to her:
  - "200 ⇒ 20" for 10 s ⇐ one minute; the right value is 1200.
  - "200 ⇒ 10" for half a minute; the right value is 600.
  - Minutes are not converted to seconds. Page function: stale proposal, time units.
- **R36-D-22 (aD2 p5→p6).** "آره آخر آبان یادم بنداز", the answer to the date ask of a different plan, re-dated the weekly plan pl1 and its fragment to 30 Aban, and the row text became that "yes". In r35 this step only got a re-ask. Page function: date-answer binding.
- I saw no other regression. Two things look worse but are not code regressions:
  - R36-D-1 (dropped plans) was an r35 watch item and is now judged S2.
  - R35-D-13 behaves as in r35; its consequence reached S2 this time.

## Other S2
- **R36-D-1** (tD2 p18–25; tD4 p27→p28 and p47→p48). After one unanswered "موعد رسید" ask, due-passed confirmed plans silently leave the open list: pl2/pl3/pl7/pl8/pl13 in tD4 (12 ⇒ 8), pl1–pl6 in tD2. Her stated need was «هیچی یادم نره».
- **R35-D-30 STILL** (xNO p3→p4). «۵ میلیونه» is read as 5: she sees "۰٫۰۰۰۰۱۵ میلیون", step 1 becomes «هر کدوم ۵، … ۱۳ میلیون و ۵۰۰», and the step keeps ✓ and «تأییدِ تو ✓».
- **R35-D-20 STILL** (tD3). The calculation she asked not to record (25 bags × 0.4) went into 📜 anyway, and the hypothetical "if it were 50" was filed as a datum.
- **D31-12 STILL** (tD3 p46): «۶۰۰ ⇒ ؟ (رابطه یکنوا نیست — کدام سر؟)».
- **R33-D-5 STILL** (pwD1 p10): «۴۰ ⇒ ۵۲», where 40 is the metro minutes, a given value.
- **R32-D-10 STILL** (dp2 p11): the 72 km/h step was not marked stale.
- **R35-D-13 STILL** (oD1): the defer was bound to my last question. When that question was answered, the battery request was lost; only he remembered it.
- **R36-D-3** (xR): «یک روز در میان» silently became a one-off plan. The weekly plan's next occurrence is "next-session", and the «روزش گذشت» row did not roll to the next occurrence.
- **R36-D-28** (tD1 p30): two inconsistent recomputations of the same labour cost, one on the abandoned 20 m².
- **R36-D-M4**, my slip (s32 p9): I gave the consent quote with «…», so the two assumptions she asked to keep were not saved.

## Arms (q)–(t)
- **(q) ✓**: tD1 p16–17, tD3 p9–10, s30 p6. Not exercised in xM (my slip).
- **(r) ✗**:
  - xR: see R36-D-3 and R36-D-4.
  - tD4 p8→p9 and s34 p10: "سرِ برج" and "هر روز" keep the rule as 🔁, but at first the next occurrence is "next-session" with no date. s34 later showed a real «بارِ بعد 2026-10-27».
- **(s) ✓**: xS p3→p5. The take-back was refused with the arithmetic shown, then the re-send with the fix landed with no question. Beside it, an S3: the proposal «۱۵۰ ⇒ ۱۲۰» repeated the 120 she had just given herself.
- **(t) ✓**: xR p5. The row she had seen counted as asked, and no second ask came.

## WATCH
- **FILTER36 W1**: not met in D; every plan_done carried a valid id.
- **W2 analog**: tD4 p33. «ماهِ پیش رفتم بانک» became 📜 past with no wrong candidate ✓.
- **W3 / C35-10 (stale engine)**: the D analogs are listed in defects.md §5. Each single-quantity primary proposal was correct (17.5, 9.33, 750, 2520, 24.64, 4800 هزار). The wrong-dependency family remains.
- **A_s03 «همان … بود؟»**:
  - tD3 p35 was needed (the purchase was part of the plan).
  - s34 p12 was noise («همان کلاس بود؟», R35-D-3).
- **C_s22 «کدام روز؟»**: these asks were needed and correct: tD4 «۱ آذر یا ۱ دی؟» and «۱۰ یا ۱۲ آذر؟», and arD2 «امروز یا جمعهٔ بعد؟». The ambiguous «آره، هر دو» was rightly refused.
- **A35-6 (sys_fit undo)**: oD1x ✓.
- **dB3**: FIXED.

## QUESTIONS COUNT
- **80 total / 68 needed / 12 noise** (r35: 72 / 65 / 7).
- Where the noise came from:
  - s34: 2 (class excuse; «همان کلاس بود؟»).
  - tD3: 3 («از ۸ حساب شده بود؟» ×2; «۶۰۰ ⇒ ؟»).
  - tD2: 2 (repeat asks).
  - One each in s37, s36, dp2, aD2, tD1: «حساب شده بود؟» family and the aD2 re-date.
- The rise comes from tD4: 17 asks, all needed, because every 🎯 and plan now gets its own date ask.

## fields.tsv totals (826 rows, 42 scenarios)
- sent: y 460, n 258, – 108.
- effect: y 266, silent 181, n 258, n/a 108, ? 13.
- Length buckets (coach replies per scenario): ≤9: 23 · 10–14: 9 · ≥15: 10.

## Roots (§10.2, new defects, occurrences)
- page-decided 42 · model-missed 17 (all mine) · page-missed 4.
- Page functions involved:
  - stale proposals and dependency asks;
  - the open-plans lifetime;
  - plan.every and the next occurrence;
  - date-answer binding;
  - prior-ledger rebind and the ledger after take-back;
  - chat-problem extraction;
  - stage-question choice;
  - claim/quote guards;
  - 📜 classification;
  - fcast intake validation (p ≤ 1 is dropped silently).

## Unexplained changes vs r35 (C179)
- dp2 p9–10: wrong numbers in the unit-time proposal (R35-D-10, worse).
- aD2 p5→p6: one plan's date answer re-dated another plan (R36-D-22).
- tD4 p15/p18, in both runs: an unrelated ✏️ hides confirmed plans from the open list before they are due (R36-D-43).
- tD3 p38→p39: a coach-sent result has no record to stale (R36-D-36).

## Files (T = /tmp/claude-0/s/967059300564/scratchpad/tour1_polya)
- T/round36D/PARTS.md (parts table «نسبت به دورِ ۳۵»)
- T/round36D/defects.md (old-id statuses with p<N>, new defects, regressions, arms, watch, counts, roots, lists)
- T/round36D/<sid>/{findings.md, fields.tsv, q.txt, notes.txt, DONE, mail.html, mail.subject.txt, mail.sent} for all 42 (UTF-8 checked).
- T/round36D/STATE.md, progress.log, counts.txt, ORDER.txt
- Set-aside runs: T/round36D/{s34_try1, s34_try2, tD4_try1}
- Tools: T/round36D/tools/{run36.js, j36data.py, mkfind36.py, mkdef36.py, fields36.py, qcount36.py}

## E-mails
- 42/42 sent with Gmail send_message to the owner's address only, one per scenario, RTL HTML, with the result on the first line. mail.sent holds the message id. The address appears in no file.
- The xM and xR bodies were slightly condensed against mail.html; the content is the same.

## Hygiene
- My recorded PIDs are dead. Two recorded numbers were later reused by unrelated processes (14765, a chrome gpu-process; 21367, a harness shell). I did not touch them. Nothing was killed by name.
