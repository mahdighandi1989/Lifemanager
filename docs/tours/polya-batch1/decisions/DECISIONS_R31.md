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
