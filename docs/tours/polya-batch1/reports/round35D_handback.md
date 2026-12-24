# round35D handback — Pólya tour, group D (checkpoint full live tour)

Page: work branch at 682d62c7 (merge35); HEAD 26bac33d (docs only after it); build.py --check in sync; dist rebuilt; ML2 off. Repo was not edited, committed or pushed.

## Result
- **12/40 PASS** (r34: 15/36), 0 INCOMPLETE, 28 FAIL. S1 0 · S2 12 ids (14 occurrences) · S3 ~64 ids (68 occurrences).
- PASS: dp3, oD1b, oD1e, oD1e2, oD1f, oD1g, oD1n, oD1r, oD1t, oD1t2, oD1u, oD1x (the clean list: no defects, not even S3).
- Fails with only S3 defects: s31, s32, s33, s34, s35, s38, arD2, pwD2, dp1, aD1, aD2, aD3, aD4, tD2, tD4, xP, xI. Of these, s32 (part), s33, arD2, dp1, aD1, aD3, aD4 fail only on my own coach slips (S3).
- Stop rule (>26 PASS overall) depends on all groups together; group D contributes 12.
- Fresh replies: **532/532** written fresh for this round's prompts (ai/src.tsv all NEW; 0 copied). The try1 runs (s32_try1, s33_try1, s34_try1, s35_try1) were set aside because my coach replies skipped kit navigation. All four were rerun live from the start.

## Must-checks (main)
- R34-D-11 **FIXED** dp2 p7. Retracting a ✓-verified answer is refused, with the arithmetic shown.
- R34-D-14 **FIXED** tD1 p28, tD3 p15/p55, dp2 p8. The correction chain and the retract-of-correction both land; dp2 p8 gets a plain "nothing changed" line.
- R34-D-10 **FIXED** tD4 p22/p41, pwD2 p7, arD2 p7. Both forecasts in one message are recorded, each with a date ask.
- R34-D-13 **FIXED** tD1 p5→p6. The stale proposal is exact with the current 12% (24.64, 20,944).
- R34-D-1 **CHANGED, not green** s30 p6. It no longer binds silently to the closed problem, but it asks "which one?" with a wrong candidate list (the tickets problem is missing) → **R35-D-1 S2**.

## NEW REGRESSIONS (any blocks main)
- **R35-D-2 S2**: start_practice with the focus pid binds the practice file to a different problem. s37 p12→p13 (the wheat file lands under "sheep price"; r34 bound it correctly), and the same in s30 p9→p10. Page function: the practice-start binding.
- No others. R35-D-20 (tD3: a calc the person said "don't record" and an "if it were 50" hypothetical were filed in 📜) is also present in the r34 run. It is a late finding, not a regression. R35-D-30 comes from a new arm and has no r34 baseline.

