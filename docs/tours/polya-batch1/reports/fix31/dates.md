# FIX31 — dates fixer hand-back (round 31)

Branch `worktree-agent-a72941f9bd351f1fd`. Setup merges: BASE31 04e8378e (already in the branch base), harness
`worktree-agent-a819e533adbd34883`, oracle 9ccfbc2a, prior `worktree-agent-a4aafc75f09c722cc`, arith `worktree-agent-a7c5de5931412636b`,
bind `worktree-agent-ac470e9b198d7f520`, then answer `worktree-agent-a07c9a47086391ac4` (025bf25a, on the coordinator's word). Doc conflicts were
resolved keeping both sides; the WORKLOG/PROGRESS numbers were made sequential only so the docs gate passes (harness 180, arith 181,
answer 182, prior 183, bind 184, supervisor 185, dates **186**; PROGRESS 177–183, dates **183**) — the coordinator renumbers at merge.
The answer merge had brought older copies of the prior/arith HANDBOOK §10 rows (differing only in a WORKLOG cite); the copies were removed.

## C220 bisects (first)
| Regression | Result | Evidence |
|---|---|---|
| A31-32 (A s07 p11, F6-115) | **Not caused by round 30.** | The frozen r31 fixture replayed on BASE30 (5c7ce364) already asks «یکشنبه ۳۰ آبان ۱۴۰۶». Round 30's run held only because the model reported no plan there (R30 fixture `r30_dates/R30A_s07.json` reply 10 has no `plan`). In round 31 the model reported `plan.when = 2026-11-21` (the past 30 Aban) and `PR.planWhen26` read her month-day as next year, which also suppressed the C93 ask of `herDates` (`it.past && it.next29` rule). |
| B31·D39 (B dB3 c15, F6-044) | **Caused by round-30 dates commit d540ae09** (`PR.herDates`, `pc30` colon-framed one-clause rule for F6-037), surfacing through `PR.datePend`, which on an ✏️ turn read every clause of the edited text as new words. | dB3 replayed on pages built from each merge-sequence commit: 5c7ce364 ✓, 75806171 ✓ (026702fc does not load: the known merge conflict fixed by 1d619cf5), 200b75bc (round-30 dates branch head) ✗, 1d619cf5 ✗, 8bcbcf9c ✗; inside the dates branch ae4f8db8 ✓, d540ae09 ✗. |

## Root causes and fixes (a41_practice.js)
- A31-32 — `PR.planWhen26`: a model-reported past date equal to the past occurrence of her month-day ⇒ `{when: ""}`; the C93 ask stays the only ask.
- B31·D39 — `PR.datePend`: on ✏️ only clauses whose text the ✏️ changed are read (`ed27.apply/unapply`).
- B30·D20 — `PR.herDates`: an act clause's weekday that disagrees with the date clause right after it ⇒ one `dis30` «کدام یکی؟» (also when the act clause itself was read, e.g. with «افتاد»).
- C211 (D31-22, C31-48, A oA1 from answer) — `lapse27`, `PR.dateAnswer`, the «امروز» renderer, `PR.dateResolve`: an unanswered ask past its day becomes in place an open undated row «روزش (…) گذشت — انجام شد؟ یا روزِ تازه؟» (`gone31`), rendered the same before any message; «انجام شد» tap; done is checked before «date» (`lapsed27`); its line is written once.
- C212 F6-031 — `putOff31`: «X رو بعداً.» with no day for X ⇒ X's booked day removed (history) and one «کدام روز؟» row. Look-alikes «… بعداً زنگ می‌زنم، همون ⟨روز⟩» and «بعداً بهت می‌گم» unchanged.
- C212 F6-050 — `clauseOk26`: «اولیش ⟨روز⟩» of a course/class named in the sentence with no other owner ⇒ asked; another owner anywhere in the sentence ⇒ nothing (D31-14 at reader level).
- C213 F6-063/F6-042 — `dayless31` (from `PR.datePend` only): «یه روز (هم) باید …» and «باید به X (هم) زنگ بزنم» with no day ⇒ open «کدام روز؟» row; it is a C117 candidate, so «زنگ زدم» with two open calls gets the page's «کدام؟» line. Look-alikes (another person, past habit, hypothetical, narration) record nothing.
- C182 (A31-5, C31-27, D31-35) — `pastActs30` + `relPast31`: «ماهِ پیش/هفتهٔ پیش/پارسال/N روز پیش … رفتم» is a past act: one «📜 کارِ گذشته — ماهِ پیش» line (her words) and it never closes a future plan.
- A31-6 (C203) — `clauseOk26` `fell31` + `PR.datePend`: «X افتاد ⟨روزِ آینده⟩» moves the booked record of the same act («(به‌جای …)»).
- C31-26 — `PR.dateAnswer` free-item branch: a clause naming a new act («فردا بانک.») never answers another act's «کدام روز؟» row (`newObj29`).
- A31-1 — `unL31`: the «بی‌جواب ماند» hint for a «کدام روز؟» row says «خودِ روز را بنویس», not «با «تاریخ درسته» ثبت می‌شود».
- `verbs28` reads the subjunctive after «باید/قراره/میخوام» (C211 lifecycle: «باید بفرستم» closes on «فرستادم»); «تاریخ نه» withdraws on the first reply too (the waiting line offers it).
- **Arbiter migration (C208)** — `PR.dateAnswer` (`arbV31`/`NO25b`): bare «آره/نه» are date answers only when `A.ARB` says so, and never when the arbiter wrote «کدام؟». No reply binder was written; a47 untouched.

## Tests (red on the post-setup BASE ⇒ green)
- `apps/learning-architecture/tests/test_tour1_r31_dates.js` — 33 cases × 7 weekdays, page clock = 10:00 Tehran of the run's own day (no calendar literal), C207 day sequences (days 0/1/3/5). On the post-setup page (BASE = setup merges + answer, without my code; built as `base2_page.html`) the cases A31-32, B31·D39, B30·D20, C211 (4 of 6), F6-031, C182 rel, A31-6 are red; on the branch all 33 green.
- C31-26's synthetic case is **green on BASE too** (it does not reproduce the aC3 p38 state) — the fix is unproven until the aC3 page replay (see RESUME).
- Old suites run ONE AT A TIME on the frozen final page `new4.html`, all green: r31_dates, r30_dates (43), r30_dates_replay (24/24), r29_dates (22), r29_dates_bank (38), r29_dates_replay (19/19), r28_dates (34), r28_dates_bank (47/48; #30 is the pre-existing KNOWN entry), r28_dates_replay (19/19), r27_dates (51), r27_dates_bank (51), r19c_sched, r18_coach, r19_coach, r30_forecast (8), r29_forecast_bank (46).
- Old assertions changed per DECISIONS_R31 C211 (comments in place): R27 bank #109/#125/#141, R27 `D27-22 s35`, R28 bank #46 — only the «the ask disappears» part; the «nothing is booked / not re-asked» parts are unchanged.
- Docs gate: `python -m pytest -q tests/test_learning_architecture_handbook.py tests/test_supervisor_ownership.py` — 14 passed.

## Item status
| Item | Status |
|---|---|
| A31-32 (regression, C220) | closed — unit/page-level synthetic test red⇒green; bisect: not round 30. Page replay of A_s07 pending (RESUME) |
| B31·D39 (regression, C220) | **closed with page proof**: B_dB3 replay on the branch page (`bis/new1.html`) — turn 13 asks only the insurance (BASE31 and 8bcbcf9c showed «فردا بانک — چهارشنبه ۶ آبان»); bisect commit d540ae09 |
| B30·D20 | closed — test red⇒green; dB3 c15/c29 page replay pending |
| C211 / D31-22 / C31-48 / A oA1 | closed at test level (lifecycle red⇒green); page replays of D s32/s35/tD2/tD4, C s22, A oA1 pending |
| C212 F6-031 | closed — test red⇒green; A s01 p48 replay pending |
| C212 F6-050 (+D31-14 look-alike) | closed at reader level (probe + test); dB3 c25 / tD4 p29 replay pending |
| C213 F6-063 / F6-042 | closed — test (page line «کدام؟» naming both calls); tD4 p13 / dB3 c9 replay pending |
| A31-5, C31-27, D31-35 (C182 relative past) | closed — test red⇒green; replays pending |
| A31-6 (C203) | closed — test red⇒green; s01 p54 replay pending |
| A31-1 | changed (hint wording); no dedicated test; s01 p35/p42 replay pending |
| C31-26 | fix written, **unproven** (synthetic case green on BASE) |
| Arbiter migration (C208) | done in `PR.dateAnswer` (bare «آره/نه» gated by `A.ARB`); covered only by the old suites staying green — no dedicated test |
| Open (not touched): A31-4, A31-16, C31-7, C31-19, C31-24, C31-25, C31-28, C31-47, C31-49, B31·D10, B31·D29, B31·D43, B31·D44, B31·D45, D31-2, D31-16, D31-18, D31-32, D31-34, D30-17, model-deadline link by date only | open |
| B31·D34 | handed to forecast (🎯 due reader) |

## C206 whole-tour diff — NOT DONE
The BASE dump (post-setup page `base2_page.html`, jobs 1) was stopped at 17/112 runs by the owner's pause; the NEW dump was not started. No C206 diff result exists yet, so no side-effect list can be claimed. C204: the (c) scenarios D s30, s32, s34, s35, dp3, tD4; B s19, dB1, dB2, dB3 are **not yet replayed** (only dB3 was replayed, for B31·D39).

## Progress columns
- families closed: F6 partly (C211/C212/C213 and both regressions at test level; page proof pending);
- tail ids closed / assigned: 14 closed at test level (1 with page proof) / 28; 1 handed over; 1 unproven;
- (c) scenarios replayed, ready for the judge: 0 / 10 (dB3 partly);
- corpus green / total: not measured (scorer written, needs the two dumps);
- side effects found and fixed: 3 old-suite reds found and fixed before hand-back (R27 D27-22/#109/#125/#141 and R28 #46 per C211; r19 coach rn2 #6 — a done plan got the C211 row ⇒ `lapsed27` now checks «done» before «date»).

## ▶ RESUME (pause requested by the owner, 2026-12-20)
**Done, with proof:** every commit on this branch up to the head; tests and suites listed above, all green on `new4.html` (= the branch page; later commits changed only docs).

**Half-done:** nothing half-written in code. What is missing is the proof work: the C206 dumps and diff, the corpus score and the (c) scenario replays. The C31-26 fix (`PR.dateAnswer` free-item branch, `newObj29` guard) still has no reproducing test.

**Exact next step:**
1. Rebuild the two pages, because the scratchpad may be gone:
   - BASE = commit `5ef39a2c` with `worktree-agent-a07c9a47086391ac4` merged in (src only; take either side for docs), `python apps/learning-architecture/build.py`, copy `dist/learning-architecture.html` to `<scratch>/base2_page.html`;
   - NEW = this branch head, built the same way.
2. `LLA_FILE=<base2_page.html> node apps/learning-architecture/tests/tour1_r31_fullreplay.js dump --out <scratch>/BASE2 --jobs 1`, then the same with the NEW page into `<scratch>/NEW`. They run one after the other, never together. Each takes about 5–8 h at one job on a loaded machine.
3. `node apps/learning-architecture/tests/tour1_r31_fullreplay.js diff <BASE2> <NEW> --exclude apps/learning-architecture/tests/fixtures/r31_tour/NONREPRO.json --report <scratch>/diff.md`. Explain every changed turn as intended or as a side effect; a side effect on a line that was right is fixed first.
4. Corpus: run the scorer on both dumps and compare (`python3 apps/learning-architecture/tests/tour1_r31_dates_score.py DUMPDIR apps/learning-architecture/tests/variants/CORPUS_R31_F6.json OUT.json`; a mechanical shape check per `expected_shape.kind`, with the sentence found in `d.msg` / `r.m`; on the BASE31 dump h31/B1 it gave held 274 · failed 62 · notfound 49 · n/a 18).
5. From the NEW dump, check every item marked «replay pending» above at its run and turn, and fill in the (c) scenario table as «replayed, ready for the judge».
6. Only then take on the open tail ids in the table above.
7. Before the final commit:
   - re-run `test_tour1_r31_dates.js` and the date suites ONE AT A TIME;
   - run the whole page suite once;
   - run the docs gate;
   - update WORKLOG 186 / PROGRESS 183 if anything changes.

**Re-run list:** `test_tour1_r31_dates.js`, the r27–r30 date banks and replays, r18/r19 coach, r19c sched, r29/r30 forecast, then the whole suite.

