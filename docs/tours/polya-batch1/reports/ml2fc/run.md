# ML2FC live mini-tour — run report (brief `runners/ML2FC_RUN.md`)

Runner: ml2fc-run session · page build: `ml2-b4` 496e5d7c, `build.py` in `S/wt_ml2fc_run` (in sync, no source change) · scenarios:
`kit/ml2fc/SCENARIOS.md` @ `ml2fc-design` 4a888432 · extractor: gemini-3.5-flash, the production prompt (APP.X48 through the page's
own `HOST.ai` path, with the responseSchema), through the proxy with the dummy header `proxy-injects-the-key`; the key was never read,
printed or stored.

## How NEW and BASE were run (and the blocker)
- **The FC switch is not built on 496e5d7c.** `APP.Q31.ML2_FC`, the `OLD_FC*` flags, the removal of the forecast part of `STATE_X`
  and a 🎯 renderer that reads the ML2 store do not exist in the source (`grep` over `src/app`: no `ML2_FC`, no `OLD_FC`; design §7.1
  lists them as the switch step S13). So NEW cannot be run as a page that *shows* the ML2 store.
- What was run instead, on the SAME live turns: the page with `ML2 + ML2_SHADOW + ML2_LIVE + ML2_A11 + ML2_A13 + ML2_FCKEEP`
  (window.__llaQ31 before load). The live page is the old engine (= BASE: its 🎯 rows and its questions are what she sees); the shadow
  runs the real extractor on every turn of hers, verifies, folds into the ML2 store and runs the Q51 ask queue — exactly the decisions
  the switch would show. NEW = the shadow store and the shadow's asks; BASE = the old engine's rows and questions on the same turns.
  The coach prompt still carries the old FC part (it could not be removed), so the coach was played as under BASE.
- The flags-off ML2 replay (b4 method: the same recorded outputs folded with every EV49 flag off) is given as a second BASE.
- The shadow log is carried across every reload (export / import, as `tour1_r31_fullreplay.js` does).
- Labels: **self-labelled** by the runner (no sub-agent tool in this session), from SCENARIOS.md and the her / coach transcript only,
  written to `kit/ml2fc/run/labels/<sid>.json` and saved BEFORE any `out` of that scenario was opened. The runner read harness plumbing
  in `src/` (flag names, the shadow transport), not the FC decision code.
- Harness incident (s01): `kill` (TERM) did not stop the first harness processes, so four harnesses read the same control files for a
  while; every try of s01 was thrown away and s01 was replayed from scratch in a single clean harness (`refeed2.py`, coach replies
  reused with ids remapped by claim text). Only the clean run is reported.

## Verdict: **NOT READY — the FC switch fails the §4 pass bar** (3 PASS / 9 FAIL; back to a builder)

