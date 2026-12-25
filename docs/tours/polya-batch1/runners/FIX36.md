# Round-36 fixer cycle (after the round-35 live tour, 26/116, no rise: stop-rule cycle 1 of 2)

Read `runners/FIX33.md` and `runners/FIX35.md` first. Their method, ownership, quarantine, red-first rule, fixtures, RESUME card and hand-back format all apply. Replace «35» with «36» throughout.

**Why this cycle matters:** round 35 did not raise PASS (26 ⇒ 26). If round 36 does not exceed 26, the tour stops and the owner is told. This must NOT make anyone judge leniently. The aim is real fixes at the root, so that long scenarios pass, not green labels.

**Main is blocked** by these round-35 regressions:
- A35-4, A35-2;
- B35·D2, B33·D21;
- R35-D-2;
- C35-9, C35-5, C31-45.

Every one of them must be FIXED, with proof.

**Each defect is fixed at its family root, following §10.2.** Meaning comes from a model-reported, verified field, or from a provenance link the page has already recorded. The page only verifies, and asks one closed question when an irreversible effect is uncertain. It never decides meaning from her words by regex or digit equality.

**Never quarantine away a fix that round 35 confirmed.** Every FIXED id in `reports/round35{A,B,C,D}_handback.md` must stay fixed; re-check them in your replay.

## Base, branches and paths
- **Base:** the work branch head `claude/life-program-flow-diagram-q37jvr`. Its code equals 682d62c7 (merge35).
- **Worktree:** `S/wt_<name>`, on branch `fix36-<name>`.
  - Commit locally, and push your branch after every green step (zero-backtrack rule).
  - Never force-push.
- **Commit messages:** no trailers, no model ids, no session URLs.
- **Never build or run anything in `/home/user/Lifemanager` itself.** Work only in your worktree.
- **Fixtures:** pack the round-35 runs you need into `tests/fixtures/r35_tour/`.
  - Write `tests/r35_pack.js` the way `tests/r34_pack.js` wraps its parent.
  - Read the runs from `T/round35{A,B,C,D}/<sid>/`.
- **Docs numbers:** the work branch ends at WL205 / PR202 / §12 140.

  | fixer | WORKLOG | PROGRESS | §12 row |
  |---|---|---|---|
  | take36 | 206 | 203 | 141 |
  | bind36 | 207 | 204 | 142 |
  | date36 | 208 | 205 | 143 |

  If a number is taken, use the next free one and say so. I renumber at merge.

## The three families

**take36: take-back journal, the accept reader, and guess revival**
- **A35-4 (regression, S2):** the retractApply / journal lookup misses applied corrections, so she is told «چیزی ثبت نشده بود».
  - s05 p30: the 9 Aban session, «یک ساعت و نیم» ⇒ ۸۰ دقیقه.
  - s08 p15: her exact «۹−۵=۴، بعد ۹+۴=۱۳».
  - Find why lookup by provenance fails. The round-34 run applied the same s05 retract.
- **A35-2 (regression):** s02 p23. A take-back of a correction that was never applied got a closed ask beside a date ask, and her «آره» bound to neither. It must be a plain refusal. Check the M35_TBASK path from merge35.
- **A35-6:** tA1 p14. Her take-back of a «نه» that the page had bound to its own ❓ was not seen.
- **R34-D-8:** arD1, arms k and p.
- **C35-10:** a retract.msg that quotes the CURRENT message was accepted, and made-up recomputations were written. This is a verify gap.
- **A35-7 + B35·D1, arm (o):**
  - the accept28 reader asks «کدام پیشنهاد را پذیرفتی؟» over equal-value proposals;
  - «همه‌شون» goes unanswered;
  - «هر دو» is used for five proposals.
  - R35-ACC: decide the dedupe from the provenance of the proposals, not from equal digits.
- **Guess revival:**
  - R34-D-5 (s36): a ✏️ edit rewrites a refuted guess and claims an approval that never happened. Claiming an approval she never gave is a truth failure.
  - C25-8 (s23 p5): an egg-count correction reopened the refuted time guess.
  - W2: C_s23 TK35_GUESS.
  - Ruling: a guess she refuted ON METHOD stays refuted under a datum edit. Only a guess refuted on a number may be re-judged.
