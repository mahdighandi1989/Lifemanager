# Round-31 fixer «stage» — hand-back (F20 / C209 + tail) — PAUSED by the owner's stop

Branch: `worktree-agent-acea12b889bc6b1ac`. Setup merges done: BASE31 04e8378e (already in base, plus main's 79d95131), harness (renumbered WORKLOG 181 / PROGRESS 178), oracle 9ccfbc2a, prior (182 / 179), arith (183 / 180). Stage takes WORKLOG 184 / PROGRESS 181 / HANDBOOK §12 row 119.

## Commits (stage)
- e8ee648d C209 — stage and outcome only from a checked answer to the recorded unknown (B31·D4/D6/D11, D31-19)
- e3f8f2eb «حل شد» whose verdict her own correction superseded is marked (B26·D31)
- 6768bbc1 check question answered once she checked (D31-17, B24·D15, B31·D22); `chkVerdict` `page31`
- 5a2e9a8e 🧭 destination core (B31·D7, D31-6)
- 0f2dd798 «پس برای هر n …» not generalising (B31·D16); labelled «وارسی: …»
- aafe3c74 her proof / teacher's confirmation is the check of a proved result
- 095043b7 docs (WORKLOG 184, PROGRESS 181, HANDBOOK §10/§12, AUDIT_LOG, handoff note, experiences)
- 8d80a980 her check read in any of her messages of the problem; model-reported answered check question counts
- (this commit) report + resume card + helper tools

## C220 bisect
B s15, s20, s13 and D aD1 on a build of 5c7ce364 (BASE30) from the frozen fixtures give the same wrong stage («اکنون: بازنگری … حل به نتیجه رسید» at s15 T7, s20 T8, s13 T36) and the same «حدس: ۴ تا — رد شد». Round 30 (`chk30`/`page30`, C183 `found30`) did NOT cause F20; roots are round 22–26 lexical cues (`ST.finOf`/`ST.wholeRes`, `guessVerdicts22`).

## Root causes (file:function)
- `a45_story.js:ST.finOf / ST.wholeRes` — «جوابِ کل» from a cue that is not an answer: «حل شد» in «ابهامم هم حل شد», «تموم شد» after «فرضم اینه که …», the unknown's verb inside her QUOTED classroom question, the model's `ph:"b"` alone. Fix: `ST.notAns209`, `ST.unq209`, `ST.roleplay31`, CLOSE25 needs a number (`A.R31_QUARANTINE.close25`).
- `a45_story.js:onState` — a role-play problem («تو شاگرد باش من معلم. مسئله: …») recorded as her unknown. Fix: role-play guard.
- `a44_route.js:A.ROUTE.model` — «حل به نتیجه رسید» with no check. Fix: `chk209` (`ST.checked209`, verdict, look-back form) and «ناتمام — اکتشافی»; superseded-verdict «حل شد» marked (with `a40_dossier.js` state).
- `a27_tour.js:guessVerdicts22` — a guess judged by another problem's result in the same session. Fix: pk scoping + confirm-only from her quoted check.
- `a27_tour.js:chkVerdict` — numeric check message has too few words for C186 overlap ⇒ «شاید». Fix: verbatim model check found in her check message ⇒ verified (`page31`).
- `a27_tour.js:coachLines / liveList`, `a38_live.js:coachCore ok()` — check question asked after her check. Fix: answered when checked.
- `a27_tour.js:genTalk` (B31·D16), `turnSig`/`coachPhase0` (notAns gate), `C.rep.assume` ⇒ `a38 coachCore turn-assume` (B31·D11), B162 line for exploratory (B31·D6), `a45 unkCore30 / qSentence` (B31·D7, D31-6), `a45 ST.planIdea` («… خوبه؟» = asked plan).

## Tests
`apps/learning-architecture/tests/test_tour1_r31_stage.js` — red on the post-setup build (12 F20 + 4 check-question failures), green on 0f2dd798 (all: B_s15, B_s20, B_s13, D_aD1, D_dp1, B_bp1, B_aB4, A_s10, B_aB2f, units). **Not re-run after aafe3c74 / 8d80a980** (see RESUME).

## Tail table
| id | status |
|---|---|
| B31·D4, B31·D6, B31·D11, D31-19 | closed with page proof (replays in the test) |
| B26·D31 | unit-only on real records (oB1 turns 7–53 are NONREPRO) |
| D31-17, B24·D15, B31·D22 | closed with page proof |
| B31·D16 | closed with page proof (bp1 p7) |
| B31·D7 | closed, replay shown (s20 strip) — no assertion in the test yet |
| D31-6 | closed, replay shown (s37 strip «مقصد: قیمت هر من؟») — no assertion yet |
| B28·D13 | open — root found (handoff note) |
| B31·D20, A26-9 | open — attempts withdrawn (no proven page effect / new defect) |
| C22-11, D25-16 | open — نسنجیده (non-numeric guess identity) |
| A23-19, A31-34, B24·D18, B26·D12, C26-30 | not done |

## (c) scenarios
Not yet: the whole-tour replay on the final build is unfinished (RESUME). None is «replayed, ready for the judge» yet. Ids outside stage per handoff note.

## C206 whole-tour diff
BASE dump (post-setup build, all 112 runs) exists only in the scratchpad `stage31/BASE` (complete). NEW dump interrupted (32/112, build 8d80a980). Partial findings: the C209 label change («وارسیِ نتیجه و بازنگری — نتیجه هنوز وارسی نشده») hit runs where she DID check (A aA2, aA3, aA4) — fixed by aafe3c74/8d80a980 for those three; screening of the first 32 NEW runs still shows missed checks in **A pA3 T30** «… دورش رو بریدم و چسبوندم، دقیقاً جور شد» and **D s31 T12/T14** «ثابتش: …» (proof) — these are side effects to fix. Many other `r.x` changes are only the captured-page-text truncation shifting after a longer strip.

## ▶ RESUME (next session starts here)
**Done, with proof:** everything in the commits above; docs gate green at 095043b7 (`pytest tests/test_learning_architecture_handbook.py tests/test_supervisor_ownership.py` 14 passed).
**Half-done:** `a45_story.js` `CHECK209` / `CHECK209B` / `ST.checked209` (check detection used by the 🧭 label and the check-question filters) — needs two more C136 forms from runners' sentences, then a full re-dump.
**Exact next step:**
1. In `a45_story.js`, extend the labelled-check alternative of `CHECK209` with «ثابتش|اثباتش|برهان|اثبات» before «:» (D s31 T12), and add to `CHECK209B`: `(?:ساختم|بریدم|دوختم|چیدم|امتحان\s*کردم|اجرا\s*کردم)[^.!؟?\n]{0,90}?(?:جور|درست)\s*(?:شد|درآمد|درومد|دراومد|بود)` and `(?:دقیقاً|کاملاً)\s*جور\s*(?:شد|درآمد|درومد|دراومد)` (A pA3 T30). Build.
2. Re-run `ONLY=… node tests/test_tour1_r31_stage.js` (all cases) and add assertions for B31·D7 (B_s20 strip «مقصد: تحت چه شرایطی …؟» with no «ولی») and D31-6 (D_s37 «مقصد: قیمت هر من؟»).
3. Re-create BASE if the scratchpad is gone: build commit 6f6df357 (post-setup) into a copy and dump all 112 runs (`stage_tools/dumpall.sh HTML OUTDIR`, two loops forward/reverse; re-dump any run whose dump contains «Target page, context or browser has been closed»). Dump NEW the same way from the final build.
4. `node tests/tour1_r31_fullreplay.js diff BASE NEW --exclude tests/fixtures/r31_tour/NONREPRO.json --json d.json`; `python3 stage_tools/diffsum.py d.json`; `node stage_tools/screen.js NEW` — every run still saying «نتیجه هنوز وارسی نشده» must be a run where she really did not check; fix any miss, re-dump, repeat. List every changed turn as intended / side effect.
5. Whole page suite (pool) + docs gate; update WORKLOG 184's last FINDING line with the diff numbers; fill the (c) table («replayed, ready for the judge»: D s37, aD2, pwD2, aD3; A pA1, aA1, aA2; B bp1, bp3, s18, aB4, s16; C s26).
**Tests/dumps to re-run:** `test_tour1_r31_stage.js`; full 112-run BASE/NEW dumps + diff; whole page suite; docs gate.
