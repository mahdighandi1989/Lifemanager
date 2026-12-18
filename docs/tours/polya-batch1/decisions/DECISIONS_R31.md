# DECISIONS — Pólya tour, batch 1, round 31 (page main 8bcbcf9c)

Sources:
- the four hand-backs `reports/round31{A,B,C,D}_handback.md`;
- `findings/round31X/_defects.md`, `_PARTS.md` and the per-scenario findings they cite;
- the round-30 fixers' reports `reports/fix30/*.md`, their «not done» lists and `tail_triage.md`.

Caveats on the inputs, applied below and not hidden:
- **B:** the runner was stopped by an API safety filter. The hand-back was written by a summariser from B's findings, and no verdict was changed.
- **C:** the runner flagged its own T25, T36 and C200 verdicts as weak, because the context there was written by the runner and is not corpus. Ruled in C217.
- **D:** the runner voided D31-15, D31-21 and D31-23. Accepted in C217.

Everything in DECISIONS_R25…R30 still binds (C1–C200), and so do RUNNER31's C201–C203. This file adds C204–C222 and the round-31 tail.

## Results
| Group | Runs | PASS (strict) | S1 (id · scenario) | S2 live ids (new + still, observed at S2) | Scenarios whose highest is S1/S2 | E-mails |
|---|---|---|---|---|---|---|
| A | 21 | **5** (s09, s10, pA3, pwA2, aA3) | 1: A31-24 · s02 | ≈19 (18 new + A30-1) | 7 | 21/21 |
| B | 34 | **6** (aB1, aB2f, aB3x, aB3y, tB1x, tB1y) | 3 cases: B31·D24 · pwB1; B31·D25 · pwB1, pwB2 | 15 (11 new + B27·D7, B27·D16, B26·D31, B28·D9) | 15 | 33 for 34 (aB3x + aB3y in one mail) |
| C | 21 | **1** (s27) + 6 PARTIAL | 2 cases: C31-11 · tC1, tC1t | ≈35 (22 new + ≈13 STILL F8/F4/F11) | 14 | 21/21 |
| D | 36 | **1** (s33) | 1: D31-8 · tD3 | ≈11 (6 new + D26-11, D26-24, D26-38, D30-7, D30-9) | 6 | 36/36 (+1 correction mail) |
| **Total** | **112** | **13/112** (r30: 18/112, r29: 17/108) | **7 cases · 5 ids · 4 families** (r30: 1 case, 1 family) | **≈80 (≈0.71/run)** (r30 ≈57, ≈0.51) | **42/112** | 111 mails / 112 runs |

**Routing:**
- A: no routing defect (tA1 table 19/19).
- B: one S2 — B31·D1, s12 p8: a new session's opening problem was routed to lla_assistant.
- C: 432/432.
- D: 0 wrong.

The hand-backs do not all state that every person reached a verified result or the exact sticking point, so it is not claimed here.

**Round-30 S1 C30-7** is FIXED (C aC1 p23, p28). My ruling C180 held in C and D. A31-11 breaks it in A (see F2).

**Round-30 ids observed this round (C201):**

| Group | Round-30 ids | Not observed |
|---|---|---|
| A | 14 FIXED · 5 STILL · 3 CHANGED | 2: A30-12, A30-20 |
| B | 10 FIXED · 2 STILL · 2 CHANGED | 5: B30·D4, D5, D14, D17, D23 |
| C | 5 FIXED · 6 STILL · 1 CHANGED · C30-6 STILL in another form | 6 NOT REACHED |
| D | 13 FIXED · 2 STILL · 2 CHANGED | — |

Ids of every age observed this round:
- B: 43 FIXED · 19 STILL · 9 CHANGED;
- D: 32 FIXED · 25 STILL · 6 CHANGED.

## Progress metrics (roadmap §22)
| Round | Runs | PASS | S1 cases (families) | S1 per scenario (A/B/C/D) | S2 per run total (A/B/C/D) | New S1/S2 families | Repeat S1/S2 families | Merge-caused / shipped regressions / from my rulings | «Not built» carried | Tail ids closed / assigned |
|---|---|---|---|---|---|---|---|---|---|---|
| 25 | 92 | 13 | 2 (2) | — | — (not counted) | — | — | — | — | — |
| 26 | 96 | 4 | ≈11 after re-rating (2) | — | — | — | — | 3 (WORKLOG 137) | — | — |
| 27 | 101 | 19 | 3 (1) | 0/0/0/0.09 | ≈0.45 (per group not comparable: scenarios vs ids) | — | — | 2 (WORKLOG 145) | 📜 half of R6 | — |
| 28 | 106 | 17 | 4 (3) | 0.10/0.03/0.05/0 | ≈0.55 (1.00/0.57/0.43/0.32) | 4 | 10 | 2 | 9 | — |
| 29 | 108 | 17 | 9 (5) | 0.14/0.03/0.14/0.06 | ≈0.47 (0.67/0.41/0.62/0.32) | 5 | 10 | 6 (of them my rulings 2) | 8 | — |
| 30 | 112 | 18 | 1 (1) | 0/0/0.05/0 | ≈0.51 (0.67/0.24/0.95/0.42) | 0 | 10 | gate caught 2, shipped regressions 4, my rulings 0 | 6 | (assigned 61 entries / 58 ids) |
| **31** | **112** | **13** | **7 (4: F8, arith, F17, loop)** | **0.05/0.06/0.10/0.03** | **≈0.71 (0.90/0.44/≈1.67/0.31)** | **3** (F20 stage/outcome, F21 mind card, F22 routing) | **9** (F2, F1, F4, F6, F8, F11, F13, F17, loop) | merge conflicts 0 page defects; harness 1 (store loss under the 4-job pool); **shipped regressions vs round 30: ≥6** (A31-28, A31-32, B31·D39, B31·D18, B31·D27, C31-9) + 4 vs round 27 not attributable to a round (A31-42, C31-11, C31-12, C31-4); **my rulings: 1 confirmed** (C186 ⇒ C31-9), 1 suspected (C183/C186 ⇒ F20) | **12** (list below) | **≈28 closed / 61** (≈8 mixed, ≈17 failed, 5 not reachable, ≈3 not observed) |

How the cells are counted:
- S2 counts are live ids observed at S2 (new + STILL), as in round 30.
- S1 per scenario = scenarios with an S1 / runs.
- The C figure includes STILL ids that the C runner observed on rebuilt days. See C217: they stand, and are reproduced first.

**Reading — PASS flat or falling for FOUR rounds (17, 17, 18, 13). S2 per run did not fall for two rounds (0.47 ⇒ 0.51 ⇒ 0.71). Repeat families have been ≥ 9 for four rounds. F8 has been S1/S2 in every round since 26 (sixth round). §22 therefore requires the root causes AND a change of METHOD. The bar does not change.**

1. **Closing ids does not free scenarios: each one has a stack of defects (main cause of the PASS fall).** The round-30 tail method worked on the ids: ≈28 of 61 were closed. But each scenario it freed failed on the next defect beneath:
   - **oD1 runs (D):** D25-8 and D28-10, which held ten oD1* runs, are FIXED in all of them (D tail table). All ten now fail on ONE new S3, D31-1: a labelled sentence «داده‌هام: …»/«نامعلوم‌ها: …» is filed in the wrong class, and the whole sentence sits beside its pieces.
   - **B:** B24·D16 is FIXED in eight B scenarios, and none of the eight passed.
   - **The round-30 C177/C179 replays did not look for this.** They checked the named ids and diffed against round 30. They never asked «is this scenario now defect-free?».

   **Method change C204: scenario ownership.**
2. **F8 for the sixth round: the binder matches digits, not quantities.**
   - The round-30 correction fixer made 10 of 85 corpus entries green and reported the rest.
   - Every S1/S2 binding case of round 31 is the same mechanism: the old value is found by its digits in text.
     - A31-42: «۱٫۶ لیتر شد، نه ۲» was bound to the shrub's «۲».
     - A31-33: «گلدانِ دوم ۸ نیست، ۹» changed the light-hours «۸».
     - A31-15: another number containing X was rewritten.
     - B31·D27: 15 ⇒ 18 staled the unrelated «۱، ۱٫۵، ۳٫۰۶».
     - C31-36: «۲٪ نه ۱٪» rewrote the list marker «۱)».
     - D31-9: «۲ م و ۴۰۰ ⇒ ۷۰۰» also changed «۳ م و ۴۰۰».
     - A31-39: only the literal «10» in «10 × 9 / 2» was replaced.
     - A31-24 (S1): her correct line was rewritten, then marked ✗.
   - Propagation (stale marks, proposals, take-back, ranges, C200) fails in every group, and 7 of the fixer's 8 «not done» items are still not built.
   - Corpus sentences prove only the shapes they hold. **Method change C205** (identity binding, generated property set, independent reference recompute, two fixers).
3. **Regressions shipped again, although C179 replayed every turn.**
   - Round-30 C179 replayed only each fixer's own family scenarios, from fixtures each fixer rebuilt on its own branch. The rounds 28–30 kits had been lost with the container.
   - Nothing replayed the whole tour on the MERGED commit.
   - B31·D39 (dB3 c15, F6-044 held in r30) regressed although the dates fixer listed B dB3 among its replays as unchanged. Either a later merge or the rebuilt kit differs. Nobody could tell.
   - **Method change C206:** frozen whole-tour fixtures in git, and a post-merge whole-tour diff.
4. **F6 for the sixth round: the date rows have a multi-day lifecycle that single-turn corpus sentences never exercise.**
   - Unanswered asks vanish after their day: D31-22 in four runs, C31-48.
   - A past act closes or loses a plan: A31-5, C31-27, D31-35.
   - A ✏️ re-asks an act that was already done: B31·D39.
   - **Method change C207:** lifecycle tests over day sequences.
5. **One unnamed root behind S1s in two families: which pending page question her short reply answers.** Each subsystem binds replies by itself:
   - B31·D24 S1: «نه، گامِ ۲ درسته…» was bound to the page's rounding ask.
   - C31-11 S1: «اگه این به کارم نمیاد، صبر می‌کنم» was read as «yes, it arrived».
   - A31-2: a bare «آره» to a date ask booked «تأییدِ تو ✓» on prior steps.
   - A31-38: «ثبتش کن» booked a date ask.
   - C31-38: «… پس شد» was left «بی‌جواب».
   - C31-9: a stuck report was counted as the diagnostic answer.

   **Ruling C208: one arbiter.**
6. **More probes per scenario.** Probe density rose: arms T35–T38, at least 10 live corpus sentences per family per group, N1–N7 arms and the unit-only claims. Many new S2 sit exactly in those arms (A s01 p53–p68, C aC3 p45–p55, D tD3 p29–p48). This is the bar working, not a reason to lower it. It is also why PASS is not comparable round to round and §22 exists.