- **If time remains:** A35-5 (a true line marked stale), A31-39 (oA1 proposes «۵۴»; the right value is 66), R34-D-19 (arm l proposes a number), R35-D-30 («۵ میلیونه» read as a bare 5).

**bind36: which problem a turn or record belongs to (new model field `prob`)**
- **Add `coach_state.prob` to the coach contract.** It is the id of the problem this turn's data or message belongs to, taken from the problem list the prompt shows.
  - The page verifies that the id exists and is open, or closed when she is reporting on it.
  - It files data, 📜 lines and practice files under that problem.
  - Missing or unverifiable ⇒ the existing behaviour, plus at most one closed «کدام مسئله؟» when the effect is irreversible.
  - Quarantine the word-overlap binding (a45 `importChat` window) behind a flag. Do not delete it.
  - Add the field to the «# گزارشِ وضع» prompt text and to the a26 VIEW_META / AGENTS contract docs where required.
  - Nothing is added to a26 AS.SYS.
- **Ids:**
  - A34-28: 📜 lines of other problems, in oA1/s01.
  - R34-D-15 / dB3: a datum filed under the focus problem.
  - R35-D-1: s30 p6, «کدام؟» with a wrong option list.
  - **R35-D-2 (regression):** a practice file started with the focus pid binds to another problem (s37 p12–13, s30 p9–10). Find the round-35 change that caused it.
  - B34·D11: the 🧭 bar says «حل به نتیجه رسید» for an unsolved problem. The stage must come from verified state, never from words.
  - **C31-45 (reopened):** s25 p18–21. Read the C report for its shape. If it is not a binding issue, hand it to the right family in your hand-back with the root.

**date36: date and plan readers, and recurring plans**
- **B35·D2 (regression, S2):** nB1 p11. «آره.» to «… شنبه ۳۰ آبان — درست است؟», in a message that also states another dated plan, books nothing. The reader is a41 `R.generic && !other.length` / usedYes35.
- **B33·D21 (reopened, S3):** oB1 p26. «اون رو فعلاً ثبت نکن», about the Shiraz offer, closes the dinner-test date ask. «Don't record X» must bind to X by the model's field or by provenance, never to whichever ask is open.
- **C35-9 (regression):** aC3 p42. «ماهِ پیش رفتم بانک» gives «📜 … چیزی پرسیده نمی‌شود» and then «همان «شنبه می‌رم بانک» بود؟». A past report must not be offered a plan whose date is after it.
- **C35-5 (regression):** s22 p25. A ✏️ edit moving a plan to a past day no longer asks «کدام روز؟» and leaves the plan undated.
- **C33-17 residual:** a monthly-plan instalment.
- **R35-REC, recurring plans (gap sheet #101):**
  - Today, «سرِ برج», a weekly class and «every 14 days» become a single day (s01 rent; A33-26 makes a second row).
  - Add a model field for recurrence, e.g. `plan.every` {unit, n} or `plan.monthly_day`, verified against her words.
  - The page shows ONE row with the next occurrence, and asks nothing extra.
- **D31-27:** a 🎯 she gave a deadline for is marked «بی‌موعد» (oD1 p17).
- **D31-36:** a past plan drops off the open list after one unanswered ask (tD4).
- **A35-8:** «↩ خواسته‌ای که گذاشتی برای بعد» appears beside a booked plan.

## Gates for every fixer
Everything in FIX35's gates applies, plus:
- your red-first test `tests/test_tour1_r36_<name>.js`;
- the r35 tests (`r35_take`, `r35_stale35`, `r35_bind35`) stay green;
- the replay of your round-35 runs, with every changed turn classified, and 0 unexplained;
- the closed-question count to her, before ⇒ after. No rise unless every added ask is needed by the person need map.

## Hand-back
- the head commit (pushed);
- a per-id table: FIXED / OPEN / NOT-MINE, with proof;
- flags, numbers, replay classes and question counts;
- what was not run;
- open ruling requests.

Never lower the bar.
