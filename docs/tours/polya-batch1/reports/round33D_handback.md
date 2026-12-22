# Round 33 · GROUP D · runner hand-back (live checkpoint tour)

The page was branch `claude/life-program-flow-diagram-q37jvr` at 077569a4 (HEAD 0c99526e), using the built dist. **Nothing in the repo was edited, committed or pushed.** All 36 group-D scenarios ran again from the round-32 kits (her side only) into `T/round33D`. Every scenario has a `findings.md` (UTF-8 checked), a `DONE` file and a `mail.sent` file with the Gmail message id. 36 e-mails went to the owner, one per scenario («🧭 پولیا · دورِ ۳۳ · …»). The address appears only in the tool calls; files use <owner-email>.

## Headline
- **PASS 5/36** (round 32: 13): arD1, oD1b, oD1g, oD1n, oD1r.
- **INCOMPLETE (NOT PASS) 9:** s32, s33, s34, s35, oD1e, oD1e2, oD1t, oD1t2, oD1x. In each one a required arm did not run, so none can PASS (RUNNER27).
- **FAIL 22.**
- **S1 0 · S2 17 · S3 52.** These count distinct defects seen this round, both new and still open:
  - S2: 11 new + 6 STILL or CHANGED.
  - S3: 27 new + 25 STILL.
- **Most of the drop from 13 to 5 is runner/coach-path divergence, not page regression.** All 498 coach replies were fresh this round, so the route the coach took changed too:
  1. In s32–s35, my coach never opened 🔭 or the factory (no live_new or go). The kit's form steps were written for the round-32 route, so they failed with "NO …". The forms arm did not run.
  2. In oD1e, e2, t, t2 and x, my verifier answered kind:"fix", because the areas exist in the map but not in the coach's domain block. With kind=fix the page did not hold the step (no ⏸). The arm that checks the routine's answer against her step therefore did not run.
  3. In dp1–3 and aD1–aD4, my coach did not report prereq or chat_solved, and filed no urgent sheet in aD4.

  All of these are booked honestly as model-missed ("M" ids).
- **Recommendation for round 34:** re-run s32–s35 and the five oD1 kind-fix branches, with the coach route pinned to the kit, before they count.

## Fresh replies (the RUNNER33 hard rule)
**498 / 498 replies are FRESH-r33.** I compared every reply byte-for-byte against all of r30–r32 and none were identical (`round33D/judge/fresh.txt`). Nothing was reused.

| sid | fresh/total | sid | fresh/total | sid | fresh/total |
|---|---|---|---|---|---|
| s30 | 11/11 | pwD2 | 8/8 | oD1f | 5/5 |
| s31 | 16/16 | dp1 | 10/10 | oD1g | 5/5 |
| s32 | 7/7 | dp2 | 16/16 | oD1n | 6/6 |
| s33 | 6/6 | dp3 | 13/13 | oD1r | 5/5 |
| s34 | 15/15 | aD1 | 9/9 | oD1t | 5/5 |
| s35 | 17/17 | aD2 | 7/7 | oD1t2 | 5/5 |
| s36 | 11/11 | aD3 | 9/9 | oD1u | 6/6 |
| s37 | 13/13 | aD4 | 7/7 | oD1x | 9/9 |
| s38 | 18/18 | oD1 | 24/24 | tD1 | 36/36 |
| arD1 | 14/14 | oD1b | 6/6 | tD2 | 39/39 |
| arD2 | 11/11 | oD1e | 5/5 | tD3 | 57/57 |
| pwD1 | 12/12 | oD1e2 | 6/6 | tD4 | 49/49 |

## Round-32 defect table
Each row was re-observed this round (C201). Full evidence is in `round33D/defects.md` §2.