## Other S2
- R35-D-30 (xNO): «۵ میلیونه» was read as «۵». The person was shown a proposal of «۰٫۰۰۰۰۱۵ میلیون», the step text became «هر کدوم ۵،», and step 1 kept its ✓.
- R35-D-20 (tD3): see above.
- R34-D-15 STILL (tD1, xM; arm m). **The coach contract in 682d62c7 has no `prob` field**, so the coach cannot target an older problem. dB3 stays open.
- R34-D-5 STILL and worse (s36): ✏️ on a refuted guess rewrote the guess text and claimed an «تأیید شد» outcome that never existed.
- R34-D-8 STILL (arD1; arms k/p): retracting an accepted correction became a chained correction. «سی‌روزه» landed in the formula in place of 30, and the stale mark stayed.
- R33-D-5 STILL (pwD1: «۴۰ دقیقه مترو» marked stale ⇒ ۵۲).
- R32-D-10 STILL (dp2: 25 m/s did not mark the 20 m/s step stale).
- R33-D-11 STILL (tD1: proposal on the abandoned 20 m²).
- D31-12 STILL (tD3: the brother's 600 thousand marked stale from the ironing range).
- R35-D-M12 (oD1 p14): **my coach slip**. I did not send the past row for the 3/20 result.

## Arms (m)–(p), each run once
- (m) **FAIL**: xM p5, tD1. There is no prob field; the older problem's data is filed under the focus problem.
- (n) **✓**: arD1 p3, dp2 p8, xNO p2. One plain line, no closed ask, no silent change.
- (o) **✓**: xNO p4, tD2 p16, tD4 p37. The duplicate is deduped and nothing is lost.
- (p)/(k): **✓** tD3 (130⇐120, 8⇐7). **✓/✗** xP: the statement is restored exactly, but the ledger mark lags (R35-D-31 S3). **✗** arD1 (R34-D-8).
- (l) **✗ S3**: xP p4 («۲۴ ⇒ ۲۶» proposed for a step the person rewrote; R34-D-19 STILL).
- (i), extra: xI. Both pin updates use the person's own words, and the data fix left the goal untouched (R34-D-20 CHANGED).

## WATCH
- W1 analog: s33 p7 «باشه» booked the pending date (harmless, the date came from the person). pwD1 p2 one «آره» closed two asks (R35-D-8 S3).
- W2 analog: s36 ✏️ guess rewrite with a fake «تأیید شد» (R34-D-5 S2).
- W3 analog: s34 p4 «فردا صبح کلاس دارم» was offered as a plan (R35-D-3). tD3 p58 has the title «فردا به‌جای ۴۲ تا» (R35-D-22).
- R35-REC: recurring plans have no channel. «سرِ برج» becomes a single date and a weekly class becomes one-off; only the practice file understands «هر ۱۴ روز / هر روز». Gap sheet #101 (lla-page) was filed in tD4 and the consultant agreed.
- dB3: open (no `prob`).
- r34 watch list: D31-27 STILL; D31-36 STILL; «بی‌موعد» for a 🎯 stated «تا پس‌فردا» STILL (oD1 p17); past plans drop off the open list after one unanswered ask (tD4 p29/p49; watch).

## QUESTIONS COUNT
- **72 total / 65 needed / 7 noise** (r34: 54/49/5). Noise: s34 Q2, s36 Q1, dp2 Q1 and Q2, aD2 Q3, tD1 Q1, tD3 Q1.
- The rise comes mostly from more date and forecast traffic (tD2 15, tD4 18), because each 🎯 now gets its due date asked.
- Not counted: «بی موعد — بگو شد یا نشد» and «بی‌جواب ماند» lines. Separately, s30 had one which-problem ask inside the coach prompt (counted under R35-D-1).

## fields.tsv totals (807 rows across 40 scenarios)
- sent y 376 / n 377 / – 54.
- effect y 270, silent 97, n/a 54, ? 9; effect n 377 are the rows where nothing was sent.
- Length buckets (replies per scenario): ≤9: 21 · 10–14: 9 · ≥15: 10.

## Roots (§10.2, occurrences)
- page-decided 62 · model-missed 18 (all my coach slips) · display 2.
- Page functions involved: F8 correction and stale proposals, the retract path, 📜 classification, problem binding (chat → problem, start_practice), forecast capture and dates, date asks, the claim/quote guards, and the pin.

## Unexplained changes vs r34 (C179)
- s37/s30 practice binding (R35-D-2).
- tD3 p49: the headscarf message is no longer read as a «return by name» (R34-D-17 FIXED).
- tD3 p40/p41: correction and retract touched only 42⇒43.
- tD4 p16: the day is asked again after ✏️ (D30-17 FIXED).
- tD1 p6 and dp2 p9 now ask «حساب شده بود؟» instead of giving a wrong proposal (R35-D-14, R32-D-3 CHANGED).
- xI p2: a whole-goal change is pinned directly.
- s35 p15/p16: corrections with no record get an honest "nothing to change".

## Files (T = /tmp/claude-0/s/967059300564/scratchpad/tour1_polya)
- T/round35D/PARTS.md (parts table «نسبت به دورِ ۳۴»)
- T/round35D/defects.md (old-status table per id with p<N>, new defects, regressions, arms, counts)
- T/round35D/<sid>/{findings.md, fields.tsv, q.txt, DONE, mail.html, mail.subject.txt, mail.sent}, for all 40.
- T/round35D/STATE.md, progress.log, counts.txt
- Tools: T/round35D/tools/j35data.py, mkfind35.py, qcount35.py

## E-mails
- 40/40 sent via Gmail send_message to the owner's address only: one per scenario, RTL HTML, the first line is the result. mail.sent is written in each dir, and the address appears in no file.

## Hygiene
- My recorded PIDs: none alive. Nothing was killed by name.
