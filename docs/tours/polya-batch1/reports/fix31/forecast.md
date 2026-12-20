# Round-31 fixer «forecast» (F4 🎯) — hand-back (paused by the owner's stop, 2026-12-20)

Branch `worktree-agent-ae15c438618abc9d2`. Merged: BASE31 04e8378e (+ main's supervisor run 79d95131), harness f67ae8c9, oracle 9ccfbc2a,
prior, arith, answer 025bf25a. Ledgers after the merges: WORKLOG harness 180 · arith 181 · answer 182 · prior 183 · supervisor 184 · **forecast 185**;
PROGRESS 177…181 + **forecast 182** (coordinator renumbers at merge).

## C220 — B31·D18 bisect
Frozen bp2 replay on 38ce2710, 8bcbcf9c, e0e26045 (round-29 page), 33f7de9f (round-28 page): none makes a 🎯 or an ask for «هشتاد درصد مطمئنم. راستش …».
**Round 30 did not cause it.** The round-28 «🎯» was B28·D15 (🎯 text = the confidence itself) in another conversation. Root: no reader for a
confidence-only reply to the coach's «پیش‌بینی کن … چقدر مطمئنی؟».

## Root causes and fixes (a41 unless named)
| id | root cause → fix |
|---|---|
| B31·D18 | `apply28`: confidence-only reply to the coach's forecast request ⇒ named outcome 🎯, else «اطمینانِ کدام پیامد؟» (`coach.confAsk31`, answer = next message) |
| A31-7 | `predDue`: «الان N٪» read as due today ⇒ `confNow31` strips the confidence's own time word |
| A31-8, D31-24 | `outcome28`: a sentence with its own confidence, or sharing only the claim's subject, is not an outcome report (`conf31`, `subjOnly31`) |
| A31-9, C30-20 | `read28`: second percent after «،» |
| C31-39, tD4 p38 | `dayConf31`: bare «N درصد» next to the outcome's day is the confidence (C132); «… و ۳۰ درصد برف» ⇒ «جمعه برف میاد» |
| C31-40, D31-36 | `FUT28`: subjunctives («بزنه»…) and «بر/در/ور/وا»می‌ verbs |
| C31-38 | `predVerdict`: «پس شد/نشد» conclusion answers the page's settle ask |
| C31-41 (A31-10) | `predVerdict`: «⟨outcome noun⟩ نه/آره» settles the one 🎯 that names it; several ⇒ «کدام؟» |
| D31-28 | `predVerdict`: «اون داوریِ پیش‌بینیِ X رو قبول ندارم؛ نشد» re-judges that judged 🎯 (also cross-session) + its take-back (`re31`) |
| D31-27 | `score28`: value report of the claim's quantity counts with several 🎯 open |
| A31-29 | `predVerdict`: the last (silent) verdict path now writes its line |
| A31-41, B31·D46 | `datePend`: a 🎯 settled this turn drops out of its pending due ask |
| D31-20 | `PR.predNews31`: every new 🎯 gets «🎯 ثبت شد …» unless a same-turn line already names it |
| A30-14 | `trim31`: 🎯 text without leading data clause, «چون/مگر این‌که…», trailing «هر دو رو» |
| B31·D32 | `apply28`: «X و Y — هر دو رو N٪» ⇒ one 🎯 per listed outcome |
| B31·D33 | `PR.bookPred`: a question is never a 🎯 (🎯 half; the system-question half is surface's) |
| B29·D2 | a40 `addSessEvents`: pred under a chat problem shows in the 📜 of the live problem it became (`STORY.lived26`) |
| D31-38 | a29: Persian decimal point in the sheets/practice Brier |
| tD4 p44 | `verdict28`: copular claim settled by «باز بود / آماده نبود» |
| C208 | settle reader calls `A.ARB.which/known/answers(…,"settle")`; a47 `settle` provider `named()` also accepts the 🎯's own words/numbers (side effect found in A s05 p26 and fixed) |

## Proof
- `tests/test_tour1_r31_forecast.js` — 14 sections with C136 look-alikes; 14/14 red on BASE31 dist ⇒ 14/14 green (also after the answer merge).
- `tests/test_tour1_r31_forecast_replay.js` — page replay of 15 frozen r31 runs (bp2, s01, pwC2, tD1, tD2, tD4, s05, aA4, oA1, nB1, oB1, nB2, dB2,
  aB3, s31): **27 checks red on BASE31 ⇒ all green** on the merged head 3e9ea92a. (Commits a76ab7ed and 31d44a52 came after this run — re-run it.)
- Old banks kept green after a76ab7ed: r28 forecast 12/12, r28 bank 42/42, r29 forecast 12/12, r29 bank 46/46, r30 forecast 8/8, r28/r29/r30
  forecast replays 5/5, 12/12, 6/6, r31 answer 8/8.
- Docs gate (handbook + supervisor ownership): green at 42a34df7.

## Tail table (F4 + tail)
| id | status |
|---|---|
| B31·D18, A31-7, A31-8, A31-9, C30-20, C31-38, C31-39, C31-40, C31-41, D31-20, D31-24, D31-27, D31-28, D31-36, D31-38, A30-14, A31-29, A31-41, B31·D32, B31·D46, B29·D2 | closed with page proof (replay test) |
| B31·D33 | 🎯 half closed with page proof (oB1); system-question half ⇒ surface |
| A31-10 | page now asks «کدام پیش‌بینی؟» between the two «امضا» 🎯 (C208 d) — for the judge |

## (c) scenarios
| scenario | replayed | judge verdict | ids handed over |
|---|---|---|---|
| A s05 | replayed whole (my ids green) — ready for the judge | — (coordinator, C204) | — |
| A aA4 | replayed whole — ready for the judge | — | — |
| D tD2 | replayed whole — ready for the judge | — | D31-22 ⇒ dates |
| B nB1 | replayed whole — ready for the judge | — | B28·D9, B31·D40 ⇒ file; B31·D38 ⇒ propagate; B29·D7 ⇒ file/stage |

## C206 whole-tour diff — NOT finished
BASE dump (dist at 0da7e4c9, after setup merges) reached 104/112 runs; NEW dump (snapshot at a76ab7ed) 17/112. Partial semantic diff of the 15
runs present in both: `forecast_tools/partial_diff_15runs.txt` — every change explained: intended (news lines, fixed ids above); **side effects:**
(1) A s05 p26 «نه، ۷ دیگه حدودِ ۶.۵ نیست» lost its «⇐ نشد» under the arbiter veto ⇒ fixed in 31d44a52; (2) A oA1 «تا پنج‌شنبه باید جواب بدم» no
longer booked — the answer fixer's A31-38 date gate (named in its handoff), not mine; (3) B dB2 «زنگ زدم — کدام؟» candidate order swapped (order only).

## Progress columns
families closed: F4 (a+b in A–D on the replayed runs; c pending the judge) · tail ids closed/assigned: 21 + ½ / 23 · (c) green-ready: 0 judged / 4 ready for the judge ·
corpus/oracle: not run (no F4 corpus named) · side effects found/fixed: 3 found, 1 fixed (mine), 2 not mine (named above).

## Not done (verbatim)
- C206 full diff of all 112 runs on the final head (see RESUME).
- Whole page suite on the final head.
- `coach.confAsk31` is not an a47 provider yet (recipe in the handoff note).
- «۶۰ درصد امتحانم رو قبول میشم» without a day word stays unread («نسنجیده», no ruling).

## ▶ RESUME
**Done (committed):** everything in the tables above; head = this commit. No half-done code: the last code change is 31d44a52 (a47 `settle`
provider `named()`); `git status` clean.
**Exact next step:**
1. `export PATH=/tmp/claude-0/s/967059300564/scratchpad/venv/bin:$PATH; ln -sfn /usr/local/lib/node_modules_global apps/learning-architecture/node_modules`
   (untracked; never commit), `python apps/learning-architecture/build.py`.
2. Re-run `node apps/learning-architecture/tests/test_tour1_r31_forecast.js` and `…/test_tour1_r31_forecast_replay.js` (head after 31d44a52) — expect green.
3. C206: the scratch dumps may be gone. BASE = a worktree at **0da7e4c9** (setup merges) built with build.py; NEW = this head. With
   `forecast_tools/dumpall.sh DIST OUT` (resumable, one run at a time, order in `order.txt`; edit the `S=` path) dump both, then
   `node apps/learning-architecture/tests/tour1_r31_fullreplay.js diff BASE NEW --exclude apps/learning-architecture/tests/fixtures/r31_tour/NONREPRO.json --report …`
   and `python3 forecast_tools/anal.py BASE NEW` (final-state semantic diff). Changes from the answer merge (❓ «کدام پرسش» lines, date/rounding/prior/fit
   asks) are answer's; list every other changed line as intended or side effect; fix side effects and re-dump the affected runs.
4. Whole page suite once, then `python -m pytest -q tests/test_learning_architecture_handbook.py tests/test_supervisor_ownership.py`.
5. Update the WORKLOG (185) entry's last [VERIFY] line and this report with the diff numbers; copy this file to
   `/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/reports/fix31/forecast.md`.
