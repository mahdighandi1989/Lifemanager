# round 36 · group B · hand-back (RUNNER36)

Page: work branch claude/life-program-flow-diagram-q37jvr, code ceb2d851. The branch head moved during the run (c05dacb9, later 427ab8c4). Those commits are docs/checkpoint only, and `git diff ceb2d851 HEAD -- apps frontend` is empty. `build.py --check` reported in sync. dist was stale (Dec 24) and was rebuilt before the first scenario (dist is gitignored; git status clean). I did not edit, commit or push the repo. Ports 9350–9399, one browser at a time, own PIDs only (`round36B/pids.txt`, 41 entries, all dead at the end). Every profile was deleted. E-mails went through Gmail send_message to the owner address only (35 = 34 scenarios + 1 correction for dB2), and the address is in no file.

## 1 · Result
- **PASS 7 / 34** (strict): aB1, aB2f, aB3x, aB3y, s13, s18, tB1x. r35 had the same 7.
- Highest per scenario: PASS 7 · S3 19 · S2 8 · S1 0 (r35: 7 · 20 · 7 · 0).
- Instances: S1 0 · S2 9 · S3 68 (r35: S2 9 · S3 70). Distinct ids: S2 9 · S3 55 (r35: 9 · 53).
- **Stop rule (>26 PASS over all groups): group B adds 7, the same as r35.** The coordinator sums the groups.
- **Main gate (B): BLOCKED.** B35·D2 (must-check) is STILL. It is not FIXED (§5).

## 2 · Length buckets (coach turns = fresh model calls)
| bucket | scen. | PASS | turns | defects | per turn |
|---|---|---|---|---|---|
| ≤9 | 11 | 5 | 59 | 11 | 0.186 (r35 0.169) |
| 10–14 | 10 | 1 | 120 | 23 | 0.192 (r35 0.204) |
| ≥15 | 13 | 1 | 265 | 43 | 0.162 (r35 0.178) |

## 3 · Fresh replies: 444 / 444 (none copied from any ai/rN.txt)
aB2f 1 · aB3x 2 · aB3y 3 · pwB3 3 · s20 5 · s15 6 · s16 6 · s11 6 · s12 9 · aB1 9 · s13 9 · aB4 10 · tB1y 10 · tB1x 11 · bp1 12 · bp2 12 · tB1 12 · s17 13 · aB2 13 · pwB1 13 · s14 14 · aB3 15 · pwB2 15 · s18 16 · bp3 16 · tB1z 16 · dB1 17 · nB3 17 · nB2 18 · s19 19 · nB1 21 · dB2 22 · dB3 29 · oB1 44 (incl. 1 sheet-advisor call).
- dB3 was run twice. On try 1, the harness typed c15 while the edit-save turn still held `AS.send`'s busy guard, so the message was lost. This was a harness race, not the page. I re-ran dB3 from c1 on a fresh profile with one «new» wait step (`round36B/_aborted/dB3_try1`). The 29 counted replies are from the valid run and were written for its prompts.