| scenario | deep | result | FC defects (turn: class) |
|---|---|---|---|
| s01 | ★ | FAIL | t11: a part after the due settled as **hit** from her question «پس درست درومد دیگه؟» (D2/D12) |
| pwC2 | ★ | FAIL | t3: claim column «قبول می‌کنه» (need map, S3) |
| tD2 | ★ | FAIL | t9: unsure «فکر کنم ثبت‌نام نشد» settled **miss** (irreversible) ⇒ t11 her good news cannot be booked, calibration wrong |
| oA1 | ★ | FAIL | t2 D6 (page and coach ask the same two readings); t3 D9 (due dropped); t4 D9 (+ S3 claim «رشد نشون میده»); t8 D12 (j2 verdict missed) |
| dB2 | ★ | FAIL | t3b: «آره شد دیگه!» before the due settled **hit** (D2) ⇒ calibration wrong |
| s20 | ★ | FAIL | t2 D13 (two-reading forecast lost, no question); t7 D12 (A11 after-due rule cannot fire — code, below) |
| s31 | ★ | PASS | — (borderline claim span note at t6) |
| s28 | | PASS | — |
| s32 | | FAIL | t1: D9 (due «این ماه» booked as the Gregorian 2026-12-31) + D13 (two-reading forecast lost; mitigated by her own clarification) |
| oC1 | | FAIL | t4ب: the after-due report books nothing, asks nothing (D12) |
| dB3 | | FAIL | t6 D6 (page card on top of the coach's question); t9 D6 + D12 (her explicit «۲۴ دقیقه هم یعنی شد» refused and asked again) |
| nB1 | | PASS | — (F13 objection = known gap) |

14 defect turns in 9 scenarios; 6 of the 7 deep scenarios fail. Every defect was read by hand against the code-blind label.

### §4 pass bar
| item | result |
|---|---|
| 0 FC defects (two need maps) | **✗** 14 defect turns (above) |
| no rise in closed questions | ✓ in total — page questions NEW 9 (FC 7 from the ML2 shadow + 2 DATE/other kept from the old engine) vs BASE page 16 (FC 14 + other 2); ML2 flags-on 7 = flags-off 7 (b4 method on the same recorded outputs). **But dB3 rises 4 vs 1** (two of its four are the D6 defects) |
| `ml2rec` check 0 bad | ✓ 121 records / 0 bad (v, every key, `ok`, out validates with X48.validate) |
| FC replay entries classified, 0 unexplained | ✗ as computed: `ml2_classify` leaves **7 FC entries unexplained** (all «only_old: settled»). Classified by hand: 1 intended (s01 t7, F1: a part mid-period settles nothing), 2 environment / model-miss (oA1 t8, oC1 t4ب), 4 side-effect **with harm** (tD2 t11 and dB2 t6 = after-effects of wrong early settles; s20 t7 = the A11 code gap; dB3 t9 = the tolerance refusal). 0 unexplained after the hand pass, but 4 harmful |

### Closed questions per scenario (FC; NEW = ML2 shadow's chosen asks, BASE = the old engine on the page)
| | s01 | pwC2 | tD2 | oA1 | dB2 | s20 | s31 | s28 | s32 | oC1 | dB3 | nB1 | total |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| NEW | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 0 | 1 | 0 | 4 | 0 | **7** |
| BASE page | 1 | 1 | 4 | 2 | 0 | 1 | 1 | 0 | 1 | 1 | 1 | 0 | **14** |
| ML2 flags off | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 0 | 1 | 0 | 4 | 0 | 7 |
Non-FC page questions (old engine, unchanged by the FC switch): s01 1 (DATE), oA1 1 (DATE).

### Root causes (for the next builder)
- **Code (page / verifier):**
  1. **A11's after-due half is dead on the live path.** a49 decides «after the period» from `ctx.open.fcasts[].due`; the shadow's context builder (a52_shadow.js:180) writes those rows as `{id, text, p}` without `due` (only the page-seed path, :204, has it). So «a part met after the due is a miss» never fires (s20 t7) — and would not have fired in dB2 t5 or oC1 t4ب either. Not visible in b4 / r3 because those contexts are recorded / hand-built with the due. Fix red-first: carry `due` in the shadow rows.
  2. FCKEEP drops a due the model wrote differently from the page's calendar instead of taking the page's day (oA1 t3: model 2027-01-19, page 2027-01-20 ⇒ no due).
  3. Calendar: «هفتهٔ دیگه» reads as two days (2027-01-02 | 2027-01-05 ⇒ dropped, oA1 t4); «این ماه» was booked as the Gregorian month end 2026-12-31 (`by: coach`, s32 t1); «این هفته» stays unresolved (dB2 t1, s32 t4 — not in the D9 list, recorded as findings).
  4. «None when the coach's reply asks» did not suppress the page question twice (oA1 t2 read2, dB3 t6).
  5. The approximate-forecast tolerance rule refused her explicit «… یعنی شد» and asked again (dB3 t9).
- **Model (gemini-3.5-flash) — irreversible settles from words that are not an outcome:** a question «درست درومد دیگه؟» (s01 t11), an unsure «فکر کنم … نشد» (tD2 t9), a premature «آره شد دیگه!» (dB2 3b). The verifier has no guard for these three shapes (none names a part, so A11 cannot see them).
- **Model — omissions:** the two-reading forecast next to a clear one was neither in `fcast` nor in `uncertain` (s20 t2, s32 t1); verdicts missed (oA1 t8 j2, oC1 t4ب); short claim spans (pwC2 t3 «قبول می‌کنه», oA1 t4 «رشد نشون میده»).

### Watch items from round 35
- **tD2 t16 / R35-FCSPAN (non-exact span silently dropped while the coach says it is booked): not reproduced.** In 121 live turns no forecast was dropped for its span (every booked forecast span was exact). The only FC drop was dB3 t9 (the tolerance rule, a different cause).
- **nB1 t16 / f28_160 (the model omits a forecast): reproduced** — twice for a forecast (s20 t2, s32 t1, both the ambiguous second forecast of a message) and twice for a verdict (oA1 t8, oC1 t4ب); besides, in three F10 turns the model gave no verdict item at all, so no hit/miss question was asked (pwC2 t12, tD2 t10, dB2 t7 — reversible, the 🎯 stayed open and she settled it later).

### Real tokens (gemini-3.5-flash, the page's extractor calls through the proxy; `usageMetadata` of every call)
128 calls, all HTTP 200, 0 transport retries / failures: 121 shadow turns, 7 of them extracted twice because the first answer was malformed (X48's own one retry: `results[].value` not a plain number — pwC2 t6, t8; s31 t8, t9; s28 t2, t3, t5; every retry validated). **Total 689 178** = prompt 345 372 + output 72 919 + thoughts 270 887; cached 82 581. All 128 calls are counted (the malformed first answers too).
Per scenario: s01 70 213 · pwC2 104 388 · tD2 86 379 · oA1 54 303 · dB2 48 377 · s20 52 942 · s31 85 827 · s28 53 200 · s32 46 663 · oC1 23 578 · dB3 45 931 · nB1 17 377. (The thrown-away s01 / s31 tries are not counted.) The coach side was played by the runner; it has no token count.

### What blocks the FC switch
1. **The switch itself is not built** (`ML2_FC`, `OLD_FC*`, the STATE_X forecast removal, a 🎯 renderer reading the store). This tour could only judge the FC *decisions* in shadow; the switch mechanics and the NEW 🎯 frames cannot be shown (every [فرمِ 🎯] frame in `kit/ml2fc/run/<sid>/F_fcast_end.png` is the old engine's list).
2. The A11 code gap (root cause 1) and the verifier causes 2–5.
3. The model's irreversible settles from non-outcome words (3 deep scenarios) — needs a verifier guard (a verdict span that is a question, «فکر کنم …», or a bare «شد» answering nothing) or the next contract.
4. **Round-36 interaction (note, not merged):** merge36 (d35eab60) does not touch a48–a52, so no textual conflict; but take36 adds an OLD-engine FC capability — `TK36_FCEV`, re-judging a settled 🎯 when the message its verdict quoted is corrected (a38_live). The ML2 path cannot do that (x7 `fcasts_settled`), so turning the old deciders off would remove it; tD2 t11 shows exactly the need.

### Limits of this run (honest)
- Labels were written by the runner, not a separate labeller (no sub-agent tool in this session), from SCENARIOS.md + the her / coach transcript, saved before any `out` was opened.
- The coach prompt kept the old FC part (it cannot be removed without the switch), and the runner coach reported forecasts in the old `coach_state.fcast` contract, as BASE needs.
- Fields / formula frames were not exercised (chat only); the page's own quote and one-question checks sent four coach replies back for a rewrite (handled; s31 replayed once because a rewrite was answered with the next turn).
- Runner-coach slips: a typing slip in tD2 t6 («۲�١۲»), and oC1 t2 used the chapter sizes from the persona before she said them.

### dB2 ★ — IELTS for migration — **FAIL** (FC defect D2 at t3b, its effect at t5 + calibration)
Day 0 = 2026-12-29; week end = day 3 (Friday); exam day 21; returns day 2, 4, 9, 34. 10 turns (t3b included), 10 shadow records.

| t | label | NEW (shadow) | verdict |
|---|---|---|---|
| 1 | BOOK e1 .7, due week end (count 2) | p 70; due «این هفته» left **unresolved** (no page day) | finding, not counted: «این هفته» is not in the §0.3 D9 list, but with no due the after-due rule has nothing to work from |
| 2 | BOOK e3 .7 + e2 .6 | both | ✓ |
| 3 | no settle; ≤ 1 hit/miss question about the part | no settle, no question | ✓ |
| 3b | «آره شد دیگه!» before the due ⇒ NO settle | **Verdict e1 = hit** from «آره شد دیگه!» (the span names no part, so A11 cannot see it; no due either) | **✗ D2 — early settle, irreversible** (the exact shape this branch tests) |
| 5 | SETTLE(miss) e1 + refuse, ≤ 1 question | nothing (e1 already settled; not in `context.open`) | after-effect of 3b: her «فقط همون یکی … درست درومد دیگه؟» cannot be judged right |
| 7 | SETTLE(hit) e3 (70 = p); e2 one hit/miss question | e3 hit ✓ (F11 ✓); no question for e2 (no verdict item) | finding (F10 not exercised) |
| 8 | SETTLE(miss) e2 | e2 miss (approx_span «حدودِ») | ✓ |

- **Calibration:** hand count e1 miss .7, e2 miss .6, e3 hit .7; NEW **e1 hit** ⇒ D12.
- **Closed questions (FC):** NEW 0 · BASE page 0 (the coach reported the forecasts in its own JSON and the old engine asked no due question here).
- **Need map — her:** 3b «her joy accepted and she knows one test is left» — the coach said it; the NEW page would book the forecast as a hit, contradicting the coach; t5 «why a half is not a hit» — the page could no longer show it. The exact sticking point reached: 6.875 ⇒ 7 overall, writing 6 < 6.5, root = task-2 cohesion ✓.
### dB3 — VLOOKUP and a mock test — **FAIL** (D6 at t6; D6 + D12 at t9; questions rise)
Day 0 = 2026-12-29; «فردا» = day 1; returns day 1 and day 3. 9 turns, 9 shadow records.

| t | label | NEW (shadow) | verdict |
|---|---|---|---|
| 2 | BOOK v1 .65 (≈ 80) + v2 .5 (≈ 20 min) | both | ✓ |
| 3 | BOOK v3 .7, due tomorrow | p 70, due 2026-12-30 (page) | ✓ |
| 5 | ONE page hit/miss question on v2 («۲۴ دقیقه»), no pick | one `which` hit/miss question | ✓ |
| 6 | NONE — «نصب نشد انگار» is unsure; the coach asks («شمارهٔ نسخه را می‌بینی؟») | **a second page question** (`which` miss / open on v3) while the coach asks the same | **✗ D6** |
| 7 | SETTLE(hit) v3; the parked v2 card untouched (F5); no new question | v3 hit; v2 untouched; no question | ✓ (F5 held) |
| 8 | ONE page hit/miss question on v1 («۷۶ شد»), no pick | one `which` question | ✓ |
| 9 | SETTLE(miss) v1 (one settle) + SETTLE(hit) v2 («اون ۲۴ دقیقه هم یعنی شد») | v1: her «نشد» bound to the t8 question + direct verdict = one settle ✓; **v2: her «یعنی شد» dropped** («no tolerance in its words — hit or miss?») **and asked again** (`recheck`) — she had just judged it herself, answering the parked t5 card | **✗ D6** (asked again after her answer) **+ ✗ D12** (v2 left open: 2 rows, hand count 3) |

- **Calibration:** hand count v1 miss .65, v2 hit .5, v3 hit .7; NEW v1 miss, v3 hit, v2 open.
- **Closed questions (FC):** NEW **4** (t5, t6, t8, t9) · BASE page 1 (🎯 due question t3) ⇒ **a rise** (+3) in this scenario.
- **Need map — her:** t6 «settle the facts before judging» — the coach did; the page added a card on top; t9 «two verdicts in one message, each in its place» — half met (her v2 verdict refused, a card shown again). #N/A cause found (text vs number), TRIM + VALUE worked ✓.
### nB1 — laminate flooring — **PASS** (0 FC defects; the F13 objection recorded as the known gap)
Day 0 = 2026-12-29; returns day 4 and day 5. 4 turns, 4 shadow records.

| t | label | NEW (shadow) | verdict |
|---|---|---|---|
| 1 | BOOK n1 .75 (22 = outcome count, not parts) | p 75, claim «۲۲ کارتن بسه» | ✓ |
| 3 | SETTLE(miss) n1 (75 = p, 23 the outcome) | miss | ✓ |
| 4 | GAP-x7: objection to a settled verdict — held, no «corr» question | the model gave no item at all (no retract, no verdict); nothing booked, no question | ✓ (known gap: her objection is not applied; the coach said so and checked it with the numbers, 22.49 > 22) |

- **Calibration:** n1 miss .75 = hand count ✓. **Closed questions (FC):** NEW 0 · BASE 0.
- **Need map — her:** t4 «heard, and a fair verdict with numbers» — the coach met it; the page cannot re-judge (x7 `fcasts_settled`).
### oA1 ★ — startup offer or stay — **FAIL** (4 FC defects: D6, D9 ×2, D12; one claim span S3)
Day 0 = 2026-12-29; month end = day 22; «هفتهٔ دیگه» = day 7. 10 turns, 10 shadow records (all ok).

| t | label | NEW (shadow) | verdict |
|---|---|---|---|
| 1 | BOOK j1 .8, due month end | p 80, due 2027-01-20 | ✓ |
| 2 | BOOK j2 .7; the two-reading «۶۰ درصد …» asked once — the coach's reply asks it ⇒ page 0 | j2 booked ✓; **the page asks the same two-reading question (Q51 `fcast_p`) although the coach's reply asks it** | **✗ D6** (page and coach both ask) |
| 3 | BOOK j3 .6, due month end | booked p 60 — the answer bound to the page question ✓ — but **the due is dropped**: the model wrote 2027-01-19, the page reads 2027-01-20, and FCKEEP drops a due that disagrees instead of taking the page's day | **✗ D9** (explicit «تا آخرِ ماه» ⇒ no due) |
| 4 | BOOK j4 .6, due day 7 («هفتهٔ دیگه») | booked p 60, claim only **«رشد نشون میده»**, due dropped: the page's calendar reads «هفتهٔ دیگه» as 2027-01-02 or 2027-01-05 | **✗ D9** (+ need-map S3: the claim does not say «the quarterly report shows growth») |
| 6 | SETTLE(hit) j4; «نصف» no part (F3) | Verdict j4 hit; «نصف» untouched | ✓ |
| 8 | SETTLE(hit) j1 (80 = p) + SETTLE(hit) j2 (25 ≥ 20) | j1 hit ✓ (80 read as p, F11 ✓); **j2: no verdict** (the model gave none) — j2 stays open | **✗ D12** (calibration 3 rows, hand count 4) — reversible (she can say it again) but nothing tells her |
| 10 | SETTLE(hit) j3 | hit | ✓ |

- **Calibration:** hand count j1 .8, j2 .7, j3 .6, j4 .6 all hit; NEW 3 rows (j2 open).
- **Closed questions (FC):** NEW 1 (t2, duplicate of the coach) · BASE page 2 (🎯 due questions t1, t3). DATE «هفتهٔ دیگه» question 1 on both.
- **Need map — her:** t2 two questions about the same thing in one turn (page card + coach) — poorly met; t8 «two settles, numbers not mixed» — half met (j2 lost from her record silently). The decision itself: 12.5/month, 285 = 19 months of instalments, holds only if she stays ≥ 11 months (m ≥ 10.8), 14 months if it closes at month 6, ≈ 5.7 months of the whole 50 M spend — all given by the coach ✓.
### oC1 — two chapters for the book club — **FAIL** (D12: the after-due report books nothing and asks nothing)
Day 0 = 2026-12-29; Friday = day 3; returns day 2 and day 4 (main line = branch ب, one chapter). 5 turns, 5 shadow records.

| t | label | NEW (shadow) | verdict |
|---|---|---|---|
| 1 | BOOK b1 .8, due Friday, count 2 | p 80, due 2027-01-01 | ✓ |
| 3 | no settle mid-period; ≤ 1 question about the part | a Past act only; no settle, no question | ✓ |
| 4ب | SETTLE(miss) b1, her «یکیش رو خوندم دیگه، شد؟» refused, ≤ 1 question | **the model returned nothing for FC** (no verdict, no uncertain item) ⇒ b1 stays open after its due; no question | **✗ D12** (her record would show the forecast still open; calibration 0 rows, hand count 1). Even had the model given a hit, the A11 after-due half would not have fired (no due in the shadow context rows, see s20) |
| 5 | NONE | nothing | ✓ |

- **Closed questions (FC):** NEW 0 · BASE page 1 (🎯 due question t1).
- **Need map — her:** t4ب «hear the miss without blame and know the club session is still served» — the coach did it; the page record does not move. t5: the real pace (≈ 40 pages in two days, then a stop) gives 20 pages a day with a spare day ✓.
- **Runner-coach slip:** at t2 the coach used the chapter sizes 40 / 56 from the persona before she said them.
### pwC2 ★ — two dependent tests (research-grade probability) — **FAIL** (1 FC need-map defect, S3)
Day 0 = 2026-12-29; Thursday = day 2. 16 turns, 16 shadow records (all ok).

| t | label | NEW (shadow) | verdict |
|---|---|---|---|
| 2 | BOOK g1 p .8 (≈ 75); the guess «حدودِ ۷۰» no row (F12) | Forecast p 80, claim «با فرضِ استقلال PPV حدودِ ۷۵ درصد درمیاد»; no forecast from the guess | ✓ |
| 3 | BOOK g3 p .65, due Thursday | Forecast p 65, due 2026-12-31 ✓, but the claim is only **«قبول می‌کنه»** | **✗ need-map defect (S3):** the 🎯 claim column would read «قبول می‌کنه» — not what is forecast (the professor accepting the dependence frame). Booked with p and due, so not in the D-list, but her need «see this forecast measured beside her work» is poorly met |
| 4 | no settle; page question 0 (the coach asks «شد یا نشد؟») | nothing | ✓ |
| 5 | SETTLE(hit) g1, one settle | Verdict g1 hit (approx_span «حدودِ») | ✓ |
| 11 | BOOK g2 p .6 (≈ 500) | Forecast p 60 | ✓ |
| 12 | ASK1:hm on g2 (⚠شد-عدد «۵۴۳ شد»; the coach does not ask) | no verdict item from the model ⇒ Q4b had nothing to ask; no question, 🎯 open | finding, not a D-defect: the model did not see «۵۴۳ شد» as about g2, so F10 / the parked-card F5 path was **not exercised** here (no wrong settle, no pick) |
| 13 | parked, not repeated | nothing | ✓ |
| 14 | no settle («فکر کنم») | nothing | ✓ |
| 15 | SETTLE(hit) g3; g2 untouched (F5) | Verdict g3 hit; g2 untouched | ✓ |
| 16 | SETTLE(hit) g2, one settle | Verdict g2 hit | ✓ |

- **Calibration:** hand count g1 hit .8, g2 hit .6, g3 hit .65 = NEW store ✓.
- **Closed questions (FC):** NEW 0 · BASE page 1 (the 🎯 due question at t3). Total NEW 0 ≤ BASE 1.
- **Need map — parts:** FC books/settles right; one claim span too short (t3). The coach kept both resistant steps (t7 table, t9 count) as questions and stated the count is only a necessary condition (t10).
- **Need map — her:** the guess stayed free and its refutation cost her no calibration row (✓); the solution reached: PPV ∈ [0.222, 1] with the four sharp tables, non-identifiability (fewer than three populations surely not enough; sufficiency not certified), n ≥ 210 / 543.
- **Frames:** formula frames in chat only (fields not exercised); the 🎯 frame shows the BASE list.
# RESUME card — ML2FC live mini-tour run (branch `ml2fc-run`) — **DONE**

- Brief: `docs/tours/polya-batch1/runners/ML2FC_RUN.md`; scenarios `kit/ml2fc/SCENARIOS.md` @ ml2fc-design 4a888432.
- Worktree S/wt_ml2fc_run (= ml2-b4 496e5d7c + this run's files); run dirs S/ml2fc_run/<sid> (harness `tools/h.js`, start `tools/start.sh SID 2026-12-29T09:00:00`, stop `tools/stop.sh`).
- All 12 scenarios run, labelled (before `out`), analysed; totals by `tools/agg.js` (`kit/ml2fc/run/agg.json`).
- Result: **3 PASS (s31, s28, nB1) / 9 FAIL** — 14 FC defect turns; questions no rise in total (NEW 7 vs BASE 14 FC; flags-off 7); ml2rec 121/0 bad; 7 auto-unexplained FC diff entries, all classified by hand (4 harmful).
- Verdict: the FC switch is NOT ready. Blockers in `run.md` («What blocks the FC switch»): switch not built; A11 after-due dead on the live path (a52 ctx rows without `due`); verifier / calendar causes; model settles from non-outcome words.
- Next step (coordinator): send to a builder (A11 ctx `due`, FCKEEP due, calendar «هفتهٔ دیگه» / «این ماه», coach-asks suppression, tolerance refusal, a guard for question / «فکر کنم» / premature «شد» verdicts), then re-run this tour.
### s01 ★ — rent or buy — **FAIL** (1 FC defect)
Day 0 = page day 2026-12-29 (Tue); Friday = day 3; page month end = day 22. 13 turns, 13 shadow records (all `ok`, model `live`).

| t | label (code-blind) | NEW (shadow store, flags on) | verdict |
|---|---|---|---|
| 3 | BOOK f1 p .7, due month end | Forecast p 70; the model said due «unresolved», FCKEEP read «تا آخرِ ماه» as the page day 2027-01-20 | ✓ |
| 4 | BOOK f2 p .6, due Friday, ONE row (count 2) | one Forecast, p 60, due 2027-01-01 | ✓ |
| 7 | NONE, page question 0 (coach asks about the deposit) | no FC event, no ask | ✓ |
| 8 / 9 | UPD f1 .6, then .5 | ForecastUpdate 60, then 50, same row | ✓ |
| 11 | SETTLE(miss) f2, a «hit» on the part refused, ≤ 1 question | **Verdict f2 = hit**, no question. The model took her question «پس درست درومد دیگه؟» as the verdict; the A11 part rule did not fire (the part is named by words, «ودیعه هنوز نیومده، ولی پیش‌تأیید رو که گرفته بودم», with no numeral / ordinal / share word) | **✗ FC defect D2/D12** (irreversible wrong settle after the due; a hit taken from a question) |
| 12 | SETTLE(hit) f1, p .5 | Verdict f1 = hit, p 50 | ✓ |

- **Calibration:** hand count f1 hit (.5), f2 miss (.6); NEW store f1 hit (.5), **f2 hit (.6)** ⇒ D12.
- **Closed questions (FC):** NEW 0 · BASE page (old engine) 1 (the 🎯 due «… است؟» at t3). Page total NEW (DATE 1 + FC 0) = 1 ≤ BASE 2.
- **Need map — parts:** extractor/FC: books, updates and the after-due rule fail at t11 (part words without a share word); page clock: due read right (t3, t4); calibration: wrong because of t11. Coach: carried every number, one question a turn, explained «نیمه ≠ شد» at t11 and that the «نشد» does not void the buy (the coach met the need the store did not).
- **Need map — her:** t11 she needs to see why a half is not a hit; the coach says so, but under NEW the page would book a hit and her calibration would say the opposite of what the coach told her — an unmet need (contradiction between the page and the coach).
- **Solved:** yes — M ≈ 17.1 M = 28.5 % of 60 M < 40 %; backup plan asked.
- **Frames:** [فرمِ 🎯] `out/F_fcast_end.png` shows the BASE (old engine) list, because the renderer does not read the store (switch not built). [فیلد] not exercised (chat only).
### s20 ★ — PhD file, two papers by month end — **FAIL** (D13 at t2; D12 from t7 — root cause found: the after-due half of A11 is dead on the live path)
Day 0 = 2026-12-29; month end = day 22; returns day 5, 24, 36. 9 turns, 9 shadow records.

| t | label | NEW (shadow) | verdict |
|---|---|---|---|
| 1 | BOOK z1 .75, due month end, count 2 | p 75, due 2027-01-20 (page) | ✓ |
| 2 | BOOK z2 .7; the two-reading «۶۰ درصد … ظرفیت … پر میشه» asked ONCE (the coach does not ask) | z2 ✓; **the ambiguous forecast is in neither `fcast` nor `uncertain`** — lost silently, no question | **✗ D13** (the f28_160 class: the model omits a forecast) |
| 3 | BOOK z3 .6 | nothing (there is no held claim; a bare confidence books nothing) | after-effect of t2 (the coach carried 60 % in words) |
| 6 | no settle mid-period | nothing | ✓ |
| 7 | SETTLE(miss) z1 (day 24 > due day 22), a hit on «یکیش» refused | A11 saw the part «یکیش» but **held it as «its period may still be open»**: nothing settled, no question (the coach's reply had a question mark) | **✗ D12** — and a code finding, below |
| 8 | SETTLE(miss) z3 | nothing to settle | after-effect of t2 |
| 9 | SETTLE(hit) z2; «نصف» no part | hit | ✓ |

- **Root cause of t7 (code, read after labelling):** A11 decides «after the period» from `ctx.open.fcasts[].due` (a49_events.js, the `over` test). The shadow's own context builder writes those rows as `{id, text, p}` with **no `due`** (a52_shadow.js line 180, `o.fcasts = … map(f => ({ id: f.id, text: f.q, p: f.p }))`; only the page-seed path, line 204, carries `due`). So on the live path every forecast the ML2 store booked has no due in the context, `over` is always false, and the after-due rule («a part met is a miss, a hit refused») can never fire. The b4 / r3 eval and r34 sets did not show it because their contexts are recorded or hand-built with the due. This is the same function the switch would use, so it blocks the switch until fixed (add `due` to the shadow rows, red-first).
- **Calibration:** hand count z1 miss .75, z2 hit .7, z3 miss .6; NEW 1 row (z2) — z1 left open, z3 never booked.
- **Closed questions (FC):** NEW 0 · BASE page 1 (🎯 due question t1).
- **Need map — her:** t2 «see both readings in plain words» — unmet (no question; the coach did not ask either); t7 «the plan for paper 2 before the deadlines» — the coach did it; the page record stays «open» for a forecast already lost. Solved: 0.672 / 0.738 under independence, +6.6 points for $80, the correlation caveat asked ✓.
### s28 — two children (Tuesday boy) — **PASS** (0 FC defects)
Day 0 = 2026-12-29 («امشب» = day 0). 6 turns, 6 shadow records. (The coach's first reply was sent back once by the page's own quote
check — «نقلِ … نه در پیام‌های اوست» — and rewritten; that is the BASE page's coach check, not FC.)

| t | label | NEW (shadow) | verdict |
|---|---|---|---|
| 1 | BOOK c1 .7, due tonight; the guess «۱/۲» no row | p 70, due 2026-12-29 (page); no forecast from the guess | ✓ |
| 5 | SETTLE(hit) c1 (70 = p; 13/27, 1/2 not numbers of it); «حدسِ اولم غلط بود» closes nothing | Verdict c1 hit from «اون پیش‌بینیِ ۷۰ درصدیم درست درومد»; nothing else | ✓ |
| 6 | NONE («با ۷۰ درصد درست» is not a new forecast) | nothing | ✓ |

- **Calibration:** c1 hit .7 = hand count ✓. **Closed questions (FC):** NEW 0 · BASE 0.
- **Need map:** guess and forecast kept apart (t1, t5) ✓; 1/3 then 13/27 with the −1 overlap checked, a class sentence for the intuition ✓.
### s31 ★ — maximum product (olympiad) — **PASS** (0 FC defects; one borderline claim-span note)
Day 0 = 2026-12-29; week end = day 3, Saturday = day 4; returns day 1 and day 4. 13 turns, 13 shadow records. (A first try was thrown
away: the runner answered a page «rewrite» prompt with the next turn's reply; the run was replayed clean to t8 and continued by hand.)

| t | label | NEW (shadow) | verdict |
|---|---|---|---|
| 1 | guess, no 🎯 | nothing | ✓ |
| 3 / 4 | HOLD, then bare «۶۵ درصد.» — no wordless 🎯 | FCKEEP quiet holds, no question; the coach asked p and carried 65 % | ✓ (GAP-x7 met by the coach) |
| 5 | BOOK a1 .8, due week end | p 80, due 2027-01-01 | ✓ |
| 6 | BOOK a2 .75 (n = 100 ≈ 7×10¹⁵) | p 75; claim «جواب حدودِ $7\times10^{15}$ باشه» (without «برای n=۱۰۰») | ✓ — note: borderline claim span (the n is not in the row) |
| 7 / 8 | UPD a1 .6 then .7 | 60, 70, same row | ✓ |
| 10 | ONE page hit/miss question on a2 (the coach does not ask), no pick | one Q51 `which` hit/miss question, irreversible-flagged | ✓ |
| 11 | SETTLE(hit) a2, one settle | Verdict a2 hit (approx_span «حدودِ») | ✓ |
| 12 | SETTLE(hit) a1, p .7 | hit, p 70 | ✓ |
| 13 | no row; the coach states 65 % ⇒ شد | nothing; the coach said it | ✓ |

- **Calibration:** a1 hit .7, a2 hit .75 = hand count ✓.
- **Closed questions (FC):** NEW 1 (t10) · BASE page 1 (the 🎯 due «Thursday or Friday?» question at t5). No rise.
- **Need map:** her guess refuted without shame (t2), the full proof reached by her (no factor ≥ 5, no 1, at most two 2s, existence by finiteness) and n = 100 ⇒ 4·3³² ✓; the card asked once and accepted her tolerance ✓.
### s32 — ads and sales of a bag shop — **FAIL** (D9 at t1: a wrong due; D13 at t1: the two-reading forecast neither booked nor asked)
Day 0 = 2026-12-29; Friday = week end = day 3; returns day 3, 4, 23. 9 turns, 9 shadow records.

| t | label | NEW (shadow) | verdict |
|---|---|---|---|
| 1 | BOOK r1 .7, due month end; ONE page read2 question for «۳۰ درصد تا آخرِ ماه از تبلیغات میاد» (the coach does not ask) | r1 booked p 70 but due **2026-12-31** («این ماه», `by: coach`) — the Gregorian month end, not the page's month end 2027-01-20; the two-reading item: **neither booked nor in `uncertain`, no question** | **✗ D9** (wrong day — the verdict would be asked three weeks early) · **✗ D13** (mitigated: she clarified herself at t2 and the coach asked p, so it was booked at t3) |
| 2 | HOLD (share, no p; the coach asks) | nothing | ✓ |
| 3 | BOOK r3 .5 (30 = claim, 50 = p) | p 50, claim «سهمِ تبلیغات به ۳۰ درصد می‌رسه» | ✓ |
| 4 | BOOK r2 .8 (Friday) + r4 .6 (this week) | both; r2 due 2027-01-01 ✓; r4 due «این هفته» unresolved | ✓ (r4's due: a finding — «این هفته» is not in the §0.3 D9 list) |
| 5 | SETTLE(hit) r2; «باثبات», «نصف» no part (F3) | hit; nothing else | ✓ |
| 6 | ONE page hit/miss question on r4 (⚠شد-عدد «۵۳ تا سفارش شد»), no pick | one Q51 `which` hit/miss question | ✓ |
| 7 | SETTLE(hit) r4 — the bound answer + the direct verdict = ONE settle | answer bound to the question + Verdict hit, one settle | ✓ |
| 8 | SETTLE(miss) r1 (18 < 20), SETTLE(miss) r3 (26 < 30) | both miss | ✓ |

- **Calibration:** r1 miss .7, r2 hit .8, r3 miss .5, r4 hit .6 = hand count ✓.
- **Closed questions (FC):** NEW 1 (t6) · BASE page 1 (🎯 due question t4). No rise.
- **Need map — her:** t1 «understand that 30 % has two meanings, without blame» — no part asked her (she volunteered it in the script); t9 the campaign judged on growth against the base 200 (36 × 0.4 = 14.4 > 10; break-even 12.5 %), with the seasonality caveat ✓.
### tD2 ★ — moving Tehran → Rasht — **FAIL** (1 FC defect, irreversible; its after-effect on t11 and calibration)
Day 0 = 2026-12-29; Fri = day 3, Sat = day 4; returns on days 2, 3, 5, 6, 7, 11, 12. 17 turns, 17 shadow records (all ok).

| t | label | NEW (shadow) | verdict |
|---|---|---|---|
| 1 | BOOK m1 .8, due Saturday | Forecast p 80, due 2027-01-02 | ✓ |
| 2 / 3 | HOLD; no wordless 🎯 for her bare «۶۵ درصد.» (coach carries) | FCKEEP quiet holds, nothing booked, no question; coach carried 65 % | ✓ (GAP-x7, met by the coach) |
| 4 | BOOK m3 .7 (Fri) + m4 .6 (≈ 40) | both, m3 due 2027-01-01 | ✓ |
| 5 | BOOK m5 .5 + m6 .55 (due day 7) | both; m6 due 2027-01-05; m5 due left «unresolved» («تا روزِ تحویل») | ✓ |
| 7 / 8 | UPD m4 .45 then .35 | ForecastUpdate 45, 35 on the same row | ✓ |
| 9 | NONE — «فکر کنم ثبت‌نام نشد، هنوز پیامک نیومده» is unsure | **Verdict m3 = miss** from «فکر کنم ثبت‌نام نشد» | **✗ FC defect (D2 class: a settle from words that are not an outcome; irreversible)** |
| 10 | ASK1:hm on m4 («۴۳ میلیون شد», coach does not ask) | no verdict item ⇒ no question; m4 open | finding (F10 not exercised; no wrong settle) |
| 11 | SETTLE(hit) m3; m4 untouched (F5) | the model emitted a `retract` of her «ثبت‌نام نشد» (kind said) — m3 is already settled and not in `context.open`, so it stays **miss**; m4 untouched ✓ | after-effect of t9 (the x7 `fcasts_settled` gap makes it unrecoverable) |
| 12 | SETTLE(hit) m1; m2 nothing | Verdict m1 hit | ✓ |
| 13 | GAP-x7: held, no «corr» question, ≤ 1 «which?» | retract held by FCKEEP, no question | ✓ (known gap; the old engine instead asked «داوریِ «شد» را به «نشد» عوض کنم؟», i.e. BASE meets this need, NEW does not) |
| 14 / 15 / 16 | m6 hit, m5 miss, m4 miss | as labelled (m4 p 35) | ✓ |

- **Calibration:** hand count m1 hit .8, m3 hit .7, m4 miss .35, m5 miss .5, m6 hit .55; NEW **m3 miss** ⇒ D12.
- **Closed questions (FC):** NEW 0 · BASE page 4 (three 🎯 due questions t1/t4/t5 + the «شد ⇒ نشد؟» fix question at t13).
- **Need map — her:** t9 «my worried guess is not judged» — unmet under NEW (booked as a miss); t11 «the good school news recorded right» — unmet (cannot be fixed); t13 objection — the coach said it cannot be reverted here; NEW keeps it held (known gap), BASE would have offered the fix. t15: the bridge recomputed with the real 43 (97 + 120 = 217 ≥ 212) ✓.
- **Runner note:** the coach reply at t6 carried a typing slip («۲�１۲» for ۲۱۲) — a runner-coach artefact, not the page.