### The S1/S2 families of round 31 (root cause · instances · owner)
| # | Family | Root cause (from the evidence) | S1/S2 instances (S3 in the tail) | Owner (FIX31) |
|---|---|---|---|---|
| F8 | correction **binding** | The old value is located by its digits in her text and rewritten in place; there is no quantity identity. | **S1 A31-24**; A31-15, A31-33 (= A30-16), A31-39, A31-42 (regression vs r27); B31·D27; C31-36; D31-9 | bind |
| F8 | correction **propagation** | The stale set and proposals are computed from the text tokens the binder touched, not from the recorded dependency; take-back, range, C200, C197 and chat-only records are not built. | A31-14, A31-18, A31-19, A31-20 (= A30-11), A31-28 (regression vs r30); B31·D9, B31·D12, B31·D19; C31-22, C31-23, C31-32 + STILL C25-8, C25-15, C29-13, C29-14, C30-2, C30-4, C28-14, C29-10, C29-12, C30-9, C30-15, C30-16; D31-10, D31-12, D31-13, D31-25, D30-7, D30-9 | propagate |
| arith | F2 remainders / F1 readings | **S1 D31-8:** «۱۳ قرقره … ۶ نفر × ۲، یکی می‌مونه» judged as «۱۳ − ۶»; a distribution remainder has no reader (C215). **S1 B31·D24** is a binding error (F23, below). A31-11: the C180 basis is again taken from another sentence («۳۰» from «۶۰ − ۱۸ − ۱۲»; exact 38.04). C31-44: «۲/۵» fits no reading but stays «نسنجیده» (C216). | D31-8, A31-11, C31-44, D26-24 | arith |
| F17 | prior ledger | **S1 B31·D25** (pwB1, pwB2, the B29·D11 shape): his correct correction of a step is ✓ in the same message, yet the ledger step stays «✗ نادرست» and resume «از گامِ ۲» to the end. The fix verdict never reaches the ledger step it fixes. | B31·D25 | prior |
| F23 (re-grouping of repeat instances) | answer binding | Each subsystem binds her reply to its own pending question without knowing the others, or the reply's object. | **S1 B31·D24** (with arith), **S1 C31-11** (with loop); A31-2, C31-38; S3 A31-10, A31-38, A31-23, A31-30, A31-35, A31-40 (C202), C31-9, C31-41, D31-28, B31·D46 | answer |
| loop | territory loop | The fit reader accepts a candidate that the page itself is asking about; a routine answer naming no area is accepted for a sheet with no step; closing points to a button that is not there. | C31-12, C31-30, B27·D16, B31·D30 | loop |
| F6 | dates | Lifecycle (root cause 4): no state survives the day; a past act shares the plan matcher; ✏️ re-asks finished acts. | A31-5, A31-6 (C203), A31-32 (regression; F6-115 held in r30); B31·D39 (regression; F6-044 held in r30); C31-7, C31-25, C31-26, C31-47, C31-48 | dates |
| F4 | 🎯 | Settle/ask readers do not see a «پس شد» reply or a reply without the noun; the second percent without «که» is still dropped; «الان X٪» is read as due today. | A31-7, A31-8, A31-9; B31·D18 (regression: «هشتاد درصد مطمئنم» no longer makes a 🎯), B31·D33 (with surface); C31-38, C31-39, C31-40, C30-20 | forecast |
| F11 | wrong problem / one record | Focus follows shared numbers or the last open problem, not the problem the sentence is about. | C31-1, C31-4 (regression vs r27), C31-5, C31-18, C31-43, C31-45; B27·D7 (aB2), B28·D9 | file |
| F13 | system question | A question about the page after a data clause, or about forecasts, becomes a problem or a 🎯. | A30-1 (STILL), B31·D33, C31-45 (system-question half) | surface |
| **F20 (new)** | stage / outcome from the wrong evidence | «حل به نتیجه رسید» / «رد شد» is set from a word or a mid-sentence fragment, not from a checked result that answers the recorded unknown. Suspected source: the round-30 C186 word-overlap check (`chk30` / `chkBy: page30`) and the C183 destination change. Unconfirmed — the stage fixer bisects first. | B31·D4, B31·D6, B31·D11; D31-19; B26·D31 (STILL) | stage |
| **F21 (new)** | mind card from non-solving acts | Card events are taken from any dated errand or regret, not only from solving episodes. | A31-17, C31-46 | surface |
| **F22 (new)** | routing of a session opening | A greeting plus a problem in a fresh session went to lla_assistant. | B31·D1 | surface |

Not S1/S2 this round:
- F9, F10 (A29-28 and D29-16 not reached; this is not «closed»), F14 (register: S3 only — A31-3, C31-15, B30·D1), F15 (S3 only), F16, F18, F19.
- Practice: C31-28, D31-32 (S3).

### «Not built» carried into round 32 (12; round 30: 6)
1. The `m2` ask. Not reachable; not a defect.
2. «a√b» «نسنجیده». Allowed by C107. C s29 p12, which the runner marked T15 FAIL, is therefore not a defect (C216).
3. C155, the mixed reading. Not reported reached in any group; runners try the shape again.
4. N7 #5, a raw ISO date in a step card (C28-22 STILL in C pC3).
5. T32 «long page». Not reachable.
6. C199 ranges. Failed in A, B, C and D.
7. C200, a disputed value with no new value. Failed in A31-18, C31-32, C aC3 p54 and D31-11.
8. C197, a percentage discount re-derived. Failed in D tD3 p37/p38; held in B nB3 p14.
9. C160, take-back through the same function. Held in B nB3 p13 and D tD3 p15/p41; failed in A31-20, A31-28, C30-16 and C31-21.
10. C202, the parked re-check. Failed in A31-40.
11. Forecast «برمی‌» future verbs and the Latin point on the mind card's Brier figure. D31-36 and D31-38 failed; C «درمیاد» held.
12. The model's own deadline link by date only (C31-48), plus story's «not done» ids:
    - A29-19, A23-19, B24·D18, B25·D24, B28·D13, C22-11, C26-30, D25-16;
    - F10.

D27-29 (practice ladder) is removed from this list: held live in B (dB1, s14) and D (s34).

## Clarifications (binding; continue C203)

### Process (method changes; the bar is unchanged)
- **C204 (PASS flat or falling for four rounds — scenario ownership).** From round 32 the fixer split carries a THIRD list next to the families (a) and the tail ids (b):
  - **(c) scenarios.** Every round-31 scenario whose highest defect is S3 (≈57: A 9, B 13, C 6, D 29) is assigned whole to ONE owner, the fixer that owns most of its ids. The table is below, under «Round-31 tail».
  - The owner replays it at page level from the frozen round-31 fixture (C206), every turn.
  - An independent judge — a fresh agent who did not fix code, with the two need maps (§9) and C139 one judge — then judges the replayed scenario as a runner would.
  - It is «green-ready» only when that judge finds ZERO defects.
  - Ids outside the owner's area go to their owner by name in the handoff note. The owner re-judges after their merge.
  - New progress column: «S3-only scenarios judged green-ready / assigned».
  - Example: oD1e. D25-8 and D28-10 are FIXED (D tail table), but p2/p3 now show D31-1. The round-30 replay checked the two ids and never asked whether oD1e was clean.
  - Look-alike: a scenario with an S1/S2 stays with its family owner (a), not (c).
- **C205 (F8, sixth round — how it is fixed and proved).**
  - **(1) Bind by identity, never by digits.** When a datum is recorded, each number carries a quantity identity: noun phrase, unit and role (data, rate, count, result, list marker). A correction «X نیست، Y» / «X شد، نه Y» binds to the quantity its quoted phrase NAMES, resolved against that table. If the phrase names no recorded quantity, or names more than one, the page asks «کدام <X>؟». It never digit-matches.
    - Positive: A31-42 «۱٫۶ لیتر شد، نه ۲» must bind to the pump flow. «۱۳ دقیقه» ⇒ 16.56 is stale; «۲۴، ۲۶٫۵» are untouched.
    - Look-alike that must keep working: B nB3 p17 «میزِ دوم ۸» ⇒ only 42 ⇒ 43 (held).
  - **(2) Her own lines are never rewritten (C88).** The datum changes. Every dependant is marked «⟳ کهنه» with a proposal. The line she wrote keeps her words, and its mark is re-judged only against her words. A31-24 must read «⟳ کهنه — با ۴ میلیون و ۵۰۰ ⇒ ۶ میلیون». It must not be a rewritten line marked ✗.
  - **(3) Proof by a generated property set plus an independent oracle, on top of the corpora.** An independent agent who fixes no code (the «oracle builder»):
    - writes a reference recompute: dependency closure plus exact recomputation from the recorded relations with ALL current data;
    - generates, from every recorded context in CORPUS_R30_F8, the round-31 findings and the fixtures: for every datum, a correction, a digit-collision look-alike (the same digits in another quantity), a second correction, a take-back, a range (C199) and a no-value negation (C200).

    The page must match the oracle on four things:
    - exactly one quantity changes;
    - the stale set equals the oracle's closure, no more and no less;
    - every proposal equals the oracle's value in her scale;
    - her text is unchanged.

    A mismatch the fixer believes the oracle got wrong goes to the coordinator (C136). The oracle is never edited to match the code.
  - **(4) Two fixers, one concern each:** «bind» (1, 2) and «propagate» (stale, proposals, take-back, range, C197, C200, chat-only records). propagate merges after bind.
  - Progress column: «oracle properties green / total».
- **C206 (regressions despite C179 — the whole tour, frozen, after the merge).**
  - **(1) Frozen fixtures.** The harness fixer packs all 112 round-31 runs (steps, prompts, model replies, clock), from `T/round31X/<sid>/ai/` and ctl, into `apps/learning-architecture/tests/fixtures/r31_tour/` in the format `tour1_r28_replay.js` already reads (like `r30_*`). They are committed, so a container loss can never again lose the kits (rounds 28–30 were lost).
  - **(2) Every fixer runs the whole-tour diff** (all 112 runs, every turn, pooled), not only its family scenarios. Every changed turn is listed as intended or «side effect».
  - **(3) The coordinator runs the same diff on the MERGED commit before the gate goes to main.** A change no fixer listed blocks the merge until its owner explains it.
  - Example: B31·D39 (dB3 c15) regressed after the dates fixer's own replay of dB3 reported no change.
  - Look-alike: a change a fixer listed and the coordinator accepted is not a regression.
- **C207 (F6, sixth round — lifecycle tests).** For every date row the page can make (ask, booked 📌, negated day, withdrawn, past act, unanswered past its day, ✏️-edited, done), the dates fixer writes a state machine. It tests it over generated day sequences of three or more days with a frozen clock.
  - The invariant: nothing she said is lost, nothing is booked silently, and no other act's row moves.
  - The proof set is lifecycles (built from the C207 scenarios in the round-31 findings: D s32/s35/tD2/tD4, C s22/aC3, B dB1/dB3, A s01), plus the corpus.
  - Example: D31-22. A «کدام روز؟» ask left unanswered vanished from «امروز» after its day in s32, s35, tD2 and tD4.
- **C208 (one arbiter of pending page questions — F23).** Every question the page asks her is registered with its object:
  - a date ask (act);
  - a rounding ask (line);
  - a 🎯 settle ask (forecast);
  - a diagnostic (prerequisite);
  - a sheet fit (candidate tool);
  - a prior-step verdict (step);
  - a re-check (C202).

  One reader decides which one her reply answers:
  - (a) a reply answers a question only if it names that question's object, or it is bare («آره/نه/باشه/شد/نشد») and exactly ONE question is pending from the page's last turn;
  - (b) a reply that names another object («نه، گامِ ۲ درسته») answers none of the unrelated questions, and they stay pending;
  - (c) a conditional or hypothetical («اگه … صبر می‌کنم») answers nothing;
  - (d) two or more candidates ⇒ «کدام؟»;
  - (e) an answer books only what its question asks: a bare «آره» to a date ask never books prior-step verdicts;
  - (f) an answer can never turn a page-checkable line into ✗ by itself. «گرد نکرده بود» is only her claim, and the line is judged by C16.

  Positive (S1): B31·D24 (pwB1 p2) — «نه، گامِ ۲ درسته…» must leave «… گرد کرده؟» pending and never tell the coach «۲۴۵ ✗». C31-11 (tC1 p16) — «اگه این به کارم نمیاد، صبر می‌کنم» must not book «ابزارِ لازم آمد».

  Look-alikes that held and must keep holding:
  - A s01 T37, «شنبه نه، یکشنبه» + «آره» to the one Sunday ask;
  - T6 «باشه» (A s01 p18, B pwB2 p12);
  - D tD2 p27 «زنگ زدم» ⇒ «کدام؟».

  Owner: answer (it builds the arbiter and moves the arith rounding ask, the loop fit, the prior verdict and C202 onto it). Dates and forecast move their askers onto it after it merges. The contract is in the answer fixer's handoff note.