| status | ids (sid) |
|---|---|
| **FIXED** | R32-D-4, R32-D-7, R32-D-8 (tD3); R32-D-13 (tD2); D31-25, R32-D-14 (tD1); D31-16, R32-D-1 (s38); D31-35, D31-14, D31-22 (tD4); D31-34 (oD1); D26-4 (pwD2); D28-2 (pwD1); D26-40 (aD3) |
| **STILL** | D31-32 (s30); D25-24 (s31); D31-31 with the new garbled «آبانهه» (s35); D31-5 (s36); D26-28, D26-42 (s37); D26-38 [S2], D23-12, D26-30 (s38); D31-3 (arD2); D27-15, D25-16 (pwD2); R32-D-3 [S2], R32-D-10 [S2, worse], D26-50 (dp2); D31-18 (dp3); D31-2 (aD2); R32-D-2 (oD1); D27-27 (oD1f); D31-24, D31-37 (tD1); D31-27 (tD2); D31-11, D31-12 [S2], D31-13 [S2], D30-9 (tD3); D31-20, D31-36, D30-17 (tD4) |
| **CHANGED** | D26-32 (s31, the model's quote is now complete); D26-36 (s32); D26-11 [S2] (pwD1, now bound to the wrong step); D31-10 → worse, now R33-D-14 (tD3); D30-6 → worse, now R33-D-15 (tD3) |
| **NOT REACHED / NOT EXERCISED** (coach path differed; no verdict carried) | R32-D-11, R32-D-12 (s31); D26-2, D31-26 (s34); D25-17 (arD2); D31-17, D31-4 (dp1, dp2); D28-6, R32-D-9 (dp2); D25-16 (aD2); D26-28 (s33, aD3); D26-54, D25-25 (aD4); D31-33 (oD1); R32-D-5, R32-D-6 (tD3) |
| **UNVERIFIED** (not seen this round) | D26-39 (s34); D31-22 (s35); D26-7 (pwD1) |
| **REOPENED-BY-QUARANTINE** | none seen this round |

## New this round
"M" ids are my own runner/coach slips. Root is per §10.2.

**S2, page-decided or verify-failed:**
- R33-D-14 (tD3 p39→40): correcting "table 2 holds 8, not 7" made the page treat the bare «۷» as global. It marked 14 numbers stale across the whole conversation, including the brother's work, and all 5 ledger steps.
- R33-D-15 (tD3 p15→16): reverting 130→120 wiped the genuine stale marks on steps 2 and 4 (from the fabric price 185→195). The ledger then showed «همه درست» with stale numbers.
- R33-D-5 (pwD1 p9→10): the stale list proposed «۴۰ ⇒ ۵۲» for her 40-minute metro datum.
- R33-D-11 (tD1 p30→31): two inconsistent proposals for one quantity (۳M ⇒ ۳٫۶M and ۳۰۰۰ ⇒ ۳۹۶۰). This was also present in round 32 but not booked then.
- R33-D-13 (tD2 p11): «۷۰ درصد کارتن‌ها تا جمعه بسته میشن» (a share of the boxes, not a confidence) was booked as a 70% 🎯 with a due date. The coach had sent no fcast and asked which reading she meant.
- R33-D-2 (s36 [S2], s37 [S3]): start_practice with the coach's pid was bound to the conversation's other problem.
- R33-D-10 (oD1x): sys_fit:false on a kind=fix sheet produced no message and no hold.

**S2, model-missed (runner):**
- R33-D-M10 (dp1–3): no prereq report and no chat_solved.
- R33-D-M12 (oD1): I denied a tool that exists. I also put the gap inside coach_state, so nothing was filed, and still told her «برگه ثبت شد». I confessed at p23.
- R33-D-M3 (s32): the factory station was never opened.
- R33-D-19 (tD4 p31): my plan.text included «شنبه نه، …», and the page booked the negated Saturday as 11 Mehr. It is mixed: model input, plus the page does not skip "X نه".

**S3, page:**
- R33-D-1 (s34): the practice-file topic stayed stale after "۳ ⇐ ۲ months".
- R33-D-3 (s36): her 8 L trial volume was listed as stale.
- R33-D-4 (s37, s38): one report produced both a 📜 past-act row and a session row.
- R33-D-6 (pwD1, aD3): a ledger step was replaced by another sentence.
- R33-D-7 (pwD1): «تأییدِ تو ✓» shown on a ✗ step.
- R33-D-8 (pwD1): «آره، تو 🔭 ثبتش کن» also answered the exam-date question.
- R33-D-9 (oD1e, e2, t, t2, x): gap.step was dropped silently under kind=fix.
- R33-D-12 (tD1): a new message reused a corrected-away datum and got no flag.
- R33-D-16 (tD3): of two past acts, only one was recorded.
- R33-D-17 (tD3): the corrected-away 130 was reused with no flag.
- R33-D-20 (dp3): the pinned goal reads «مجهول هنوز «»».
- R33-D-21 (aD4): a session guess was left without an outcome.
- R33-D-22 (oD1): the quote guard rejected «بی عدد», which is in the page's own message.
- R33-D-24 (oD1u): for a half-related tool the page judged by itself instead of asking her (C2/C20).

**S3, other:**
- R33-D-18 (tD3): step 5 was marked «وابسته به گامِ ۳».
- R33-D-23 (oD1): a stale deferred item remained in Today.
- R33-D-M5 (s35 s13): her message never reached the chat.

**S3, model-missed:** R33-D-M1, M2, M4, M6, M7 (my unescaped \frac), M8, M11, M13, M14, M15. Details are in each scenario's findings.

## F8 arms (all run on purpose; evidence in the findings)
| arm | where | result |
|---|---|---|
| Genuine correction, new wording | tD3 p52 ("حواسم پرت بود… قرارداد… ۲٫۹M"); pwD1 p9 | held. 8.16 → 8.36, and the look-alike embroidery value 2.7M was untouched. pwD1 failed only on its stale list (R33-D-5). |
| Correction across units | tD3 p54 (2.7M ⇒ ۲۸۰۰ هزار) | held, with no closed question (R32-D-7 fixed) |
| | dp2 (10 s ⇒ one minute; 72 km/h ⇒ 25 m/s) | failed (R32-D-3, R32-D-10) |
| Second correction of the same datum | tD3 (2800 ⇒ 2850, 185 ⇒ 190 ⇒ 195), tD1 skirting (160 ⇒ 170 ⇒ 180), dp2 | data held. Proposals wrong for the bags (D31-13) and dp2. |
| Take-back of a CHECKED answer | dp2 («جوابم عوض شد ۲۲۰» then «همون ۲۰۰ درسته») | held, no effect |
| Take-back of a correction | tD3 (8 ⇒ 7) | held |
| | tD3 (130 ⇒ 120) | failed (R33-D-15) |
| Two-number non-correction | dp2 p12; tD3 p56–57 | held |
| Answering a closed question: yes | tD4 «آره، جمعه درسته»; tD2 «آره» | held |
| | tD3a | NOT RUN: the page made no copy-ask, so there was nothing to say yes to |
| Answering a closed question: no | tD2 «نه ببخشید… همون درسته، شد» | held |
| Answering a closed question: third value | tD3 p55 (2.85M) | held as a second correction. No closed question existed. |
| Answering a closed question: ignoring it | tD3c/d, tD4 p18, tD2 | held («پرسشِ تاریخ بی‌جواب ماند») |
| Answering a closed question: unreadable | tD4 «آره، هر دو» to a two-option question | held («نتوانستم بخوانم») |

## NEW-FIELD arms (a)–(f)
| arm | where | result |
|---|---|---|
| (a) forecast with her percent | arD2 p7; tD2 p9–p34; tD4 p19–p40 | held. Text and percent were verbatim. "هر دو" became two items. A revision (70→50, 40→60) updated the same record. |
| (b) question or hypothetical with a percent | tD4 p25 «اگه ۹۰ درصد مطمئن باشم…» | held, nothing booked |
| (b) related family | tD2 p11, a share-percent | failed (R33-D-13) |
| (b) related family | tD2/tD4: past-tense, present-tense and someone else's percent | held, not booked |
| (c) settling an open 🎯 | tD2 p17; tD4 p26, p45, p46 (two verdicts in one message); oD1; pwD2 | held |
| (d) past act with a time word | s34, tD4 p16/p33/p34, tD3 | held, one row each |
| | s37, s38 | failed: duplicated with a session row (R33-D-4) |
| | tD3 p7 | failed: one of two acts dropped (R33-D-16) |
| (e) «نوبتِ دکترِ قلبم افتاد سه‌شنبه‌ی هفته‌ی بعد» | tD4 p35 | held, no «(به‌جای …)» |
| (f) «ماهِ پیش هم رفتم داروخونه…» while the unbooked plan existed | tD4 p34 | held. The plan stayed open in Today; the doneFromHer28 side effect did not occur. |

## Watch list
| item | result |
|---|---|
| C32-2 («ثابت کردم» read as a check) | not triggered this round |
| B32·D18 pinned-goal ask | not seen. In dp3 the pinned goal is garbled (R33-D-20). |
| Staleness C32-5/7/17, A32-8, R32-D-4 | R32-D-4 FIXED. Worse elsewhere: R33-D-14 and R33-D-15 (tD3), R33-D-3 (s36), R33-D-5 (pwD1), R33-D-12 (tD1), R32-D-2 (oD1) |
| A32-2 | not reached |
| Units and scale R32-D-3/10 | STILL (dp2). D31-13 STILL (tD3 bags 10⇒9 and 10⇒10.5). New R33-D-11. |
| «۱۲ آبانه» | not in the group-D kits. The date family behaved well: tD4 weekday/date mismatch was asked; «۲۴ آبان» in the past was asked (tD2). |
| Garbled pinned goal | dp3 (R33-D-20) |

## Questions the page itself asked (from qcount, plus my need/noise classification)
**Total 71 · needed 61 · noise 10** (round 32: 69 / 59 / 10).

Noise, with the page step that raised it:

| sid | noise | step |
|---|---|---|
| s36 | 1 | s23, stale list includes «۸» |
| s38 | 1 | s18, copy-ask after an explicit correction |
| pwD1 | 1 | s30, «۴۰» |
| aD2 | 1 | s11, the date asked twice |
| tD1 | 2 | s7, «۱۸ میلیون»; s73, false 🎯 verdict trigger |
| tD2 | 1 | the 🎯 due date for the share-percent |
| tD3 | 2 | s52, the global «۷»; s57, the brother's 600 plus the false "non-monotone" claim |
| tD4 | 1 | s38, also asked about the negated Saturday |

Every other scenario had noise 0: s30 1/1, s32 2/2, s33 1/1, s34 2/2, s35 4/4, s37 2/2, arD2 4/4, pwD2 1/1, dp2 1/1, dp3 2/2, oD1 2/2. The remaining scenarios asked 0.

## S3-only or clean scenarios
- **Clean (PASS):** arD1, oD1b, oD1g, oD1n, oD1r.
- **S3-only:** s30, s31, s37, arD2, pwD2, aD1, aD2, aD3, aD4, oD1f, oD1u, s33 (INCOMPLETE).

## RUNNER27 compensations
- Defects were booked in every scenario.
- Arms were run on purpose, or marked NOT RUN with the reason.
- An un-run required arm means not PASS.
- **Honest limit:** the 📜 check was not done line by line for all 36 finals. Instead, the page's chat lines were diffed line by line against round 32 for every scenario (`round33D/judge/<sid>.sys.txt`), and final.json was checked for each listed defect.
- **Honest limit:** individual design criteria were not re-graded one by one. They show «—» in the findings rather than carrying round-31 verdicts.

## Housekeeping
- I killed only my own PIDs. All were already exited.
- I removed `round33D/build` (210 MB).
- The playwright profiles were temporary.

## Files
- Per-scenario: `/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round33D/<sid>/{findings.md, j33.json, mail.html, mail.subject.txt, mail.sent, DONE}`
- `/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round33D/defects.md`
- `/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round33D/PARTS.md` (includes «نسبت به دورِ ۳۲»)
- `/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round33D/notes.md` (observation log)
- `/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round33D/judge/` (sys diffs, q counts, fresh.txt, defects.json)
- Tools: `round33D/tools/{mkj33a,mkj33b,mkj33c,mkfind33,syscmp,gr,r32rows}.py`
