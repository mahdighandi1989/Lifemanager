# Round-31 fixer «answer» — hand-back (C208 arbiter; C221; C222/C202)

Branch `worktree-agent-a07c9a47086391ac4` (BASE31 04e8378e + harness f67ae8c9 + oracle 9ccfbc2a merged first). Head: see the final reply.

## Commits
- dcc9b7cb feat(lla-answer): C208 one arbiter of pending page questions (a47) + C221 stuck report + C222/C202 re-check
- bbf42a4e test(lla-answer): A31-2 checks the booked key plan; experiences + handoff draft
- 8fc680d4 fix(lla-answer): a leading bare sentence («آره درسته. …») is a bare answer — whole-tour diff caught A s03/s05 date asks
- 184a6ac6 docs(lla-answer): WORKLOG 181, PROGRESS 178, handbook §10/§12, AUDIT_LOG
- e9e61c66 fix(lla-answer): prior question asked only when the last turn asked it; model fit report through the arbiter; diag provider read-only
- 9f2a006b fix(lla-answer): «تاریخ» is not another object; verdict question asked = coach line only
- aa912853 fix(lla-answer): the model's fit report is vetoed only when the reply answers another question or quotes another tool
- (final) docs + report

## Root cause (F23) and the fix
Each subsystem bound her short reply to ITS own pending question, blind to the others and to what the reply names.
- `a46_arith.js:ST.arithAnswer` (rounding ask) read a leading «نه» as «گرد نکرده بود» ⇒ B31·D24 S1.
- `a44_route.js:tiePick` read «همون» of «همون برگه» as a pick and ignored the conditional clause; `PRE.sysFit` took a quote inside «اگه …» ⇒ C31-11 S1.
- `a45_story.js:priorReply` accepted every verdict on a whole-message «آره» whatever was asked ⇒ A31-2.
- `a41_practice.js:PR.dateAnswer` (`YES27`) took «ثبتش کن. در یک جمله: …» (registering a problem) as yes to the date ask ⇒ A31-38.
- `a44_route.js:ansNJ30` took the first non-question message after the diagnostic, a stuck report included ⇒ C31-9 (my C186 → C221).
- `a27_tour.js` (rechk26 block) asked the re-check every turn and never saw a re-check inside the correcting message ⇒ A31-40 (C202/C222).

Fix: `src/app/a47_answer.js` — `A.ARB` (API and decision in the handoff note `docs/overhaul/handoff-notes/_pending_tour1_R31_answer_2026-12-18.md`);
consumers gated at their binding step only (a46 wrapped from a47; a44, a45, a27, a41 one named gate each).

## Tests (red on BASE31 ⇒ green)
`apps/learning-architecture/tests/test_tour1_r31_answer.js` — 8 checks, all red on the BASE31 dist (`LLA_FILE`), all green on the branch:
| check | what | BASE31 | branch |
|---|---|---|---|
| unit_readers | bare/lead/stuck/cut on the runners' sentences (+ «آره درسته. اگه ۶ ردیف …», «آره. نمرهٔ آزمون …», «ثبتش کن. در یک جمله …», «فکر کنم ۱۲ باشه», «نمی‌دونم، فکر کنم ۱۲ باشه») | red (no arbiter) | green |
| unit_decide | (a) named «آره، گرد کردم», «آره ۲۴۵ رو گرد کردم», bare «نه»; (b) «نه، گامِ ۲ درسته…» ⇒ none; (c) «اگه گرد کرده باشم…؟» ⇒ none; (d) «آره» with round + settle ⇒ «کدام؟» | red | green |
| S1_B31_D24_B_pwB1 | page replay: the p2 prompt has no «گرد نکرده بود», the rounding ask stays pending | red | green |
| S1_C31_11_C_tC1 | page replay: no «🛎 ابزارِ لازم آمد» after «اگه این به کارم نمیاد…», ❓ «خلاقیت…» stays waiting | red | green |
| C221_C31_9_C_pC2 | p4 prompt never says «پیش‌تر جواب داد («فهم رو ثبت کردم…»)» | red | green |
| C222_A31_40_A_tA1 | the re-check is never the turn question after «۱٫۶ لیتر شد، نه ۲. پس روزی حدودِ ۱۷ دقیقه…» | red (2) | green (0) |
| C202_A31_38_A_oA1 | re-check turn question ≤ 1 + parked line ≤ 1 (look-alike of C222), and «ثبتش کن. در یک جمله…» books no date | red (7 turn questions, booked) | green |
| A31_2_A_s01 | «آره» to the key date ask: prior steps NOT «تأییدِ تو ✓» at that message; the key plan booked (T37 look-alike) | red (both steps ok) | green |