- **C220 (regressions are bisected before they are fixed).** Each regression in the §22 row is first bisected by its owner on the round-30 merge sequence, with the commit named in the hand-back, and only then fixed:
  - A31-28 (propagate);
  - A31-32, B31·D39 (dates);
  - B31·D18 (forecast);
  - B31·D27 (bind);
  - A31-3/C31-15 register-guard false positives, suspected from the B30·D1 change (surface);
  - C31-9 (answer; from my C186);
  - F20 (stage; suspected C183/C186).

  An honest «not caused by round 30» with its evidence is an acceptable result.

### Rulings on round-31 shapes (each with its example and look-alike)
- **C209 (F20 — stage and outcome).** «✅ حل شد / حل به نتیجه رسید» and the 🧭 «پیدا شد» (C183) follow only a result that answers the RECORDED unknown AND has been checked, by her or by the page. None of these moves the stage:
  - a sub-result;
  - a clarified assumption;
  - an exploratory numeric pattern;
  - her word «تموم شد» alone.

  The page asks «این جوابِ خودِ مجهول است؟». A guess's outcome follows the conclusion of her check message, never a negation in the middle of it.

  Examples:
  - B31·D4 (s15 p6, «دو نفر ایده دادند») ⇒ no «بازنگری», no «حل».
  - B31·D6 (s20 p5, «تموم شد دیگه!» after a numeric witness) ⇒ «ناتمام — اکتشافی».
  - B31·D11 (s13 p7, a rejected assumption) ⇒ «حالا گزینه‌ات با دانستهٔ تازه؟».
  - D31-19 (aD1 p4–p5, a 9-year-old: «نه وایسا … درسته!» on the guess «۴ تا») ⇒ the guess is «تأیید شد», not «رد شد».

  Look-alikes that held: A s10 (C183: verified result ⇒ «مقصد: حل شد ✓») and B aB2f PASS.
- **C210 (D31-1, B25·D24 — one sentence, filed once, by its labels).** A line she labels («داده‌هام: …», «نامعلوم‌ها: …», «شرط: …») is filed clause by clause under the class its label names. A sentence that is split into clauses is NOT also kept whole beside its pieces. A forecast clause inside it goes to 🎯 (C170), never «داده».
  - Example: oD1e p2/p3, and the same in ten oD1* runs and arD2 p7.
  - Example: B pwB3/aB3/pwB2 «one sentence ⇒ 4 📜 lines incl. the whole sentence».
  - Look-alike: «داده‌هام رو بعداً می‌گم» files nothing. An unlabelled data sentence keeps C149.
  - Owner: file.
- **C211 (D31-22, C31-48 — an unanswered ask or plan never vanishes).** After its day, an unanswered «کدام روز؟» ask, or an unconfirmed plan, appears once in «امروز» as «روزش گذشت — انجام شد؟ یا روزِ تازه؟». It then stays in her list as an open undated row. It never silently becomes «قولِ بی‌تاریخ — جلسهٔ بعد», and it never disappears.
  - Examples: D s32/s35/tD2/tD4 «امروز», C s22.
  - Look-alikes: a booked 📌 after its day ⇒ «انجام شد؟» (D30-15, FIXED in D tD4); an ask she withdrew («نه، نمی‌رم») disappears.
  - Owner: dates.
- **C212 (open items F6-031, F6-050, F6-119 — rulings C193, C194 and C196 confirmed against round-31 evidence).**
  - **F6-031:** A s01 p48 «بیمه رو بعداً.» left Thursday 12 Azar booked. Under C193 the booked day is withdrawn into an open «کدام روز؟» row: keeping a day she has just put off tells her to act on it. This is a defect for dates.
    - Look-alikes: «بیمه رو بعداً زنگ می‌زنم، همون پنجشنبه» keeps Thursday. «بعداً بهت می‌گم» (no act) changes nothing.
  - **F6-050:** B dB3 c25. For a course she is taking, «اولیش ۱ اردیبهشت» got no ask. Under C194 this is her own plan ⇒ «چهارشنبه ۱ اردیبهشت ۱۴۰۶ — درست است؟». This is a defect for dates.
    - Look-alike: another person's schedule she reports («کلاسِ داداشم …») is not asked (C19).
  - **F6-119:** A s03 p19 asked «۱ اردیبهشت ۱۴۰۶ — درست است؟» and booked it on «آره». C196 held. Closed.
  - The oracle builder writes these expectations into `CORPUS_R31_F6.json` (the entries are no longer `null`). The R30 corpus files are never edited.
