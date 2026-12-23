# Round-35 fixer cycle (after the round-34 live tour, 26/112)

Read `runners/FIX33.md` first. Its method, ownership, quarantine, red-first rule, fixtures, RESUME card and hand-back format all apply. Replace «33» with «35» throughout.

This cycle fixes **regressions against round 33**. Main stays blocked until they are fixed.

**Each defect is fixed at its family ROOT, following §10.2.** Meaning comes from a model-reported, verified field, or from a provenance link the page has already recorded. The page itself only verifies, and asks one closed question when an irreversible effect is uncertain. It never decides meaning from her words by regex or digit equality.

**Never quarantine away a fix that round 34 confirmed.** Every FIXED id in `reports/round34{A,B,C,D}_handback.md` must stay fixed. Re-check them in your replay.

## Base, branches and paths
- **Base:** the work branch head `claude/life-program-flow-diagram-q37jvr`. Its code equals a94f8a8b.
- **Worktree:** `S/wt_<name>`, branch `fix35-<name>`. Commit locally only.
- **Commit messages:** no trailers, no model ids, no session URLs.
- **Never build or run anything in `/home/user/Lifemanager` itself.** Work only in your worktree.
- **Fixtures:** pack the round-34 runs you need into `tests/fixtures/r34_tour/`. Use `tests/r33_pack.js` as the model; it is the pack with `ridq`. Write a `tests/r34_pack.js` wrapper the same way `r33_pack.js` wraps `r32_pack.js`. Read the runs from `T/round34{A,B,C,D}/<sid>/`.
- **Docs numbers:**

| fixer | WORKLOG | PROGRESS | HANDBOOK §12 row |
|---|---|---|---|
| stale35 | 202 | 199 | 137 |
| take35 | 203 | 200 | 138 |
| bind35 | 204 | 201 | 139 |

  The work branch ends at WL201 / PR198 / §12 136. The docs gate refuses gaps, so if yours is not the next free number, use the next free one and say so. I renumber at merge.

## The three families

**stale35: staleness propagation and proposals**
- A34-5: s09 stale proposal built with old values.
- A34-13: s08 unrelated numbers marked stale, with 5 wrong proposals.
- A34-33: s01 rent 18⇒18.5 made none of the results built on 18 stale.
- A34-16 (S3).
- B34·D9: nB3 stale row built with the old 25 guests.
- R34-D-13: tD1 proposals use the replaced 10% waste.
- C32-5 / C32-7 / C29-10 / C29-14 / C28-14: wrong dependent proposals.
- A33-16b, A31-33, A33-17, A33-20 (still open).
- Also check: the stale33 rules S33_RX/UNIT/ORD/IMPL/CUR/BACK/DER. Find which rule caused each regression, and fix that rule's root; do not just switch it back.

**take35: take-back and correction-of-a-correction**
- R34-D-11: dp2 accepted a wrong take-back of an answer the page had checked ✓ (200⇒220).
- R34-D-14: correcting a correction returns «چیزی ثبت نشده بود» (tD1 p29, tD3 p15/p55, dp2 p8). R32-D-14 and R32-D-7 are back.
- A34-35: s01 p76 statement 18.5 vs datum 18 after a take-back.
- A33-8: s02 p22.
- C25-8 form 2: a ✏️ edit set aside an unrelated guess verdict.
- A34-34: s01 p72 «دوباره حساب کردم» read as a recheck request.
- B34·D4: s14 stale marks not lifted after a take-back.
- Arm (k) failures in D.

**bind35: binding answers and records to the right plan, problem, tool or record**
- C31-25: «آره، فردا و پس‌فردا» also booked an older unanswered call.
- C33-17: an instalment report closed a monthly plan with no `plan_done`.
- B34·D12: «آزمون رو امروز گرفتم» was matched to the wrong plan's «انجام شد؟».
- B34·D14: a date answer plus `plan.same` was never recorded.
- R34-D-1: an s30 turn was bound to the closed problem.
- R34-D-15 / R34-D-17: a datum or message was bound to the wrong problem.
- A34-28: 📜 lines of other problems were filed under «جلسهٔ هفتگی».
- A34-31: a single «نه» was recorded against a tool she never saw.
- A34-26: a wrong «۵۴» was written into her result «به تأییدِ خودش».
- A34-24: «انجام شد؟» shown beside a `plan_done` the model sent.
- R34-D-10: the second forecast in one message is not booked.
- B34·D3 / C34-8: `goal_update` with «؟» was refused.

## Gates for every fixer
- Your red-first test `tests/test_tour1_r35_<name>.js` (red on base, green on head, two-sided for every flag).
- bind_oracle 373/373.
- r33_fcast, r33_take, r33_stale, r33_bigint, r34_disp, r32_corr.
- The banks your family touches.
- `build.py --check` in sync; docs gate 14.
- The replay of your round-34 runs, with every changed turn classified (intended / side-effect / environment / unexplained), and 0 unexplained.
- The count of closed questions to her, before ⇒ after.

## Hand-back
Head commit; a per-id table (FIXED / OPEN / NOT-MINE, with proof); flags; numbers; replay classes; question counts; what was not run; open ruling requests. Never lower the bar.