## C206 whole-tour diff (all 112 runs, every turn; only `NONREPRO.json` excluded)
BASE = the harness's BASE31 dump `h31/B1`; NEW = my final dumps (runs touched by the last three fixes re-dumped on the final dist, the rest on 8fc680d4. The later fixes touch only runs with a prior ledger or a fit ask (all re-dumped), the three runs whose reply starts with yes/no and says «تاریخ» (re-dumped), and the diag provider's read-only fix, which removes only an empty pre22 scope — the runs outside the re-dump showed no diff even with it).
`{"runs":112,"turns":8281,"changed":204,"excluded":199}` — 7 runs:
| run | turns | verdict |
|---|---|---|
| C_tC1 | 74–127 | intended (C31-11): no «🛎 ابزارِ لازم آمد … گفتی همان است»; ❓ stays in «امروز» and 🧭 shows «⏸ … منتظرِ برگهٔ #۱۰۲» until her explicit «نه، اون چیزی نیست که می‌خواستم»; the later ⚠️ no longer says «… «رسید» اعلام کرده بودم و نادرست بود» |
| C_tC1t | 74–97 | intended (C31-11, second run); p15 «اون «کارگاهی» همونیه» no longer books the OTHER tool «خلاقیت» (the «کارگاهی» choice itself is loop's C31-12) |
| A_oA1 | 8–128 | intended (A31-38): «تا پنج‌شنبه باید جواب بدم» not booked by «ثبتش کن. در یک جمله: …»; it stays a «📅 … درست است؟» row; after its day it leaves «امروز» — that is D31-22/C211 (dates), handed over |
| B_s19 | 47, 57 | intended (C222): runner probe shows coach key `rechk31self` — «… ۷۴٫۵ بود نه ۷۴. پس ۳٫۵ کیلو کم کردم نه ۴» re-checked itself |
| A_tA1 | 63 | harness artifact: the runner probe prints the page file path; my frozen dist copy's path is not normalised (no page change) |
| C_pC2 | 21, 39 | ORDER: two seeded sample cards created in the same millisecond with random ids (`A.uid`) — flipped in two of my three pC2 dumps |
| D_tD2 | 11–27 | ORDER: two deadlines from one message (same millisecond) in the probe's dossier text — absent in one of my dumps, present in two; «امروز»/dates sets unchanged; the C117 look-alike «زنگ زدم» ⇒ «کدام؟» unchanged |
Side effects found by the diff DURING the work and fixed before hand-back (each re-dumped): the first date veto silenced the reader's «بی‌جواب ماند» bookkeeping (C tC1 14 turns); «آره درسته. اگه ۶ ردیف…» (A s03, F6-119) and «آره. نمرهٔ آزمون…» (A s05) lost their date booking; a false «کدام؟» in B nB1 p11 and D dp2 (the prior question was not asked that turn); B tB1y «نه، این که تاریخِ ابزارهاست» stopped rejecting; the model's by-meaning rejections (C tC1 p13, D oD1u) were vetoed; D s30 got an empty pre22 scope from a provider. None remains.
Look-alikes (C208): A s01 T37 «شنبه نه، یکشنبه» + «آره» — unchanged and the key plan booked (test); T6 «باشه» (A s01, B pwB2) — unchanged turns; D tD2 p27 «زنگ زدم» ⇒ «کدام؟» — unchanged page lines.

## Per-item status
| id | status | proof |
|---|---|---|
| B31·D24 (S1, pwB1 p2) | closed with page proof | test + diff (prompt-only; dump unchanged) |
| C31-11 (S1, tC1 p16, tC1t) | closed with page proof in both runs | test + diff |
| C221 / C31-9 (pC2 p4) | closed with page proof | test |
| C222 / A31-40 (tA1 p10; oA1 p7 look-alike parked) | closed with page proof | tests + B s19 diff |
| A31-2 (s01 p22) | closed with page proof | test |
| A31-38 (oA1 p5) | closed with page proof | test + diff (the ask then vanishes after its day — dates' D31-22) |
| A31-35 | handed to prior (not an arbiter binding; ledger rebuild semantics) | analysis only |
| A31-23 | handed to bind (fix ⇒ ✗ line link; no page question) | analysis only |
| A31-30 | handed to arith (same, remainder line) | analysis only |
| C31-38, C31-41, A31-10, D31-28, B31·D46 | open — forecast's settle reader must call the arbiter (provider ready) | — |
| asker migration | rounding, fit, prior verdict, C202 re-check, diagnostic: on the arbiter; date: «آره» gate only; forecast: provider only | — |

## (c) scenarios / C204 judge / C220
- (c): none assigned to answer (C pC2 is prior's, «with answer»: its C221 half is closed here).
- C204 independent judge: NOT RUN — this session has no tool to launch a fresh agent (no Agent/Task tool); the S1 runs pwB1/tC1/tC1t still hold other owners' ids (B31·D25 prior, B31·D27 bind, C31-12 loop), so they are not «green-ready» anyway.
- C220: C31-9 is from my own ruling C186 (round 30 `ansNJ30`, surface) — confirmed by code: the round-30 rule took «the first non-question message» as the answer; no other commit involved.

## Suite / gates
- Docs gate: `python -m pytest -q tests/test_learning_architecture_handbook.py tests/test_supervisor_ownership.py` — see the final reply.
- Whole page suite once (4-job pool): see the final reply.

## Progress columns
- families closed: F23 (answer binding) for its S1s (B31·D24, C31-11) in every run that showed them (pwB1; tC1, tC1t);
- tail ids closed / assigned: 6 closed (A31-2, A31-38, A31-40, C31-9, + S1s B31·D24, C31-11) / 14 assigned; 3 handed (A31-35, A31-23, A31-30), 5 open with forecast;
- (c) scenarios: 0 / 0; corpus/oracle: n/a for answer;
- side effects found and fixed: 6 (all before hand-back); remaining: 0.

## Not done
- Forecast settle reader not migrated (C31-38, C31-41, A31-10, D31-28, B31·D46) — recipe in the handoff note.
- Dates' full migration (only the «آره/ثبتش کن» gate here); A oA1's unbooked ask vanishing after its day (D31-22/C211).
- A conditional clause is recognised only at the start of a sentence (`hypoCut`); «صبر می‌کنم اگه …» (trailing «اگه») is «نسنجیده».
- No independent C204 judge (no agent-launch tool).