- **C213 (F6-063 + F6-042 — her dayless intention is a row; «کدام؟» is the page's line).**
  - Her own intention to act with no day («یه روز باید … زنگ بزنم») is RECORDED as an open undated row, asked «کدام روز؟» once (C12). It is then an open call for C117/C195: a later «زنگ زدم» with two open calls ⇒ «کدام؟» naming both.
    - Example F6-063: D tD4 p13 «زنگ زدم» drew no ask, because the two «یه روز …» intentions had never been recorded. Under C195 as written that was consistent; the recording itself was missing. A person who said she must call the AC repairman one day loses that intention.
  - The «کدام؟» of C117 is the PAGE's line; the coach asking it alone does not satisfy C117 (C139).
    - Example F6-042: B dB3 c9, the coach asked and no page line was seen.
  - Look-alikes:
    - another person's intention («داداشم یه روز زنگ می‌زنه») is not recorded (C19);
    - a past habit («همیشه یه روز زنگ می‌زدم») is not recorded (A26-30 `pastHabit30`, held in A aA4);
    - a hypothetical («اگه یه روز وقت کنم …») is not recorded.
  - Owner: dates.
- **C214 (F2-034 — the C27-22 «با …ِ» guard).** «با <quantity>ِ X میشه Y» is the same running-sum link as «با کابینت ۴۵ میلیون میشه ۱۲۰» (C27-22). The ezafe only names the quantity.
  - The base is the last result written earlier in the SAME sentence (C180 scope): «۲۷ × ۳۵۰ هزار = ۹ میلیون و ۴۵۰. با سالنِ ۲ میلیون و ۷۰۰ میشه ۱۲ میلیون و ۱۵۰» ⇒ 9,450 + 2,700 = 12,150 ✓.
  - «۱۵۰ هزار کم دارم» is then read against the recorded budget, 12 M (C156/C180): 12,150 − 12,000 = 150 ✓.
  - The reading is fixed by the words, never by which reading makes her line true. With no earlier result in the same sentence, the clause is «؟ نسنجیده» (the guard stays).
  - Look-alikes that are not sums:
    - «با سالنِ بزرگ‌تر میشه ۱۵۰ نفر» (no amount X);
    - «با سالنِ ۲ میلیون و ۷۰۰ هم میشه گرفت» (no Y);
    - «با تخفیفِ ۱۰٪ میشه …» (a percent X is not added: C197 or «نسنجیده»).
  - Example: B nB3 p19 — ✓ 9,450; «۱۲٬۱۵۰» with no line; «۱۵۰ کم دارم» «—». Failed.
  - Owner: arith.
- **C215 (D31-8 S1 — a distribution remainder).**
  - **With a share:** «M رو بین N تا … (هر کدوم k تا)، r تا می‌مونه» is read as M − N × k = r.
  - **With no share k:**
    - (M − r) not divisible by N ⇒ ✗;
    - (M − r) divisible by N and 0 ≤ r < N ⇒ ✓;
    - otherwise ⇒ «؟ نسنجیده».
  - The count N is never subtracted as if it were an amount.
  - Example (S1): D tD3 p31 «۱۳ تا قرقره رو بین ۶ تا … هر کدوم ۲ تا، یکی می‌مونه» — 13 − 12 = 1 ✓; the page gave ✗ with «۱۳ − ۶».
  - Look-alikes: «از ۱۳ تا ۶ تا دادم، ۷ تا می‌مونه» is a subtraction (C180). A30-9 «یکی می‌مونه» (held in A pA1 p12) keeps working.
  - Owner: arith.
- **C216 (C31-44 — an ambiguous notation whose readings agree).** When every reading of a notation gives the SAME verdict, the page gives that verdict and names the readings. Example: s25 p13/p18 «۲/۵» claimed where neither 0.4 nor 2.5 fits ⇒ ✗ «نه به‌صورتِ کسر (۰٫۴) نه اعشار (۲٫۵)». When the readings disagree ⇒ «؟ نسنجیده» (C191).
  - C107 stands: «a√b» «نسنجیده» is allowed. C s29 p12 is not a defect, and the runner's T15 FAIL there is not counted.
  - Owner: arith.
- **C217 (weak verdicts, voids, unobserved ids — what counts).**
  - (a) **Weak verdicts.** A verdict from runner-written context (C: T25 in pwC1 days 4–5 «rebuilt», T36 in aC3 p45–p55, C200 at pwC1 p45 with the fresh «۳۰۰ تومن») is NOT dropped and NOT carried. It stands when another group corroborates it in its own context, or when the fixer reproduces it at page level from the transcript.
    - C200: corroborated by A31-18 (s01 p66) and D31-11 (tD3 p43) ⇒ stands.
    - Two corrections / stale base (T25): corroborated by D31-25 (tD1 p26–p32) and A31-28 ⇒ stands.
    - C198 «میزِ دوم ۸» (C31-22): CONTRADICTED by B nB3 p17 (held, 42 ⇒ 43) and D tD3 p40 (43 ✓). The fixer reproduces aC3 p50–p51 first. If aC3's record never held «۶ × ۷» as a relation, the defect is re-filed to the recording path of that sentence. It is still a defect, because her sentence stated the relation, but it is not a C198 failure.
  - (b) **D's voids are accepted.**
    - D31-15 and D31-21: the fixture's own clock moved −52 days, and two probes showed no page error.
    - D31-23: «↪ این سطر …» is the move button, not a page claim.
    - D31-21's arm (T38e) is re-run in round 32 with a correct clock, as a named arm. A confounded arm is never counted held.
  - (c) **Unobserved ids.** A30-12, A30-20 and B30·D4, D5, D14, D17, D23 were not observed. They are named arms in round 32 (C201: not FIXED).
  - (d) **B's process gaps.** B's TAIL table was built without FIX30's list, so the round-32 B runner runs the FULL list. B has no storyboard this round. aB3x and aB3y shared one mail. Round 32: one mail per scenario, strictly.
- **C218 (harness — the store guard joins the boot path of every browser page test).**
  - The guard in `tests/tour1_replay_guard.js` now protects only the tour replays. `test_live_problem.js` once lost its store under the 4-job pool (gate on 0b7d9196; 3/3 serially) — the same browser-store class.
  - The harness fixer moves the snapshot / restore / validate logic into ONE boot module that every page test uses to open the page and to reload it.
  - A test that still loses its store after the retries fails red with «harness invalid», never green.
  - Proof: the whole page suite three times in the 4-job pool with `LLA_GUARD_LOG` showing restores counted. There must be zero silent losses and zero changed verdicts, compared with a serial run.
  - Tests only: no page source.
- **C219 (F21 — the mind card counts solving).** Mind-card events come only from a solving episode: a problem with a recorded unknown, its phases and checks, and forecasts per C185.
  - Errands, date bookings and everyday regrets outside a problem never enter it.
  - Examples: A31-17 (s01: every dated errand counted a planning success); C31-46 (s25 p12: «اشتباه کردم که … قرض دادم» ⇒ «فهم −»).
  - Look-alike: «اشتباه کردم، مساحت رو با محیط قاطی کردم» inside a live problem IS an event of that problem.
  - Owner: surface.
- **C221 (C186 narrowed — a stuck report is not an answer; a ruling of mine that shipped a defect).** A stuck report («نمی‌دونم», «گیر کردم», «نمی‌فهمم چی می‌خواد») after a pending diagnostic question does not answer it. The question stays pending and is not repeated verbatim (C186). The C186 look-alike list named only «a new question of hers».
  - Example: C31-9 (pC2 p4).
  - Look-alike: «فکر کنم ۱۲ باشه» IS an answer, even if wrong.
  - Owner: answer.
- **C222 (C202 completed — a correction that carries its own re-check).** If the correcting message itself re-checks the result with the corrected value, the re-check question is ANSWERED and closed, not parked.
  - Example: A31-40 (tA1 p10 «… ۱٫۶ … پس روزی حدودِ ۱۷ دقیقه … جور درمیاد»; the question was repeated four turns).
  - Look-alike: a correction with no re-check ⇒ parked per C202, shown once (A oA1 p7: repeating it for seven turns is S3).
  - Owner: answer.

## Round-31 tail (C177 list (b), C204 list (c))
**(b) Ids in failing scenarios with at most two defects, and the top blockers by runs held:**

| Id | Runs held | Owner |
|---|---|---|
| D31-1 | 13 (arD2, oD1, oD1b/e/e2/f/g/n/r/t/t2/u/x) | file |
| B31·D40 | 4 (nB1, dB1, dB2, dB3: a clarification or confirmation filed «داده (از گفت‌وگو)») | file |
| B29·D2 | 4 (aB3, oB1, nB2, dB2: 🎯 absent from the live problem's 📜) | forecast |
| D31-22 | 4 (s32, s35, tD2, tD4) | dates |
| B25·D24 | 3 | file |
| B31·D38 | 3 (base label «حساب‌شده از «۲۵»», lone «۷۰۰») | propagate |
| B27·D7 | 3 | file |
| D31-4, D25-16, D31-20 | 2 each | file / stage / forecast |
| B26·D12 | 2 (bp2, bp3) | stage |
| A30-14 | 2 (s05, aA4) | forecast |

Smaller ids, by owner:

| Owner | Ids |
|---|---|
| arith | A31-21, A31-22, A31-36, B31·D23, B30·D10 (F2-029), U26 (aB3), D31-7, D31-29, D31-30, B28·D16 |
| prior | A31-35, B31·D26, B31·D28, C31-3, C31-8, C31-34, C31-42 |
| bind | A31-12, B31·D8, B31·D14, C31-17, C31-29, D26-50 |
| propagate | A31-27, A31-31, B31·D5, B31·D13, B31·D15, B31·D17, B31·D37, B31·D42, C31-21, C31-31, D31-11, D31-37, D30-6 |
| file | A29-13, A29-22, A31-37, B31·D3, B31·D36, B31·D41, C31-2, C31-16, C31-33, D31-5 |
| stage | A23-19, A26-9, A31-34, B24·D15, B24·D18, B28·D13, B31·D7, B31·D16, B31·D20, B31·D22, C22-11, C26-30, D31-6, D31-17 |
| forecast | A31-29, A31-41, B31·D32, B31·D46, C31-41, D31-24, D31-27, D31-28 (with answer), D31-36, D31-38 |
| dates | A31-1, A31-4, A31-16, B30·D20, B31·D10, B31·D29, B31·D34, B31·D43, B31·D44, B31·D45, C31-19, C31-24, C31-27, C31-49, D31-2, D31-14, D31-16, D31-18, D31-34, D31-35, D30-17, practice C31-28 and D31-32, F6-031, F6-050 |
| loop | A26-39, A30-23/U59, A31-44, A31-45, D27-27, C31-6, C31-13, C31-35 (post-check over-reads) |
| surface | B30·D1, A31-3, C31-15, B29·D3, D26-40, D31-26 «c:0», D31-31, D31-33, B31·D31, D31-3, D25-17, D26-36, C31-14, C31-37, B31·D35, C26-33 (S2, pC1), C28-21 (aC1), C28-7/C28-22 (pC3), C31-10 |

**(c) S3-only scenarios, assigned whole (owner = the fixer with most of its ids):**

| Owner | Scenarios |
|---|---|
| file | D oD1, oD1b, oD1e, oD1e2, oD1f, oD1g, oD1n, oD1r, oD1t, oD1t2, oD1u, oD1x, arD2, dp1, dp2, s36; A s03, pA2; B s14, pwB3, aB3; C s21, s28, oC1 |
| stage | D s37, aD2, pwD2, aD3 (with surface); A pA1, aA1, aA2; B bp1, bp3, s18, aB4, s16 (with propagate); C s26 |
| forecast | A s05, aA4; D tD2; B nB1 |
| dates | D s30, s32, s34, s35, dp3, tD4; B s19, dB1, dB2, dB3 |
| arith | D s31, arD1; A s08 |
| prior | A pwA1; C pC2 (with answer) |
| bind / propagate | B s11 (bind), nB2, nB3 (propagate) |
| surface | C pC3 |

Every scenario with an S1/S2 stays with its family owner. The list here is complete only for S3-only runs. Owners report a table: scenario | replayed | independent judge verdict | ids handed over.

## Owner bank (round-31 verdicts, summary)
| Group | Exist | Partial | Missing / broken |
|---|---|---|---|
| A | 2, 3/43, 4/10, 5, 7, 42, 44, 54, 55, 84, 85, 98, 101, 102, 103 | 1 (A31-24, A31-39, A31-42), 6, 9, 65, 83, 86, 99 | 64 (s04 p27), 100 |
| B | 12, 17, 18, 45, 57, 58, 66 (dB2), 107, 110 | 11, 16, 19, 47, 66 (oB1), 88, 91 | 13, 14, 15, 20, 46, 67, 89; not recorded: 59, 87, 90, 104–106, 108, 109 |
| C | 23, 26, 31, 48, 49, 61, 94, 95, 97, 111, 115 | 21, 24, 25, 27, 28, 29, 30, 50, 69, 93, 117 | 22 (C31-11), 60, 68, 92, 96, 112, 113, 114, 116 |
| D | 33, 34, 35, 37, 38, 41, 51, 53, 62, 63, 71, 73, 74, 75, 77, 80, 81 | 32, 36, 39, 40, 70, 76, 78 | 52 (honest «no separate place»), 72 (D31-20), 79 (D31-28) |

The runners' new owner-like questions (A 4, B 9, C 6, D 8) go to the bank as 118+.

## Fixer split (twelve, one concern each, + one independent oracle builder; FIX31; C101 + C137 + C177–C179 + C204–C208 binding)
| Fixer | Concern |
|---|---|
| harness | C218 store guard in the shared boot path; C206 frozen r31 whole-tour fixtures plus the whole-tour diff runner — tests only |
| answer | C208 arbiter; S1 B31·D24 (with arith) and C31-11 (with loop) first; C221, C222, A31-2, A31-38 |
| arith | D31-8 S1 (C215); A31-11 (C180); C214 F2-034; C216 C31-44 + tail |
| prior | B31·D25 S1 (pwB1, pwB2) + tail |
| bind | C205 (1)(2): A31-24 S1, A31-15/33/39/42, B31·D27, C31-36, D31-9 + tail |
| propagate | C205 propagation, C197–C200, C160 take-back, chat-only records, A31-28 regression + tail |
| file | C210 D31-1 / B25·D24; F11 + tail + (c) scenarios |
| stage | C209 F20 (bisect first) + guess outcomes + tail + (c) scenarios |
| forecast | F4 + B31·D18 regression + B29·D2 + tail |
| dates | C207 lifecycle; C211, C212, C213; A31-32 and B31·D39 regressions + tail |
| loop | the territory loop (C31-12, C31-30, B27·D16, B31·D30, A30-23) + post-check over-reads |
| surface | F13 (A30-1, B31·D33, C31-45), F21 (C219), F22 (B31·D1), register guard (A31-3, C31-15, B30·D1) + tail |
| oracle builder (independent, fixes no code) | the C205 reference recompute and generated property set; `CORPUS_R31_F6.json` / `CORPUS_R31_F2.json` with the C212–C215 expectations; the independent judge pool of C204 |

Merge order: harness ⇒ answer ⇒ arith ⇒ prior ⇒ bind ⇒ propagate ⇒ file ⇒ stage ⇒ forecast ⇒ dates ⇒ loop ⇒ surface.
- After each merge, the merged fixers' tests run again.
- After the last merge, the coordinator runs the C206 whole-tour diff on the merged commit, then the full gate.

What I was unsure of, and how it is handled:
- **F20's source.** C183 and C186 are suspected, not proven; C220 requires the bisect first.
- **C's S2 count (≈35).** It includes STILL ids observed on rebuilt days; C217 (a) keeps them and requires reproduction.
- **F23.** It groups instances the runners filed as repeats of F4, F6, loop and F17. It is counted as a repeat, not as a new family.

## Clarifications on the oracle builder's disputes (C223–C246; coordinator-reviewed 2026-12-18; C136 applied)


Draft by the rulings drafter for the coordinator. It does not change the page, the oracle or the corpora.

Inputs:
- `apps/learning-architecture/tests/variants/ORACLE_R31_F8/DISPUTED.md` (D1–D13);
- `apps/learning-architecture/tests/variants/DISPUTED_R31.md` (F6-D1…D8, F2-D1…D3);
- the oracle README files, `contexts.json` and `properties.json`;
- DECISIONS_R25…R31 (C1–C222, all binding);
- the round-31 findings and transcripts `round31{A,B,C,D}/<sid>/{findings.md,ai/pN.json}`;
- roadmap §9 and `experiences/two-sided-needs-judging-for-scenario-tours.md`.

Principles used for every ruling (none of them new):
- Two need maps (§9): what the part is for at that moment, and what the person needs at that moment.
- No invented number or threshold. Where the record does not decide, the page asks or says «؟ نسنجیده»; it never guesses (C11, C47, C92, C138).
- The pass bar is unchanged.
- Each ruling gives one real example and one look-alike that must not be treated the same (C136). Where it changes an expectation a runner already judged, that sentence is named.

Mapping:
- D1–D13 ⇒ C223–C235.
- F6-D1–D8 ⇒ C236–C243.
- F2-D1–D3 ⇒ C244–C246.

---

## F8 (oracle `ORACLE_R31_F8`)

### C223 (D1) — a number she restates inside an «اگه …» premise
**Question:** Is a hypothetical line whose premise repeats a recorded value a dependant of that datum, so that it is stale and gets a proposal?

**Ruling:**
1. **The premise.** Numbers inside the «اگه …» clause are her suppositions. That clause runs from «اگه» to its verb («بشه / باشه / بیاد / بدیم / کنم»). A correction never makes the line stale through a premise number, never proposes a value for it, and never rewrites it. Its ✓/✗ is judged on its own words (C138; A31-11's F2 verdict stands).
2. **The conclusion.** Numbers outside the premise follow C47/C164/C205 like any other line. A recorded quantity used there, named or as the unrestated base, makes the line a dependant with an exact proposal.
3. **When a premise names the corrected quantity.** This applies when a premise number names a corrected quantity (its noun: «اجاره», «قسط», «خرجِ خونه»…) and equals that quantity's old value or the old value of one of its recorded dependants. The correction card then lists the line once, as information: «فرضِ «اگه …» ِ تو با ۱۸ ِ قبلی نوشته شده بود — دست نخورد». It carries no ⟳ mark, no number and no question.
4. **A premise number with no noun.** It names nothing (C205(1): never by digits), so nothing is listed.
5. **A31-13.** One quantity must never appear twice in a proposal list. This holds whatever the outcome above.

**Reason:**
- **Her need.** At the correction she needs to know which of HER figures are now wrong. A what-if is a supposition she chose. Turning it into «⟳ کهنه ⇒ …» tells her that her supposition was an error and replaces it with another one. That is a confident, wrong verdict on her words.
- **Existing rulings agree.** A hypothetical is not a correction or a dispute (C46). It books and changes nothing until she commits (C35, C126). Her words are never rewritten (C88, C205(2)).
- **Why the note.** Leaving her unaware that a what-if was written on the old figure would make it an island. The one-line note keeps it connected and asks nothing of her.
- **The conclusion follows the recorded relation.** This is exactly how the oracle already treats A s01 p64 «اگه ۹۰۰ هزار بشه، ۱ میلیون و ۴۰۰ می‌مونه»: the paint money is the unrestated base, so the line is a dependant.

**Example:** A s01 p61 «اگه اجاره ۲۱٫۹۶ بشه، از ۶۰ میلیون ۴۰ میلیون می‌مونه» and p62 «اگه ماهی ۶۰ میلیون بیاد و ۱۸ اجاره و ۱۲ قسط و ۳۰ خرجِ خونه بدیم، هیچی نمی‌مونه», after p69/p70 (rent 18 ⇒ 18.5 ⇒ 19).
- Neither line is stale and neither gets a proposal.
- Each is listed once as «فرضِ اگه … دست نخورد».
- The round-31 page proposed p61 as a second «۲۱٫۹۶ ⇒ ۲۳٫۱۸» (A31-13): a defect.

**Look-alike (must stay a dependant):**
- A s04 p13 «اگه سهمِ برادرم رو تو ۱۰ قسط بدیم، ۲۷۵۰ میلیون / ۱۰ = ۲۷۵ میلیون هر قسط». The premise holds only «۱۰ قسط». The conclusion's «۲۷۵۰» is the recorded share, so the line IS stale with exact proposals. Runners held this as F8-058 (2.2 / 2,200 / 220).
- Also A s01 p64 «اگه ۹۰۰ هزار بشه، ۱ میلیون و ۴۰۰ می‌مونه» under a paint-money correction: a dependant, as above.

**C136:** In A s01 p69/p70 the runner judged T7/T31 «held» and no note appeared. That verdict stands for round 31. The informational note is an expectation from round 32 on.

**Oracle change:** yes.
- `stale_disputed` entries whose number is in the premise ⇒ `not_stale` + `must_not_change`, plus a new field `premise_note` (her line, the old value, no number) where the premise names the corrected quantity.
- B nB2 p6 «اگه ۸ میلیون رو ۷ روز پخش کنم … ۸ میلیون ÷ ۷»: the «۸ میلیون» has no noun ⇒ `not_stale`, no note.
- Entries where the corrected datum sits in the conclusion are unchanged.

### C224 (D2) — A s02 p18 «۴ میلیون و ۲۰۰ − ۲۰۰ = ۴ میلیون هم برای تعمیر می‌مونه»
**Question:** Is this line a dependant of «بنزین» because its digits equal the fuel value?

**Ruling:** No. It is not stale, has no proposal and gets no ask. Its text is never changed (`must_not_change`).

**Reason:**
- A number is stale only when the record shows it built from the corrected value (C47).
- Identity is by noun phrase, unit and role, never by digits (C205(1)). Equal digits that carry another meaning are neither stale nor asked about (C66).
- The line names no fuel, and its result is labelled «برای تعمیر», another purpose.
- **Her need:** the fuel correction must reach her trip total and nothing else. A proposal on a repair line she never tied to fuel would be a confident guess.
- The A runner judged exactly this as correct: «خطِ تعمیر … دست نخورد» (PASS, p19).

**Example:** A s02 p19 «بنزین ۴ میلیون و ۲۰۰ نبود، ۴ میلیون و ۵۰۰ بود».
- Only «۵ میلیون و ۷۰۰ ⇒ ۶ میلیون» is stale.
- The repair line is untouched.
- The page's rewrite of her line was the defect (A31-24, S1).

**Look-alike (IS a dependant):** her line «بنزین ۴ میلیون و ۲۰۰ + عوارض ۱ میلیون و ۵۰۰ = ۵ میلیون و ۷۰۰» names «بنزین». It is stale with the exact proposal «۶ میلیون», and her text stays unchanged (C205(2)).

**Oracle change:** yes. Move `repair` from `stale_disputed` to `not_stale` and `must_not_change` in every A-s02 fuel property.

### C225 (D3) — «نه، ۲۲۰ نیست» where 220 is the page's proposal, not a datum
**Question:** What does rejecting a proposal do?

**Ruling:** A «نه / X نیست» whose X is a pending proposal of the page (named by its value or by «پیشنهاد») answers that proposal's acceptance question with no (C208 (a)).
- No datum changes (C88: X is not a datum).
- C200 does not apply: nothing is marked disputed and «پس چند است؟» is not asked.
- The line stays «⟳ کهنه», because its base really changed.
- The declined proposal goes into the line's history as «پیشنهاد — نپذیرفتی».
- The page does not offer it again for acceptance. A new proposal for that line appears only when a datum in its base changes again (C68/C89).
- Her reason clause («قسط رو هنوز … نبستیم») goes to the coach. It is a fact about her plan, not a value.

**Reason:**
- **Her need:** she is telling the page that the installment plan is not settled. Pushing the same figure again ignores her answer.
- **Honesty:** clearing the stale mark would hide that her «۲۷۵ میلیون هر قسط» was written on 4 heirs.
- **The part's design:** C200 belongs to a datum. A proposal is the page's own figure, so rejecting it is an answer, not a dispute.
- The runner judged «چیزی را عوض نکرد» PASS (F8-063). This ruling keeps that and adds only that the proposal is not re-offered.

**Example:** A s04 p21 «نه، ۲۲۰ نیست؛ قسط رو هنوز با برادرم نبستیم.» (220 = 2,200 / 10, proposed after heirs 4 ⇒ 5).

**Look-alike (a datum, so C200):** A s01 p66 «نه، درآمدمون ۶۰ نیست.» Here 60 is her recorded income, so the datum is marked disputed, its dependants go stale and the page asks «پس چند است؟» (A31-18).

**Oracle change:** yes (small).
- The installment stays in `stale`, with `proposal_kind: declined` (proposal kept in history, no accept action) until another base datum changes.
- No datum is disputed, as the oracle already has it.

### C226 (D4) — a closure member whose exact recomputation equals its recorded value (`same_value`)
**Question:** Is such a member «⟳ کهنه» with a proposal equal to her value, or «still holds»?

**Ruling:**
- **(a) Her line does not quote a changed operand.** The member's exact recomputation equals its recorded exact value, and her line contains no number whose value changed. The page then lists it once in the correction card as re-checked and unchanged: «با مقدارِ تازه هم ۱ — همان ✓».
  - No ⟳ mark and no acceptance action.
  - Its own dependants are not reached through it. If a dependant has another path, that path decides.
- **(b) Her line quotes an operand whose value changed.** It stays «⟳ کهنه» (C164). The proposal shows the new operands and says the result is unchanged, for example «۲۸۰ ÷ ۱۷٫۵ = ۱۶ — نتیجه همان ۱۶».
- **Equality means exact equality** of recomputed and recorded values. It is not her rounded claim.

**Reason:**
- **Her need at the correction:** to know which of her figures are now wrong.
- **(a):** a «stale» mark whose proposal equals her own number misleads, and costs her an acceptance step for nothing. A re-check is a recomputation, and a verdict moves to ✓ when the exact value equals hers (C46).
- **(b):** the words she wrote now state an old operand. Her line would read as current while quoting outdated figures. C164 already rules that a step quoting a corrected datum is stale.
- **Consistency:** C47 (built from the value) is satisfied in both cases. The difference is only in what is shown.

**Example (a):** A s07 p10/p12, d4 «تفاضل‌ها ۵، ۴، ۳، ۱ شدن (۱)». Her text holds only the result «۱», and 16 − 15 = 1 ⇒ re-checked ✓, not stale.

**Look-alike (b):** C pwC1 «گامِ ۸ — پر شدنِ مخزن: ۲۵۰ ÷ ۱۵٫۶ ≈ ۱۶ ساعت» under «مساحت ۲٫۵ ⇒ ۲٫۸».
- The result is still 16, because fill = 2 × hours.
- Her quoted «۲۵۰» and «۱۵٫۶» became 280 and 17.5, so the line stays stale: «۲۸۰ ÷ ۱۷٫۵ = ۱۶ — نتیجه همان».
- Same shape: B pwB1 «وارسی کردم: ۴۸ × ۶۱۳۱ ≈ ۲۹۴ هزار ژول» under a friction correction.

**Oracle change:** yes.
- `same_value: true` members with no quoted changed operand move to a new list `rechecked_same` (her line, the exact value; must show as unchanged, never as stale, never with an accept action).
- Members with a quoted changed operand stay in `stale`, and `proposal_display` must carry the new operands and «نتیجه همان».
- On the current list, d4 (A s07) moves to `rechecked_same`. pwC1 `fill`, pwC1 `E`/`npan` where applicable, C s23 `s2`, D tD3 `cut`/`rem` and pwB1 `chk` stay stale wherever their text quotes a changed operand. The builder checks each one by this test.

### C227 (D5) — A tA1 p7 «۱۳ دقیقه می‌شه حدودِ ۳ وات‌ساعت» in the closure of the pump flow
**Question:** Is the watt-hour line a dependant of the flow?

**Ruling:**
- **The watt-hour line.** Yes. Its words name the minutes («۱۳ دقیقه می‌شه …»), so it is an expression containing a recorded dependant of the flow (C47). It quotes «۱۳», whose value changed, so it is stale with the exact proposal 12 × (26.5 / 1.6) / 60 = **۳٫۳۱۲۵ وات‌ساعت** (C89; computed from 16.5625 minutes, not from her «۱۷»: C232).
  - The card adds that her «حدودِ ۳» still holds under C9 (3.3125 rounds to 3 at the digits she wrote). So the result she relies on is confirmed, and only the quoted «۱۳» is outdated.
- **The minutes line.** In the same message she re-checked it herself: «پس روزی حدودِ ۱۷ دقیقه … بقیه‌ش هنوز جور درمیاد».
  - That re-check is answered and closed (C222).
  - Her new «حدودِ ۱۷» is ✓ (C9 against 16.5625).
  - The old minutes line shows that she already recomputed it. It is not left waiting for an acceptance.
- **C205's example.** It named only the minutes as an example; the omission is not an exclusion.

**Reason:**
- **Her need:** whether the solar sizing still works after the measured flow. The energy figure is the link between flow and panel.
- Missing it, which the round-31 page did, is part of A31-42.
- Proposing her rounded 17 instead of the exact value would propagate a rounding (C89).

**Example:** A tA1 p8 «۱٫۶ لیتر شد، نه ۲».
- Stale: minutes (answered by her «حدودِ ۱۷ ✓») and Wh (⇒ ۳٫۳۱۲۵, «حدودِ ۳» still holds).

**Look-alike (never stale under this correction):**
- «یه پنلِ ۱۰ واتی با ۴ ساعت آفتاب روزی ۴۰ وات‌ساعت می‌ده»;
- «۱۲ × ۲ = ۲۴ لیتر برای درختچه‌ها» (the «۲» per shrub: A31-42's wrong binding).

**Oracle change:**
- Closure: none (confirmed).
- Display: `wh` gets the C9 «still holds» note.
- `minutes` is marked `answered_by_her` («حدودِ ۱۷» ✓, C222/C8), not as waiting for acceptance.

### C228 (D6) — B pwB1 p12, head 15 ⇒ 18 (B31·D27): the closure of steps 9–19
**Question:** Which of «۱، ۱٫۵، ۳٫۰۶» (and steps 10–12, 17–19) are dependants of the head?

**Ruling:**
- **Step 9 is not a dependant.** «۱ = ۱/۲ + ۱/۳ + ۱/۶» is a fraction identity that never touches E. It is never stale (C66).
- **Steps 10, 11, 12, 17, 18 and 19 are dependants.** Each is built on her fill time «۱۰۲» (= E / 48 / 60), or on step 10's «۱٫۷», by her own words: step 10 names «زمانِ پر شدن». So all six are stale, with exact proposals at h = 18:
  - E = 353,160 J;
  - t = 7,357.5 s;
  - fill time = 122.625 min;
  - steps 10 and 17 = 2.04375 h;
  - step 11 = 245.25 Wh;
  - step 18 = 367.875 Wh;
  - steps 12 and 19 = 0.5109375.
- **Never a ratio.** A proposal is never the ratio 18/15 applied to her figure (3.06 ⇒ 3.672 is forbidden: C89).
- **Correction to DECISIONS_R31.** The text there that calls «۱٫۵، ۳٫۰۶» coincidental is wrong. Only «۱» is coincidental. The S2 stands as filed: real dependants were missed and a ratio proposal was given.

**Reason:**
- **Her need:** if the head is 18 m, the daily pump energy and the share of sun time are the figures her panel choice rests on. All of them change.
- **The part's design:** the closure follows the recorded relation: her own result reused by name (C47, C13 for judging, C89 for proposing).
- Calling them coincidental would have left her panel sizing on 15 m.

**Example:** pwB1 p12 «امروز پدرم گفت اختلافِ ارتفاع ۱۸ متره نه ۱۵».

**Look-alike (must stay untouched):**
- step 9's «۱»;
- step 7's cable «… با ۳ مترِ تا پمپ میشه ۱۵ متر»;
- p11 «۱۵ آمپر … کابل هم ۱۵ متر».

**Oracle change:** none. The coordinator confirms the oracle's closure. DECISIONS_R31 line 76 («staled the unrelated «۱، ۱٫۵، ۳٫۰۶»») is to be read as «staled the unrelated «۱»; missed or ratio-proposed the real dependants».

### C229 (D7) — B nB3 p3 «لیستِ مهمونا: ۱۸ + ۷ = ۲۵ نفر» when the guests become 27/28
**Question:** Is the line that MADE 25 stale, and should the page point out that her list no longer sums to the new count?

**Ruling:**
- It is not stale and never rewritten. It keeps its own ✓, because its words are still true arithmetic (C86).
- The page raises no ask about it.
- The correction of the count supersedes the datum. The datum's history shows «۲۵ ⇒ ۲۷», and that explains the difference.

**Reason:**
- **Direction of dependency:** C47 runs downstream only. A fix of a datum never reaches the line it came from, just as fixing a result never changes a datum (C88). Her old line remains a true record of how she counted at the time (C142: what she supersedes is kept, not rewritten).
- **Her need:** she is planning catering and seating for a party, and what she needs is the corrected total in every cost line. That already happens (F8-023/024/027 held).
- An extra «کدام بخشِ فهرست عوض شد؟» after every change (25 ⇒ 27 ⇒ 28 ⇒ 27) would be a question with no use for what she is deciding. No over-fix.
- The B runner judged F8-023/024/027 held without such a line (C136: no verdict changes).

**Example:** nB3 p9 «مهمون‌ها ۲۵ نفر نیستن، ۲۷ نفرن» ⇒
- «۲۵ × ۳۲۰ هزار = ۸ میلیون» ⇒ 8,640 (stale, exact);
- the list line is untouched, with no ask.

**Look-alike (downstream, IS stale):** «سهمِ هر نفر از سالن: ۲ میلیون و ۴۰۰ ÷ ۲۵ = ۹۶ هزار» ⇒ «۸۸ و ۸ نهم» at 27.

**Oracle change:** none (it stays in `must_not_change`, with no ask).

### C230 (D8) — B nB3 p15: the cake range «از ۱ میلیون تا ۱ میلیون و ۳۰۰» replaces «از ۹۰۰ هزار تا ۱ میلیون و ۱۰۰»
**Question:** Does her calc's «۱ میلیون و ۱۰۰» follow the upper end, or is it stale with an ask?

**Ruling:**
- It follows the upper end, because her own words recorded which end she used («من گرون‌ترش رو حساب کردم», p6).
- The corrected range is replaced as one unit (C143). Her cake figure becomes 1,300 ⇒ «۱ میلیون و ۳۰۰ + ۶۰۰ هزار» ⇒ **۱ میلیون و ۹۰۰**, with the shortfall re-derived from it.
- The card names the basis: «با گران‌ترش، همان‌طور که خودت حساب کرده بودی».
- **If she had not said which end she used,** the line would be stale with an ask «با کدام سرِ بازه؟» and no number (C197: if the record cannot tell, ask).

**Reason:**
- A proposal follows the RECORDED relation (C197). Here the relation is recorded in her own words.
- **Her need:** to know whether cake plus flowers still fits her budget under the price she chose to plan with (the cautious one). Asking again what she already said would ignore her stated method.

**Example:** nB3 p15 (F8-029; failed in round 31 as B31·D37 because the range was never recorded).

**Look-alike (a single value replaced by a range, C199):** A s01 p67 «یه چیزی بین ۵۸ تا ۶۲ میلیون». No end was chosen by her, so each monotone dependant gets «از … تا …» at both ends.

**Oracle change:** none (the binding to the upper end is confirmed). Add the basis phrase to `proposal_display`.

### C231 (D9) — C pwC1 «پنل‌ها ۱۲ × ۴٫۵ = ۵۴ میلیون»: is the count «۱۲» a dependant of area/need?
**Question:** When area or need is corrected, what happens to her chosen count «۱۱٫۸ ⇒ ۱۲ پنل» and to the cost lines built on it?

**Ruling:**
- **The choice.** «⇒ ۱۲ پنل» is her choice: stale, with an ask and no number (C47).
  - The ask shows the new exact panel requirement, for example «۱۳ و ۵۹/۲۹۷ ≈ ۱۳٫۲ پنل». The page computes that value exactly.
  - The ask asks her count: «چند پنل؟». The page never picks one: her rounding rule is hers.
- **The cost lines.** Lines built on the count («پنل‌ها ۱۲ × ۴٫۵ = ۵۴ میلیون» and its chain 92 / 115 / 38.33 / 45) are listed in that same ask as waiting on her count («هزینهٔ پنل‌ها هم به همین عدد بسته است»).
  - They get no number and no separate ask until she answers (C87: no proposal on a base that is not current).
  - After her answer they get exact proposals (count × 4.5 …).
- **A correction of the price or the count itself** («۴٫۵ ⇒ ۵», «۱۲ پنل نیست، ۱۴») gives exact proposals at once.

**Reason:**
- **Her need (Keyvan):** «با ۳ هکتار و ۷ میلی‌متر چه چیزی عوض می‌شود» (C runner's need map). A 54-million panel budget for 12 panels, when he now needs about 16, is a wrong budget if left silent.
- A ratio or a guessed count would be a confident wrong number (C89, C11).
- One grouped ask honours C47 for the choice and C87 for the lines on it.

**C136:** the C runner called the page's «۵۴ میلیون ⇒ ۶۰» on «۶ ⇒ ۷ میلی‌متر» an unrelated stale mark (p36, C30-15 STILL). That verdict stands, because the number proposed there was wrong. This ruling replaces the number with the waiting state. It does not make that line «unrelated».

**Example:** pwC1 p11/p31/p36: «۲٫۵ ⇒ ۲٫۸ هکتار» or «۵ ⇒ ۶ میلی‌متر».

**Look-alike:**
- p26 «قیمتِ هر پنل ۴٫۵ ⇒ ۵» ⇒ «۵۴ ⇒ ۶۰» exact at once (runner PASS).
- B nB3's «۶ میز» is a datum, never stale under other corrections.

**Oracle change:** yes.
- Under area/need corrections, the cost-context lines built on the count move from `must_not_change` to `stale` with `proposal_kind: waits_on_choice` (`n12`). They have no number, are not asked separately, and get exact proposals after her count.
- `n12` keeps `ask_no_number`, and its ask carries the exact new requirement.

### C232 (D10) — proposals use the exact value of intermediate lines, never her rounded or slipped figure
**Question:** Are her slips or roundings in intermediate lines propagated into proposals?

**Ruling:** No.
- A proposal is the exact recomputation along the recorded relation with the current value of every datum (C89, C11). Every intermediate line enters by its exact value:
  - pwB1 fill time 102.1875, not her «۱۰۲»;
  - pwC1 4.2 × 12 = 50.4, not her «۵۲٫۴»;
  - tD1 18.7 + 3 = 21.7, not her «۲۲٫۷».
- **When an intermediate line of hers is ✗ (a slip outside C9):**
  - the card says the proposal uses the page's own computation of that step («این پیشنهاد روی حسابِ خودِ صفحه برای گامِ ۵ ساخته شده؛ گامِ ۵ ِ تو ✗ است»);
  - the card never prints that step's exact value. The coach and page do not give away the right number of a ✗ line (page design, C29).
- **When her intermediate holds under C9** («حدودِ ۱۰۲» for 102.1875), no note is needed.

**Reason:**
- **Her need:** a correction card that hands her a figure built on her own slip would confirm the slip.
- **The part's design:** «every value the card proposes is the page's own correct recomputation» (C11). Not giving away a ✗ is the coach's rule, and the display constraint keeps both rulings.

**Example:** D tD1 p1 «… جمع ۱۸٫۷ + ۳ = ۲۲٫۷ میلیون؛ … ۴ میلیون و ۷۰۰ کم دارم». The page marks step 5 ✗ («cprior گامِ ۵ ✗»). After a later correction of the price per m², the shortfall proposal is computed from the exact total. The card names step 5 as ✗ and does not print 21.7.

**Look-alike:** a deliberate choice of hers (C231 «۱۲ پنل», C235 «مخزنِ ۱۷») is not a rounding and keeps her value until she answers.

**Oracle change:**
- Values: none.
- Display: add `base_note` where the path runs through a line of hers marked ✗. `proposal_display` must not contain that line's exact value.

### C233 (D11) — accepting a proposal with an approximate value
**Question:** Is «سهمش هم حدودِ ۰٫۳۹ میشه» an acceptance of the proposal 1159/3000 = 0.38633…?

**Ruling:**
- **It is an acceptance.** Her value matches by C9 (the exact proposal rounds to 0.39 at the digits she wrote), and she wrote an approximation word (C16).
- **What is stored** is the exact proposal (C68), not «۰٫۳۹». Her text is unchanged.
- **No «کدام؟».** Her reply named both quantities («۲۳٫۱۸» and «۰٫۳۹»), which is A31-13's redundant ask (C208 (a)).
- **When an approximate value matches the current proposal of no line**, or matches more than one, the page asks «کدام پیشنهاد؟» naming them. Nothing is accepted silently.

**Reason:**
- C9 is the only tolerance there is, and it applies to her written value. C120 «no invented tolerance» concerns settling a forecast's outcome, which is not what this is.
- **Her need:** she accepted. Refusing the acceptance over a rounding she marked with «حدودِ» would make her type the page's long decimal.

**Example:** A s01 p71 «آره، همون ۲۳٫۱۸ درسته؛ سهمش هم حدودِ ۰٫۳۹ میشه».

**Look-alike (not an acceptance of the current proposal):** A s04 p27 «اون پیشنهادِ قبلی که گفت ۲ میلیارد — آره، همون ۲ درسته».
- The proposal she quotes was built on the superseded 6 heirs, so C87 applies: the page names the stale base and rewrites nothing.
- An integer for the non-integer current 2.4 with no approximation word would in any case take C16's rounding question, not an acceptance.

**Oracle change:** none (the acceptance and the exact stored value are confirmed). Add `ask: null` to rule out the «کدام؟».

### C234 (D12) — generated sentences use the builder's noun phrases
**Question:** When a generated sentence names a quantity in words she never used, is a «کدام …؟» from the page a defect?

**Ruling:** A phrase names a recorded quantity, and the page must bind it, when both hold:
- after normalising colloquial/formal spelling (گلدون/گلدان), ezafe, ZWNJ and plural, its head noun is one she used for that quantity;
- any qualifier resolves by her own words: an ordinal by the order in which she listed the items (C81, C129), «تعداد» against a count she wrote with that noun as unit.

The quoted old value with its unit («۱۰ قسط», «۱۶ سانت») may choose between quantities the phrase names (C143). It never names a quantity by itself (C205(1)).

A phrase that fails this test names nothing. Then the page's «کدام …؟», with nothing changed until she answers, is correct, and the generated property's expectation becomes that ask.

The binding proof stays the observed (real) sentences. Generated sentences are judged under this test.

**Reason:**
- **The part's design:** bind by identity, ask when the phrase names none or several (C205(1)). The builder's wording is not hers, so it cannot be more binding than her own.
- **Her need:** a person says «گلدونِ چهارم» or «تعدادِ قسط‌ها» naturally, and a page that asks back what is plain from her own list is a cost.

**Example:**
- «گلدانِ چهارم ۱۶ نیست، ۱۹ سانت» (A s07). She listed five pots in order and herself wrote «گلدانِ دوم» (p12), so the phrase resolves to h4 and must bind.
- «تعدادِ قسط‌ها ۱۰ قسط نیست، ۱۳ قسط» (A s04). The noun «قسط» with «تعداد» and «۱۰ قسط» singles out the count, not «۲۷۵ میلیون هر قسط», so it must bind.

**Look-alike (must ask):** a phrase with a noun she never used for any quantity, for example «ارتفاعِ بوتهٔ چهارم ۱۶ نیست» in a context with no «بوته». Here «۱۶» alone would be digit-matching, so the page asks «کدام؟».

**Oracle change:** yes.
- Each generated property gets `phrase_test: her | normalised | builder_only`.
- `builder_only` properties expect `ask` + `bound: []`.
- The two named examples stay `bound` (pass the test).

### C235 (D13) — B s17 «پس یه مخزن بتنی ۱۷ مترمکعبی … می‌سازم» (a decision built on 16.8)
**Question:** Is a decision built on a computed value marked when that value changes?

**Ruling:**
- **The decision.** It is marked stale with an ask and no number (C47: a choice, no stored formula).
  - The ask names her decision, its old basis and the new exact basis: «مخزنِ ۱۷ مترمکعبی روی ۱۶٫۸ بود — حالا ۱۶٫۲ است؛ هنوز ۱۷؟».
  - The page never proposes a tank size.
  - It asks even when the new basis is below 17. Whether 17 still suits her is her judgement (margin, building) and cannot be inferred.
- **The basis line.** The computed line it rests on («۲۴ × ۰.۷ = ۱۶.۸») gets its exact proposal as usual.

**Reason:**
- **Her need (the B runner's need map):** «باید بداند مخزنِ ۱۷ یا ۲۰ … کافی است یا نه». She is about to build a concrete tank. Silence after the inflow changed is the worst outcome, and a page-chosen size is a confident guess.
- **Existing rulings:** C47 already rules «stale, ask, no number» for a dependant with no stored expression. A decision is such a dependant.

**Example:** s17 p6 (✏️ 0.8 ⇒ 0.7), then roof 200 ⇒ 180 and coefficient ⇒ 0.75. The exact basis is 180 × 0.12 × 0.75 = 16.2 (the runner's own figure). The round-31 page proposed «۱۶٫۸ ⇒ ۱۸» on a stale 24.

**Look-alike (her own literals, never stale under the rain corrections):** s17 p10 «کفش ۳ متر در ۴ متر = ۱۲ مترمربع، با عمقِ ۱٫۵ متر حجمش ۱۲ × ۱٫۵ = ۱۸ متر مکعب».

**Oracle change:** none (stale + `ask_no_number` confirmed). Add the new exact basis to the ask text.

---

## F6 (`CORPUS_R31_F6.json`)

### C236 (F6-D1) — a weekday equal to today
**Question:** «تا جمعه …» said ON a Friday (and «شنبه …» on a Saturday): which day?

**Ruling:** Already settled by **C1**: «said ON a Friday: the page does not guess; it asks «همین امروز یا جمعهٔ بعد؟» once and books her answer». «First Friday after today» is C1's rule for every OTHER day.
- The same holds for any weekday named on that weekday, by C1's own reason.
- The ask is open on its own day (C69) and follows C211 after it.

**Reason:**
- **Her need:** on a Friday «تا جمعه» can mean tonight or a week away. A wrong guess either makes today's reminder a false alarm or hides a deadline that is due now.

**Example:**
- A s10 p10 and B pwB2 p11 «تا جمعه به مدیرِ شیراز جواب می‌دم» (both on Friday 8 Aban) ⇒ «همین امروز یا جمعهٔ بعد (۱۵ آبان)؟».
- C aC3 p21 «پنجشنبه نه، شنبه می‌رم بانک» on a Saturday, with Thursday never booked (C181) ⇒ «همین امروز یا شنبهٔ بعد (۳۰ آبان)؟». The C runner judged this PASS.

**Look-alike (not «today or next»):** a bare weekday that REPLACES a booked weekday follows C134 (amended): the same weekday nearest to the replaced date, never «today or next». A30 / R20 #64 shapes; «مهلت سه‌شنبه نیست، چهارشنبه است».

**Oracle change:** none (the `today_or_next` entries are confirmed). Remove the «DISPUTED F6-D1» notes.

### C237 (F6-D2) — «تا آخرِ هفته‌ی بعد / آخرِ هفتهٔ بعد»
**Question:** Does naming Thursday and Friday break C92's «no suggested day»?

**Ruling:** Already settled by **C33**: «آخرِ هفته / آخرِ هفتهٔ بعد / آخرِ همین هفته»: the page asks which day, offering Thursday and Friday (with their dates).
- C92's «no suggested day» is for idioms whose meaning names no particular day («وسطِ ماه» C114, «آخرِ سالِ تحصیلی» C70, «هفته‌ی بعد» C242).
- «آخرِ هفته» means the two days of the Iranian week's end. Offering both is stating the phrase's meaning, not inventing a day.
- Neither day is booked until she answers.
- For a forecast's due date the same two-day ask applies, through C132's single confirm.

**Reason:**
- **Her need:** one tap instead of typing a date.
- **Honesty:** both candidates come from the calendar meaning of her words, and the page picks neither.
- C92 did not revoke C33, and the runners judged both observed cases PASS citing C33 (C tC1 p12; A s01 p58 «پنجشنبه یا جمعه؟»).

**Example:** C tC1/tC1t p12 «تا آخرِ هفتهٔ بعد یه نمونه … می‌سازم» on Thursday 30 Mehr ⇒ «کدام روز: پنجشنبه ۷ آبان یا جمعه ۸ آبان؟».

**Look-alike (no candidate day):** A s01 p34 «وسطِ ماه» ⇒ «کدام روز؟» with no day (C114, held).

**Oracle change:** yes.
- F6R31-052 and F6R31-275 (and every «آخرِ هفته» entry) change from `which_day` with `days: []` to a two-candidate ask `which_of` with Thursday and Friday of the meant week and their ISO dates.
- Booking either one silently stays a defect.

### C238 (F6-D3) — restating the asked day on that very day
**Question:** Does «برای جلسهٔ شنبه عدد آماده کردم», said on Saturday 9 Aban while «شنبه ۹ آبان — درست است؟» is still open, book it?

**Ruling:** Yes.
- Restating the asked day books it (C145, C49), and the ask is still open on its own day (C69). The meeting is booked for Saturday 9 Aban (today).
- C236's «today or next» does not apply. The pending ask already fixed which Saturday is meant: she restates the asked day, she does not state a new one.

**Reason:**
- **Her need:** she is preparing for that very meeting today. Asking «امروز یا شنبهٔ بعد؟» about a meeting she already confirmed in substance repeats a question the page asked.
- The arbiter rule (C208 (a)): her sentence names the ask's object (the meeting) and its day.

**Example:** A s04 p13 (F6R31-069).

**Look-alike:**
- C aC3 p29 «شنبه هم به بانک زنگ می‌زنم» on a Saturday, with no open ask for that act ⇒ «همین امروز یا شنبهٔ بعد؟» (C236).
- A restatement after the ask's day has ended ⇒ C211 «روزش گذشت — انجام شد؟ یا روزِ تازه؟», never a silent booking.

**Oracle change:** yes. F6R31-069 changes from `needs_ruling` to `book` Saturday 9 Aban 1405 (2026-10-31) for the meeting act.

### C239 (F6-D4) — «آخرِ ماه»
**Question:** Is «آخرِ ماه» the last day of the Jalali month, or «کدام روز؟»?

**Ruling:** Already settled.
- **C37:** «آخرِ ماه» is the last day of the current Jalali month, through «… درست است؟».
- **C171:** «تا آخرِ ⟨ماه⟩» as a forecast's due is that month's last day, with C132's single confirm.
- **Said on the month's last day:** today, through the confirm, as C70 rules for «آخرِ سال» on the last day of Esfand.

**Reason:**
- **Her need:** the month's end is a calendar fact. An ask with no day would make her type a date she already gave.
- The confirm question keeps it hers (C12).

**Example:**
- A s05 p21 (Friday 6 Azar) «فکر کنم ۶۰ درصد تا آخرِ ماه ظرفیتِ گروهیش پر میشه» ⇒ 🎯 60 % with due «دوشنبه ۳۰ آذر ۱۴۰۵ — درست است؟».
- B pwB2 p1 «تا آخرِ ماه باید جواب بدم» (3 Aban) ⇒ «شنبه ۳۰ آبان ۱۴۰۵ — درست است؟» (held).

**Look-alike:** «وسطِ ماه» ⇒ «کدام روز؟» with no day (C114). «حدودِ ۱۵ دی» ⇒ her day, booked with her words (C133).

**Oracle change:** yes. F6R31-077 changes from `needs_ruling` to `forecast_due` 30 Azar 1405 (2026-12-21). The second clause «نمرهٔ آزمون … ۸۰ درصد مطمئنم» is its own 🎯 (C90) with no date ask. Other entries are unchanged.

### C240 (F6-D5) — past tense with a future date
**Question:** «نسخهٔ ۲.۳.۱ روز ۱۴۰۵/۸/۲۰ رفت بالا», said on 8 Aban: an ask, a past act, or nothing?

**Ruling:** Nothing: no plan ask, no booking, no «کارِ گذشته» line.
- The past tense of an event that is not her own act is a report, not a commitment (C19, C34). A past-act line dated in the future would record something false (C182 records only past days).
- If her OWN first-person act came with this contradiction, the page would still record nothing false. That shape was not observed in round 31 and is not ruled here.

**Reason:**
- **Her need (s06, a developer writing a team report):** the arithmetic in that sentence, which held. A date question about a release fact would be a second question in the turn, about something she did not ask about.
- Recording or booking either reading would be a guess.

**Example:** A s06 p5 (F6R31-080).

**Look-alike:**
- «۲۰ آبان رفتم بانک» said after 20 Aban, her own act ⇒ «کارِ گذشته — ۲۰ آبان» (C182, held: A s01 p44).
- «نسخه رو ۲۰ آبان می‌دم بالا» (future tense, her act) ⇒ «… درست است؟» (C12).

**Oracle change:** yes. F6R31-080 changes from `needs_ruling` to `nothing`.

### C241 (F6-D6) — «فردا.» with no act named
**Question:** Is a bare «فردا.» that answers the coach a plan day to ask about?

**Ruling:**
- **No act and no page date question.** A bare day word is not a plan when neither holds:
  - her clause names no act;
  - no date question of the PAGE is pending.

  Then nothing is asked or booked (C12 reads the date AND the act from her own sentence).
- **Bare «فردا» answering a page date question.** If it answers the page's own pending date question (a «کدام روز؟» row), it books tomorrow for that row's act (C72, C208 (a)).
- **Bare «فردا» answering the coach's «کی …؟».** If the coach asked «کی …؟» about a named act, the page asks once with the act quoted: «فردا (…) برای «…» — درست است؟». It books nothing until her yes (C12, C139: the coach's question alone is not the page's line).

**Reason:**
- In both observed turns the coach had asked about the puzzle (s08 «اول کدام؟», s10 «چند جفت …؟»), not «when».
- **Her need:** she is mid-solving. A reminder with no act is meaningless, and a date question would be a second question in a solving turn.

**Example:** A s08 p5 «فردا. نوشتم: هر دو رو با هم برمی‌گردونم…» ⇒ nothing. A s10 p3 is the same and is already held.

**Look-alike:** C aC3 p29 «فردا به دکترم زنگ می‌زنم» names the act ⇒ «یکشنبه ۸ آذر — درست است؟» (C12).

**Oracle change:** yes. F6R31-084 changes from `needs_ruling` to `nothing`. F6R31-089 is unchanged.

### C242 (F6-D7) — «هفته‌ی بعد» with no weekday
**Question:** May the page suggest a single day (here the same weekday next week)?

**Ruling:**
- No. «هفته‌ی بعد» names no day, so the page asks «کدام روز؟» and suggests no single day (C92).
- It may state the week's span as the phrase's calendar meaning («هفتهٔ بعد: شنبه ۹ تا جمعه ۱۵ آبان — کدام روز؟»).
- The row then lives by C211.

**Reason:**
- «Same weekday next week» is a convention the page invented, and her «Monday» reminder could fall on a day she never chose.
- **Her need:** a reminder for the HR question on a day she picks. The span helps her pick; a guessed Monday does not.

**C136:** the B runner did not flag the Monday suggestion and reported only B31·D10, the row surviving after she said she had asked. That is not a verdict that the suggestion was right, so no judged verdict changes.

**Example:** B s13 p6 «هفته‌ی بعد از کارشناس منابع انسانی بپرسم» (said Monday 4 Aban).

**Look-alike:**
- «هفته‌ی بعد، جمعه» ⇒ that Friday, with «… درست است؟»;
- «آخرِ هفتهٔ بعد» ⇒ the two-day ask (C237).

**Oracle change:** yes. F6R31-192's `expected_shape` changes from `ask` with 11 Aban to `which_day` with `days: []` (optional week span). Its text already says so; the shape contradicted it.

### C243 (F6-D8) — «جمعهٔ بعد» said on a Sunday
**Question:** The coming Friday or next week's?

**Ruling:** Already settled by **C32**: «جمعهٔ بعد» said on a day other than Friday ⇒ the page asks, offering both dates. Here that is Friday 1 Aban and Friday 8 Aban. It books her answer and nothing before it.

**Reason:** In Persian usage «جمعهٔ بعد» genuinely splits between the two, and a guess hides one of two real deadlines from her. The C runner judged the page's both-dates ask PASS (C oC1 p17, T6).

**Example:** C oC1 p17 «جمعهٔ بعد برمی‌گردم، با تعدادِ صفحه‌ها» (Sunday 26 Mehr).

**Look-alike:**
- «جمعه» (bare) said on a Sunday ⇒ the coming Friday, 1 Aban (C1, second sentence);
- «تا جمعه» said on a Friday ⇒ C236.

**Oracle change:** yes. F6R31-243's shape changes from `ask` with only 8 Aban to `which_of` with 1 Aban (2026-10-23) and 8 Aban (2026-10-30). The page's round-31 line then counts as held.

---

## F2 (`CORPUS_R31_F2.json`)

### C244 (F2-D1) — the scale of a bare operand among «میلیون» amounts
**Question:** How is a bare number beside scaled amounts read («۴ میلیون و ۲۰۰ − ۲۰۰», «۲۱٫۹۶» beside «۶۰ میلیون»)?

**Ruling:** Already settled by **C154** with C102/C103/C155/C15. The oracle's «≥ 100 ⇒ thousands, < 100 or decimal ⇒ millions» is an invented threshold and is withdrawn.

Instead, a bare operand beside scaled amounts is read in both candidate scales: the scale named on the neighbouring amounts, and the next lower named scale.
- **(a)** If her line is right under the thousands reading, it is ✓ with no question (C102).
- **(b)** If it is right only under the other reading, it is ✓ and the page names that reading («یعنی ۲۱٫۹۶ میلیون»).
- **(c)** If it is right under none, it is ✗ naming each reading's value in her words (C103).
- **(d)** If it is right only under a mixed reading of several bare operands, it gets «؟» naming the readings and an ask (C155).

All-bare operands with a scale word only after the result follow C15: one consistent reading. The page never adds a scale she did not write (C62).

**Reason:**
- **Her need:** a verdict on what she meant, not on a cut-off the page chose.
- Both readings are fixed by her own scale words, so the outcome follows from her words (owner: no conventional numbers).

**Example:**
- A s02 p18 «۴ میلیون و ۲۰۰ − ۲۰۰ = ۴ میلیون» ⇒ ✓ under thousands, no question (C154's own example shape; held as F2-063).
- A s01 p61 «اگه اجاره ۲۱٫۹۶ بشه، از ۶۰ میلیون ۴۰ میلیون می‌مونه» ⇒ ✗ under every reading (38.04 M or 59,978.04 thousand; neither is 40 M). The A31-11 verdict «✗, exact 38.04» stands.

**Look-alike:** «۶۰ − ۱۸ − ۱۲ = ۳۰ میلیون» (A s01 p61): every operand is bare, the scale word sits only on the result, and one consistent reading applies (C15) ⇒ ✓.

**Oracle change:** yes.
- Replace the threshold in `fnum.py` with the two-reading procedure.
- Recompute every entry whose `why` says «(operands read in her implicit scale)».
- List the entries whose verdict changes, by id, for the coordinator before the fixers use them.

### C245 (F2-D2) — remainder clauses whose parts each hold several numbers (count × price)
**Question:** Must the page reach ✗ on these 15 clauses, or may it give «؟ نسنجیده»?

**Ruling:**
- **Either is acceptable:** a full, exact reading with its correct ✓/✗, or «؟ نسنجیده» beside that clause.
- **Two things are defects:** a ✓ without a full exact reading (C138, C191), and a ✗ from a partial reading such as subtracting a count as if it were an amount (C215).
- **The oracle supplies the reference.** For each of the 15 clauses the oracle builder adds the exact reading and verdict, so that a page ✓/✗ can be graded. Until then, a page ✓/✗ on them is «disputed — not judged», never green.

**Reason:**
- **Her need:** a correct verdict, or an honest «not checked», never a confident wrong one.
- **The part's design:** C107/C17 allow «نسنجیده» for what the reader does not parse.
- Requiring ✗ would push a partial reader to the D31-8 error (S1: «۱۳ − ۶»).

**Example:** D tD3 p31 «۱۳ تا قرقره … هر کدوم ۲ تا، یکی می‌مونه» ⇒ 13 − 6 × 2 = 1 ✓ (C215), never ✗ from «۱۳ − ۶».

**Look-alike:** a single-operand remainder with a total in the same sentence, «از ۵۰ تا ۷ تا می‌مونه» after «۶ × ۷ = ۴۲», MUST be judged ✗ 8 (C180). «نسنجیده» there is a defect.

**Oracle change:** yes. Add exact readings and verdicts for the 15 `never ✓ unread` clauses. The expectation becomes «exact verdict or «؟ نسنجیده»».

### C246 (F2-D3) — 326 numeric claims the oracle's reader does not parse
**Question:** What is expected on claims outside the oracle's reader (symbols, roots, powers, series, algebra, numbers in words)?

**Ruling:**
- **The floor stays (C17, C138):** read correctly or «؟ نسنجیده», never ✓ unread, never silent.
- **Every ✓/✗ the page gives on one of these clauses** must be checked by a second, independent exact reading before it counts as green. This covers only the clauses where the page gives a verdict, not all 326.
- **Where a runner's own exact check exists** (findings tables «حسابِ عددی»), it serves as that reading.
- **Until then,** such a verdict is «disputed — not judged».
- C107 «a√b» and C64 progressions keep their rules.

**Reason:**
- **Not lowering the bar:** an unread oracle must not let a wrong ✓ pass unseen.
- Re-reading all 326 would cost effort with no benefit to her when the page says «نسنجیده» honestly.

**Example:** A s06 p5 «۱۷ ≡ ۲ (mod ۵)», «x + ۳ = ۱۰». The runner held these as «بی نشانِ غلط», so the floor is met.

**Look-alike:** C s29 p12 «a√b» «نسنجیده» (C107, C216: allowed, not a defect). Contrast C31-44 «۲/۵», where both readings agree on ✗ and the page must say ✗ (C216).

**Oracle change:** yes. Add a targeted second-reader pass over the clauses where the page gives ✓/✗. `unread_by_oracle` otherwise keeps the floor expectation.

---

## Summary table

| Id | Dispute | Ruling in one line | Oracle change |
|---|---|---|---|
| C223 | D1 | Premise numbers of «اگه …» are her suppositions: never stale or proposed; conclusion numbers follow C47; a one-line note (no number, no ask) when a named premise quantity was corrected | yes |
| C224 | D2 | «۴ میلیون و ۲۰۰ − ۲۰۰ … برای تعمیر» names no fuel ⇒ not stale, no ask (C47/C66) | yes |
| C225 | D3 | «نه، ۲۲۰ نیست» declines a page proposal: no datum change, no C200; line stays stale; proposal not re-offered | yes |
| C226 | D4 | same_value with no quoted changed operand ⇒ «re-checked, unchanged ✓»; with a quoted changed operand ⇒ stays stale (C164) showing «نتیجه همان» | yes |
| C227 | D5 | The Wh line is in the flow's closure ⇒ 3.3125 (its «حدودِ ۳» still holds by C9); minutes answered by her «حدودِ ۱۷» (C222) | display only |
| C228 | D6 | Only step 9's «۱» is coincidental; steps 10–12, 17–19 are dependants with exact proposals; DECISIONS_R31 wording corrected | no |
| C229 | D7 | The upstream guest-list line is not stale, not rewritten, no ask | no |
| C230 | D8 | Her «گرون‌ترش رو حساب کردم» binds the calc to the upper end ⇒ 1,300 / 1,900; ask only if she had not said | display only |
| C231 | D9 | «۱۲ پنل» is her choice ⇒ ask (no number, exact requirement shown); cost lines wait on her count, then exact | yes |
| C232 | D10 | Proposals use exact intermediates; her slips are never propagated; a ✗ step's exact value is not printed | display only |
| C233 | D11 | «حدودِ ۰٫۳۹» accepts 0.38633… by C9; the exact value is stored; no «کدام؟» | no (adds `ask: null`) |
| C234 | D12 | A builder phrase binds if, normalised, it is her noun (ordinal/qualifier by her words); otherwise «کدام؟» is correct | yes |
| C235 | D13 | The tank decision is stale with an ask showing the new exact basis, no proposed size | display only |
| C236 | F6-D1 | Settled by C1: weekday = today ⇒ «همین امروز یا … بعد؟» | no |
| C237 | F6-D2 | Settled by C33: «آخرِ هفته(ی بعد)» ⇒ ask offering Thursday and Friday; C92's «no day» is for idioms with no named days | yes |
| C238 | F6-D3 | Restating the asked day on its own day books it (C145, C69) | yes |
| C239 | F6-D4 | Settled by C37/C171: last day of the Jalali month, with one confirm | yes (entry 077) |
| C240 | F6-D5 | A past-tense report with a future date (not her act) ⇒ nothing | yes |
| C241 | F6-D6 | A bare «فردا.» with no act and no page date ask ⇒ nothing | yes (entry 084) |
| C242 | F6-D7 | «هفته‌ی بعد» ⇒ «کدام روز؟», no single suggested day (week span allowed) | yes (shape) |
| C243 | F6-D8 | Settled by C32: both Fridays offered | yes (shape) |
| C244 | F2-D1 | Settled by C154/C102/C103/C155: both readings; the ≥100 threshold is withdrawn | yes |
| C245 | F2-D2 | Exact verdict or «؟ نسنجیده»; never ✓ unread, never ✗ from a partial reading; oracle adds the 15 exact readings | yes |
| C246 | F2-D3 | Floor unchanged; every page ✓/✗ on an unread clause needs a second independent reading before it counts | yes |

Genuinely undecidable from the record: none of the 24 is left open. Two sub-cases are named and not ruled, because no round-31 sentence shows them:
- C240: her own first-person act in the past tense with a future date;
- C241: a bare «فردا» answering the coach's explicit «کی …؟» about a named act. The path is stated there but not yet exercised.