## 4 · Field audit (34 × fields.tsv, 515 rows; columns expected/sent/verified/effect-ok)
Totals: expected 434 · sent 436 · verified 424 (no 16) · effect-ok 459 (no 56). (r35: 517 rows / sent 427 / verified 418 (7) / effect-ok 474 (42).)
| field | rows | exp | sent | verified/no | effect-ok/no |
|---|---|---|---|---|---|
| result | 64 | 62 | 64 | 64/0 | 60/4 |
| plan (incl. every) | 57 | 57 | 53 | 51/5 | 45/12 |
| retract | 35 | 35 | 35 | 31/4 | 18/17 |
| past | 23 | 22 | 23 | 21/2 | 22/1 |
| guess · register | 22 · 22 | 22 · 16 | 22 · 21 | all | all |
| fcast | 22 | 21 | 21 | 20/1 | 16/6 |
| chat_solved | 20 | 20 | 20 | 20/0 | 19/1 |
| prior | 17 | 17 | 17 | 17/0 | 16/1 |
| fcast_verdict · guess_res · live_new · plan_done · check | 16 · 15 · 14 · 14 · 14 | all | all | all | 16/0 · 15/0 · 14/0 · 13/1 · 13/1 |
| **prob (now in contract)** | 7 | 7 | 5 | 5/0 | 5/2 |
| deadline · deadline_done | 6 · 5 | 6 · 5 | 6 · 4 | 6/0 · 3/2 | 6/0 · 3/2 |
| gap · sys_fit · sys_done · practice_log | 6 · 5 · 3 · 3 | all | all | 5/1 · 5/0 · 2/1 · 3/0 | 6/0 · 4/1 · 1/2 · 2/1 |
| others (taste, birth, prereq, prereq_res, bestQ, start_practice, advisor, go, goal_update, chat_invent, outside, list_*, step, highlight, defer) | 48 | 47 | 48 | 48/0 | 46/2 |
| «-» (turns needing no field) | 70 | 0 | 0 | — | 67/3 |
Coach slips in the field audit (not page defects): dB2 p6/p11 and dB3 p1/p25 sent bare `{"plan":…}` without `"do":"coach_state"` (5 rows, sent=no); dB3 p15 deadline_done used the pre-edit title; nB1 p14 used plan.same on a changed plan; aB2 p10/p11 missed prob; nB2 p15 missed a plan.

