# Round 36 fixer «take36» — take-back journal, the accept reader, guess revival (§10.2)

## ▶ RESUME
- **Branch / base:** `fix36-take36` (pushed), worktree `S/wt_take36`, from aaf3d561 (work-branch head, code = 682d62c7 merge35).
- **State: DONE.** Code head 44b58042 (+ test case ab1a9fc0), pushed; every gate in «Numbers» green on it (r28_prior #221/#234 red identically on the base build — pre-existing). Hand-back: `take36_handback.md`.
- **Next (coordinator):** merge with bind36/date36; renumber docs if needed (this branch uses WORKLOG 206 / PROGRESS 203 / §12 141 as FIX36 gave); answer the two ruling requests in the hand-back.
- **If scratch is lost:** base build = `git archive aaf3d561 apps/learning-architecture | tar -x` into a scratch dir + `build.py` there (pass `LLA_FILE=<that dist>`); head = this branch's `build.py`.
- Probe helpers (scratch, not needed to resume): `S/take36/probe.js NAME UPTO [expr.js]`, `S/take36/pstep.py G sid p…` (p number ⇒ fixture step).

## Root (§10.2)
Before the page said «چیزی ثبت نشده بود», asked a closed question, or reopened a judgement, it did not look at provenance it had itself recorded: the 🎯 verdict whose evidence is her quote (s05), the «solved»/check verdict recorded right after her answer in that session (s08), the corrections' journal row of the message a take-back targets (s02), the origin of the proposals she accepted (s01, nB2), the model's `rests` for a refuted guess (s23). Meaning still comes only from the model (`rests`, `what`, `retract`); the page now looks up every record built from the cited message, verifies, and either applies what the model reported or says the plain truth — no new question anywhere (closed questions 58 ⇒ 53 over the 10 replays).

**Regression check first:** the round-35 fixture A_s05 replayed on the round-34 build gives the same «nothing recorded» — A35-4 came from the input (the model's quote and which records the earlier turn made: no chat capture, only a 🎯 verdict), not from a round-35 commit. Same for s08 (the calc line was filed under the other problem, A34-15; the 5&9 problem had no answer text).

## Commits
| Commit | What |
|---|---|
| b618d66d | `tests/r35_pack.js` + `tests/fixtures/r35_tour/` (A_s01 A_s02 A_s05 A_s08 A_tA1 B_nB2 C_pwC1 C_s23 D_arD1 D_s36) |
| 43b15dd1 | family fix (a27, a31, a38, a41) + `tests/test_tour1_r36_take36.js` |
| c68b86f1 | docs: WORKLOG 206, PROGRESS 203, HANDBOOK §12 141, REMOVAL_CANDIDATES `TK36_*`, AUDIT_LOG, experience |
| 2706eee9 | C25-8: the kept refutation is named («… سرِ جایش ماند») instead of «nothing recorded» |
| 668da1bf | R34-D-8: 🧭 no longer reads the take-back row of the statement history as a statement change |
| 1b671b6e | a guess whose own written computation used the edited datum is re-judged (r35_take C25-8 look-alike, 35 ⇒ 30); the TK35_GUESS old-path check needs TK36_GUESS too |
| 44b58042 | a coach guess's own sentence (from its source message, decimals kept whole) is part of its refutation evidence; the journal timestamp `resKey` is not (r25_correction C25-8 look-alike) |
| ab1a9fc0 | r26 bank case C26-37 (✏️ «۳۵ ⇐ ۴۰ دقیقه» reopened the method-refuted time guess) two-sided on `TK36_GUESS` (`q33`) — the FIX36 ruling |

## Per id (test `tests/test_tour1_r36_take36.js`; every id check red on the base build, green on the head)
| Id | Result | Proof (block) |
|---|---|---|
| **A35-4** s05 p30 (regression) | FIXED | `A_s05` 255: «✓ اصلاح شد: 🎯 «جلسهٔ هفتگیِ شنبه ۹ آبان …» (⇐ شد): مدرکِ داوری‌اش همین جمله بود — اصلاحت («۸۰ دقیقه» به‌جای «یک ساعت و نیم») کنارِ مدرک ثبت شد؛ داوری همان ماند (به گزارشِ مربی بر این عدد بنا نبود)»; 🎯 keeps «شد», `judgedBy.corr36` holds the fix; look-alike p31 writes nothing; `TK36_FCEV` two-sided |
| **A35-4** s08 p15 (regression) | FIXED | `A_s08` 181: «حکمِ وارسی … کنار رفت … «حل شد» … کنار رفت» (model rests [solved, verdict], recorded after that message in that session, evidence names ۱۳); 189 (p16 «همون ۱۳ درست بود»): «↩ اصلاحِ «۱۴ دقیقه» را پس گرفتی …», solved + verified restored; `TK36_ANS` two-sided |
| **A35-2** s02 p23 (regression) | FIXED | `A_s02` 236: «این اصلاح انجام نشد: اصلاحِ «۲ تا میله» پیش‌تر هم ثبت نشده بود؛ «سه تا میله» همان‌طور که بود ماند — چیزی عوض نشد.» (no ❓); 237: «آره» books «بارگیری افتاد شنبه ۱۴ آذر»; `TK36_TBNO` two-sided. The M35_TBASK path: the journal confirmed the take-back (`tbPre35`) but the targeted correction had changed nothing, so `undoRun35` returned nothing and the code fell to `cf31` — now that case is the plain line |
| A35-6 tA1 p14 | OPEN (ruling) | the model sent no report at p14 (coach asked «کدام؟»); the page's own take-back reader (`TAKE_BACK` regex) needs `backNow` (no open ask) and a tie «نه» (`tieDrop`) records no `lastRej`. Reading her words past an open ask would be the page deciding. Ruling request below |
| R34-D-8 arD1 arms k/p | FIXED | `D_arD1` 9: «↩ اصلاحِ «۲۸ روز» را پس گرفتی … («سی‌روزه»)», statement back to ۳۰, stale mark withdrawn, `A.liveCorrStale` null (🧭 from the next render: «وارسیِ نتیجه و بازنگری»); look-alike p4 lands; `TK36_NUMW`, `TK36_RT` two-sided |
| C35-10 pwC1 p30 | FIXED | `C_pwC1` 84: «این اصلاح انجام نشد: آن تکه از همین پیامِ تازه نقل شده بود، نه از پیامِ قبلی — چیزی عوض نشد.» — no made-up «۱۰۰ ⇒ ۱۸۰ … ۱۲ ⇒ ۱۸»; look-alike p10 (quote of the earlier message) lands; `TK36_CUR` two-sided. Side effect: her 2.5 ⇒ 3 ha waits for a correct report (the coach gets the refusal reason); the later 6 ⇒ 7 mm proposal is then 100 ⇒ 175 (2.5 ha, correct) |
| **A35-7** s01 p72 (arm o) | FIXED | `A_s01` 363: «✓ پیشنهادِ صفحه را پذیرفتی — «۲۱٫۹۶ میلیون ⇒ ۲۳٫۱۸ میلیون»، «۰٫۳۷ ⇒ ۰٫۳۹»، «۲۲٫۵۷ میلیون ⇒ ۲۳٫۱۸ میلیون»، «۰٫۳۸ ⇒ ۰٫۳۹» …؛ وابسته به همان اصلاح، هنوز کهنه: ۳۰ میلیون ⇒ ۲۹ میلیون.» (all from one correction ⇒ one list; same record+value shown once); `TK36_ACC` two-sided. «همه‌شون» no longer needed there; the answer to a page «کدام؟» (still asked when proposals come from different corrections) is read by the options' values (`accAsk36`) and «هر دو» only for two |
| **B35·D1** nB2 p11/p12 (arm o) | FIXED | `B_nB2` 11: «✓ پیشنهادِ صفحه را پذیرفتی — «۶ میلیون و ۱۵۰ ⇒ ۶ میلیون و ۶۰۰» …» (the «۶» and «۶۰۰» inside the compound amount are not separate numbers); `TK36_ACC` two-sided. R35-ACC: dedupe by origin (`c29` or source message + pair), never by digits |
| **R34-D-5** s36 p5 | FIXED | `D_s36` 6: no «(«تأیید شد») دیگر برقرار نیست» (the «confirmed» came from a41 `guessOwnTest` rule 5 on «… پس ۸ لیتر جوابه؟» — a question — and, after the ✏️, from the same rule on the edited message); the guess takes only its own words («پس ۸ لیتر کمه», not her whole sentence); `TK36_GQ`+`TK36_GSPAN` two-sided |
| **C25-8** s23 p5 / W2 | FIXED | `C_s23` 30: «اصلاحت رسید. سرانجامِ حدسِ «زمان پخت هم ۲.۸ برابر میشه» («رد شد») سرِ جایش ماند — به گزارشِ مربی بر این مقدار بنا نبود؛ …» (model rests []; the refutation came from the same message as «تخم‌مرغم ۸», `byMsg`); `TK36_GUESS` two-sided. Ruling applied: rests without `guess` ⇒ refutation stays; otherwise re-judged only if the refutation evidence holds the old value as a number (۲.۸ ≠ ۸) |
| W2 (dims/diameter edits recompute the method-refuted «۱٫۷۵») | NOT-MINE (stale family) | the proposal for a refuted guess's number comes from the staleness engine's proposal list, not from the guess verdict; the verdict itself now stays |
| A35-5 s08 p16 | FIXED | `A_s08` 189: after the journal take-back, her line «… چون ۹ + ۵ = ۱۴» (every computation ✓) gets no «⟳ کهنه»; `TK36_TBK` two-sided |
| A31-39, R34-D-19, R35-D-30 | NOT ATTEMPTED (stale family) | proposal values / number reading in the staleness engine (R35-D-30: «۵ میلیونه» rewritten as «۵،» — `liveFixVal`/amount rewrite, not the magnitude regex, which accepts «میلیونه») |
| Round-35 FIXED ids | re-checked in the replay | A34-35 (s01 p73 statement back to ۱۸ — unchanged), A34-34 (s01), A33-8 / A_s02 look-alikes, F8 arms: no change outside the target turns (table below) |

## Flags (APP.Q31, default off = new behaviour; REMOVAL_CANDIDATES «Take-back family, round 36»)
`TK36_TBNO`, `TK36_FCEV`, `TK36_ANS`, `TK36_ACC`, `TK36_GUESS`, `TK36_GQ`, `TK36_GSPAN`, `TK36_CUR`, `TK36_NUMW`, `TK36_TBK`, `TK36_RT` — each two-sided in the test.

## Touched outside a27 (minimal, named)
- a38 `A.liveRetract` (ans with no answer text ⇒ rests path), `setAsideDeps` guess gate (`gMeth36`), `accept28` (+ `accAsk36`), `storyFollow26`/`held31` (`base.tb36`), `retractSess` base, `A.liveCorrStale` (🧭).
- a41 `PR.guessOwnTest` (question guess / ✏️-edited guess). a31 🎯 row (correction beside the evidence).

## Replay of the 10 round-35 runs (1740 turns; base = aaf3d561 build with `docs/supervisor/ownership.json`, head = 668da1bf)
`tour1_r31_fullreplay.js diff`: 424 turns changed. After normalising ids/timestamps:
| Class | Runs / turns |
|---|---|
| intended | A_s01 363+ (A35-7 accept line, then carried in the message window), A_s02 236+ (A35-2 line; p24 «آره» booked; the «📅 پرسشِ تاریخ بی‌جواب ماند» line gone), A_s05 255+ (A35-4 🎯 line), A_s08 181+ (A35-4 set-aside, p16 restore, A35-5 no stale), B_nB2 11+ (B35·D1), C_pwC1 84+ (C35-10 refusal), C_s23 30+ (C25-8), D_arD1 9+ (R34-D-8), D_s36 5+ (R34-D-5: no «confirmed» from her question; guess text) |
| side effect | C_pwC1 p31+ the later 6 ⇒ 7 mm correction proposes 100 ⇒ 175 (2.5 ha stays) instead of 100 ⇒ 210, and the «۱۰۰ ⇒ ۱۸۰ … کهنه» accept note disappears (both follow from the refused 3 ha quote); D_arD1 turn 9 the 🧭 DOM snapshot still shows the 28-day note, refreshed at turn 10 («وارسیِ نتیجه و بازنگری») |
| environment | copy-ask ids (`ca1…`, A_s02 97, A_s05 50–104), order of 📜/🎯 rows with equal minute timestamps (A_s01 108, 350, 352), event/session ids and ms timestamps everywhere; A_tA1: 0 real changes |
| unexplained | **0** |
(The first base build lacked `docs/supervisor/ownership.json` — gap-sheet area labels «lla-page» vs «sys-territory» in A_tA1/C_pwC1; rebuilt with it and re-dumped: those diffs vanish.)

## Closed questions to her (distinct page question lines «❓», «این‌جا هم عوض شود؟», «انجام شد؟», «کدام …؟», «درست است؟» over the 10 replays)
**58 ⇒ 53.** Gone: s01 «کدام پیشنهاد…؟» (five equal-digit proposals), s02 «❓ اصلاحِ «۲ تا میله» به «۳ تا میله»؟» and «❓ «آره» ِ تو جوابِ کدام پرسش بود؟», nB2 «کدام پیشنهاد…؟» (asked twice in round 35), pwC1 one «این‌جا هم عوض شود؟» carried by the refused 3 ha line. None added.

## Numbers (gate on 1b671b6e)
| Test | Result |
|---|---|
| test_tour1_r36_take36 | NO ERRORS (25 blocks, 3915 s); base build: every id check red |
| test_tour1_r35_take | NO ERRORS (4432 s) |
| test_tour1_r35_stale35 | NO ERRORS (12 replays) |
| test_tour1_r35_bind35 | NO ERRORS |
| test_tour1_r31_bind_oracle | 373/373 |
| test_tour1_r33_take / r33_stale (16 replays) / r33_fcast / r33_bigint | green |
| test_tour1_r34_disp | 22 blocks green |
| test_tour1_r32_corr (17 runs) / r32_ask / r17_coach / r31_f8_pilot | green |
| docs gate (`test_learning_architecture_handbook.py`, `test_supervisor_ownership.py`) | 14 passed |
| `build.py --check` | in sync |

### Banks (gate2, on 44b58042 + ab1a9fc0)
correction r22–r25, r26 (+ acd: C26-37 «REOPENED-BY-QUARANTINE TK36_GUESS», named, expected; green with the flag), r26–r29 correction banks, r27–r30 correction; arith r25–r31; prior r25, r26, r27, r29, r30, r31; r31_propagate (13), r31_answer; bind_oracle 373/373 — all green.
**r28_prior: 2 fails (bank #221, #234) — the same 2 fail on the base build (aaf3d561) ⇒ pre-existing, not from this branch.**
Re-run on 44b58042: r36 `C_s23`, `D_s36` (+ flags), r35_take `C_s23` (+ TK35_GUESS), r33_take, r33_stale (16 replays), r35_stale35 (12 replays) — green.