## 5 · r35 defects (group B ids and every id carried in r35 B)
| id | verdict (sid p) |
|---|---|
| **B35·D2** (must, S2) | **STILL — CHANGED** nB1 p11. «آره.» to «نصبِ سرامیک — شنبه ۳۰ آبان — درست است؟» in a message that also states another dated plan still does not book. It now adds a closed ask: «❓ «آره…» ِ تو جوابِ کدام پرسش بود؟ ۱) حکم‌های کارِ پیشین… ۲) «نصبِ سرامیک…» — هیچ‌کدام را ثبت نکردم.», plus «📅 پرسشِ تاریخ بی‌جواب ماند». The page's own rule says a lone «آره» answers the newest ask. Function: a41 date-answer reader / M36_SHOWN ambiguity ask. |
| **B33·D21** (must) | **FIXED** oB1 p28. «اون رو فعلاً ثبت نکن» no longer closes the dinner-test date ask, and no «باشد — تاریخی ثبت نشد» line appears. |
| **B35·D1** (must) | **FIXED** nB2 p12 (one value accepted once, no «کدام پیشنهاد؟»). |
| **B35·D3** (must, S2) | **NOT REPRODUCED** nB1 p16. The coach sent the contract-shaped text «کاشی‌ها بشکنن یکی‌دوتا», which booked. r35's long verbatim text was not re-sent, so the fix itself is untested. |
| B34·D11 | **FIXED** nB3 |
| B34·D17 | **FIXED** oB1 p36 (result filed under the problem named by `prob`; arm q) |
| B31·D30 (S2) | **FIXED** tB1z c30 |
| B34·D4 | FIXED (seen again) s14 p9 |
| B27·D14 | **CHANGED** oB1 p37 (still «او مسئله‌ای را نام برد…» for a meta-question; the instruction is now «if clear, don't ask — give prob») |
| B25·D24 | STILL pwB3, s17, aB3 · NOT REPRODUCED bp1, pwB2 |
| B32·D1 | STILL s15 · NOT REPRODUCED bp2 |
| B33·D3 | NOT REPRODUCED nB3 |
| B29·D7 | NOT REPRODUCED nB1 (the plan never booked: B35·D2) |
| B34·D10 | NOT REACHED nB3 |
| B34·D6 | STILL s11 p6 (r35 NR only because the coach had not sent it) |
| B32·D18 (S2) | STILL oB1 p28 (wake goal draft «پنج ⇒ ۴ روز»; dinner goal «دست‌کم ۵ ⇒ ۴ شب» applied; «و ۲ تغییرِ دیگر» unnamed) |
| B28·D9 (S2) | STILL nB1 post (floor dossier shows the shelves «کارِ پیشین» ledger) |
| B31·D9 (S2) · B31·D27 (S2) · B31·D19 (S2) | STILL s11 · pwB1 · bp2 |
| B31·D6 | STILL s20 |
| B34·D1 | STILL s15 p2 |
| B31·D5 | STILL s16, aB3 |
| B31·D3 | STILL s12 p4, aB4 p2 |
| B29·D15 | STILL s12, bp1 |
| B32·D2 | STILL s12, aB2 (named) |
| B31·D13, B27·D6 | STILL s17 |
| B32·D12 (S3) · B34·D5 · B33·D5 · B31·D15 · B27·D4 | STILL s19 |
| B32·D13 (display) | STILL s11, s14, aB2, bp1, nB1 (25), nB2, nB3 |
| B33·D8, B24·D18 | STILL aB2 |
| B32·D3, B32·D5 | STILL aB3 |
| B32·D15 | STILL pwB1 |
| B32·D16, B31·D29 | STILL pwB2 |
| B32·D7, B24·D15 | STILL bp1 |
| B31·D17, B33·D7, B26·D12 | STILL bp2 |
| B32·D10 | STILL bp3 p15 |
| B32·D17 · U59 | STILL tB1 · U59 also tB1y |
| B31·D31 | STILL tB1z |
| B34·D8 · B33·D16 | STILL nB2 (nB1 «۴۸۰ هزاره» garble too) |
| B33·D17 | STILL nB3, nB1 p6 («۲۲ ⇒ ۲۲٫۸۳»; she caught it: 22.91) |
| B31·D41 | STILL nB3 |
| B32·D21 | STILL nB1 post |
| B33·D18 | STILL dB1 p13 |
| B34·D13 · B31·D43 | STILL dB2 p4 · p10 |
| B33·D20 · B34·D14 | STILL dB3 p13 · p15/post (S3 form, as r35) |
| B34·D16 · B31·D34 · B31·D35 · B34·D18 | STILL oB1 |
Totals: FIXED 6 ids (B33·D21, B35·D1, B34·D11, B34·D17, B31·D30, B34·D4) · CHANGED 2 (B35·D2, B27·D14) · NOT REPRODUCED/REACHED 6 · REOPENED-BY-QUARANTINE 0 · rest STILL.

## 6 · NEW REGRESSIONS (block main)
| id | sev | sid p | what | root | function |
|---|---|---|---|---|---|
| (B35·D2, carried) | S2 | nB1 p11 | Same failure as r35, now with one extra closed noise ask «جوابِ کدام پرسش بود؟ … هیچ‌کدام را ثبت نکردم». This is the only behaviour worse than r35 in group B. | page-decided | a41 date-answer reader / M36_SHOWN ambiguity ask |
No other behaviour was worse than in the r35 run. **B36·D6 is withdrawn.** The «کارگر … وسطِ ماه» plan in dB2 p11 was dropped because I sent it without `"do":"coach_state"`; r35 sent it with the do. That was my slip, and a correction e-mail went to the owner.
New ids that are not regressions (the r35 run never reached the same shape):
| id | sev | sid p | what | root | function |
|---|---|---|---|---|---|
| **B36·D3** | S2 | aB3 | recurring «هر شش ماه»: the date roll took it to 1 آبان 1406, then plan_done moved it to 1407, so one occurrence was skipped | page-decided | a41 PR.occDone36 (base = q.when after PR.roll36) |
| **B36·D4** | S2 (nB2) · S3 (nB1 p4) | nB2, nB1 | retract with `rests []` marks unrelated results «دیگر برقرار نیست» (nB2). A retract keyed «ans» withdrew the mind event of a different, correct result («۱۲ میلیون و ۷۰۰») (nB1) | page-decided | retract key «ans» binds the latest result, not msg |
| **B36·D5** | S2 | nB3 (arm s) | refused take-back, then re-sent with the exact quote ⇒ refused again («مقدارِ درست در همین پیام نیامده بود»); a later closed ask, and 28 stays | page-decided | take36 M36_RETRY / retNote re-send path |
| B36·D1 | S3 | s14 p13 (dB3 p15 same shape) | deadline_done for a deadline whose date was never confirmed has no effect and gives no line; «روزش گذشت — انجام شد؟» stays. Caveat: in both, the coach's `what` was not the row's exact text (the contract gives no title for an unconfirmed ask), so the cause is page-decided or a contract gap, not proven | page-decided? | deadline_done reader / Today «روزش گذشت» row |
| B36·D2 | S3 | s19 (arm r) | «هر دوشنبه» pending ask not rolled; the ask lacks the recurrence | page-decided | a41 PR.rollItem36 |
| B36·D7 | S3 | dB3 p4–p14 | register «شما» pass rewrites the preposition «تو» inside her quoted 🎯 text in the coach prompt («شما آزمونِ نمونه‌ی پنجشنبه…»); her view is fine | page-decided | prompt-side register on the fcast list |
| B36·D8 | S3 | oB1 p8 | 🧭 route «مقصد» = her opening meta-question sentence, not the goal (also in r35 p7, never logged) | page-decided | route destination from chat-problem statement |
| B36·D9 | S3 | oB1 p39 | calc reader reads «۱۱ تا ۶» (clock range) as 11×6 = ۶۶ and gives the coach «✗ … حسابِ صفحه: ۶۶» (also in r35 p37, never logged; not shown to her) | page-decided | arith reader: «X تا Y» |

## 7 · Arms
| arm | result |
|---|---|
| **(q)** turn for an earlier problem while a newer one is open, `prob` | **HELD** oB1 p36: the page's focus was dinner; the coach sent prob = بیداری; «شد ۵ روز» sits only under بیداری (B34·D17 FIXED). Also HELD nB2 p14, nB1 p10–p20. Coach missed prob in aB2 p10/p11. |
| **(r)** recurring plan `plan.every` | **PARTIAL.** The rule is kept and shown («🔁 هر ماه، بارِ بعد …» dB1; «🔁 هر روز — قولِ بی‌تاریخ… چطور پیش رفت؟» dB2 ×2; aB3 date roll ✓). **FAILED** aB3 (occurrence skipped, B36·D3, S2) and s19 («هر دوشنبه» ask not rolled, B36·D2). |
| **(s)** refused take-back ⇒ re-send with the fix lands with no question | **FAILED** nB3 (B36·D5, S2) |
| **(t)** seen «روزش گذشت — انجام شد؟» row ⇒ next message counts as asked | **HELD** s19 p14; dB3 (resent-meeting row seen, no second ask) |
| (o) same value accepted twice shown once | HELD nB2 (B35·D1 FIXED) |
| (k)/(p) take-back restores exactly | HELD s14; nB3 B34·D11 FIXED |
| (a)/(b) own % only | HELD widely; silent drop B33·D18 (dB1); B34·D13 (dB2, «مطمئنم» not asked) |
| (c) verdict by her quote, incl. reversal | HELD s19, aB3, nB1, nB2, dB1–dB3, oB1 p29 |
| (d) past, no ask | HELD (s16, s18, s19, nB1, dB1, dB3, oB1) · FAILED s15 (B34·D1) |
| (e) «X نه، Y» | HELD dB1 p4, oB1 p40 |
| (g) new % via {id,p} | HELD s19, nB1, dB1 |
| (h) share-of-outcome % not a 🎯 | HELD nB1 («۷۰ درصد نصب»), nB2 |
| F8 ✏️ one day / to a past day / same day | HELD dB1, dB3 · FAILED dB2 (B31·D43) |
| F8 «زنگ زدم» 2 candidates · «آره، هر دو» · resend | HELD dB2, dB3 · resend FAILED dB3 (B33·D20) |
| «ثبت نکن» about another item | HELD oB1 (B33·D21 FIXED) |

## 8 · Watch list
- **FILTER36 W1** (plan_done with an id naming no open plan): not exercised in B. No coach plan_done carried a dead id. dB3 p13 sent plan.same «pl3» for pl1, and the answer path booked correctly. **W2/W3** are A/C items and did not appear in B.
- **D3 review credit (fix36b):** aB1 unchanged (۲ از ۲). aB4 rose to ۸۰٪ (۳ از ۳); the credit comes from her real review answer (p6, second method). aB2 is ۶۰٪, with one «گیر» event that came from my stuck:true. No credit was invented.
- **dB3:** dates and 🎯 were right and Brier 0.213 is exact. The resend re-ask (B33·D20) and the stale Today row (B34·D14) remain. New B36·D7. The «زنگ زدم — کدام؟» rule was explained without the internal number (r35's coach had leaked «C117»).
- R36 recurring rows: no duplicates, and no false «انجام شد؟» for daily promises.
- Copy asks «این‌جا هم عوض شود؟»: oB1 (B32·D18), s11 ×3, bp2 ×2, s19 ×3.
- Statement garble on correction: nB1 «۴۸۰ هزاره» (B34·D8 family).

## 9 · Questions (page closed asks)
Group r36 **99 / needed 88 / noise 10** (r35: 94 / 85 / 8).
Changed vs r35: aB3 5/5/0 (3/3/0 + one two-part ask; the recurring rows add real asks) · dB2 9/8/1 (10/9/1; the «کارگر» ask missing through my slip) · dB3 11/9/1 (16/14/2) · nB1 5/3/1 (4/4/0; the B35·D2 «کدام پرسش؟» noise) · nB2 1/0/1 (3/0/3; B35·D1 gone) · nB3 1/0/1 (0 + a copy ask) · oB1 3/3/1 (4/3/1) · s18 1/1/0 (0/0/0; card in kit, counting difference). All others are equal.

## 10 · §10.2 roots and page functions (77 instances)
Roots: page-decided 48 · display 20 · verify-failed 9 · model-missed 0 · other 0. One page-decided instance also had my missed prob; one display instance also had my result=check-sentence slip. Both are noted in findings.
Functions: 📜 dossier rows/order/ledger/move-button labels 22 · stale/retract/take-back/provenance 18 · date/plan/recurring reader 12 · guards/consent/confirm lines 5 · 🎯 fcast reader/due 4 · naming/register 3 · sheets/territory/sys_done 3 · arith reader 3 · 🧭 stage bar/route 3 · focus matcher 1 · assistant awareness 1 · other 2.

## 11 · C204 (c)
- Clean (7): aB1, aB2f, aB3x, aB3y, s13, s18, tB1x.
- S3-only (19): aB2, aB4, bp1, bp3, dB1, dB2, dB3, pwB2, pwB3, s12, s14, s15, s16, s17, s19, s20, tB1, tB1y, tB1z. (tB1z moved here from S2: B31·D30 FIXED.)
- With S2 (8): aB3 (B36·D3), bp2 (B31·D19), nB1 (B35·D2, B28·D9), nB2 (B36·D4), nB3 (B36·D5), oB1 (B32·D18), pwB1 (B31·D27), s11 (B31·D9).

## 12 · Notes for the coordinator
- **Must-check outcome B:** B33·D21 FIXED · B35·D1 FIXED · B35·D3 not reproduced (fix untested with r35's long text) · **B35·D2 STILL** ⇒ main stays blocked by group B.
- **My slips (not counted as page defects):** bare `{"plan":…}` actions without do (dB2, dB3) led to the withdrawn B36·D6 and the dB2 correction e-mail; deadline_done with a stale title (dB3 p15); plan.same misuse (nB1 p14); compound two-part questions (oB1 p1/p21); premature «ثبت کردم» claims in early scenarios; result = check sentence (pwB3); missed prob (aB2 p10/p11); missed plan (nB2 p15); superfluous chat_invent (s11).
- **Harness:** `AS.send` drops a message while the edit-save turn is busy (dB3 try 1). Kits that place a say right after a ✏️ save need a wait step.
- Outputs: `round36B/<sid>/{findings.md,fields.tsv,DONE}` ×34 (UTF-8 checked), `round36B/PARTS.md` («نسبت به دورِ ۳۵»), `round36B/defects.md`, `round36B/STATE.md`, `round36B/sent.txt`, this file.
