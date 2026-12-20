# Round-31 fixer «arith» — hand-back (F2/F1)

Branch `worktree-agent-a7c5de5931412636b` (BASE31 04e8378e + harness f67ae8c9 + oracle builder 9ccfbc2a merged first). Page code: `apps/learning-architecture/src/app/a46_arith.js` only.
The answer fixer's branch was not available, so I did not merge it. Numbering: first free on this branch = WORKLOG 181 / PROGRESS 178 (the brief said 182/179; the coordinator renumbers).

## Commits
16ac07b4 C215 + A31-11/A31-21 · 7c0fc480 C214 · 7caff05a C216 · a384182b B31·D23 · 3fbed2eb tail + C208 asker API · 71484550 red-first test + R30 assertions replaced · ff585b64 R30 replay assertion · 171ca7f4 gerund fix found by the whole-tour diff + r31 replay test + prompt tap · 48171182 docs (+ this report).

## Root causes (a46_arith.js)
- **S1 D31-8 (C215)** — `remains30` had no reader for distributions: the receivers' count N was treated as an amount (13 − 6). New: `dist215`/`SHARE31`/`DIST31` give M − N × k with a share, and M mod N without one (r ≥ N ⇒ «؟ نسنجیده»). Word numbers «دو … هشت تا» are read only inside a distribution.
- **A31-11 (C180/C244)**
  - `remains30.sentA` ended a sentence at the decimal point of «۲۱٫۹۶».
  - `st.of` let E come from another sentence.
  - «از ۶۰ میلیون» lost its scale.
  - Now: the sentence's own number blocks a cross-sentence base (`own31`); the of-amount keeps its scale (`ofA`); a bare decimal is a candidate with two readings, and the ✗ names both.
- **A31-21** — «هنوز» was skipped as if C192 applied; it now passes for «کم …».
- **C214** — the `trailOf` ezafe guard now admits «با <name>ِ X» when X is an amount with a scale word, including right after «.».
  - The run's clause starts at «با» (`xa31`/`px31`).
  - In `remains30`, a run that ends in the sentence is the base (`runE31`), and the shortfall is read against the recorded statement.
  - `stmt29` marks «بودجه…» totals (`bud31`).
- **C216** — `chains` names both «/» readings (`rd31`).
- **B31·D23** — `parser.lit` marks reg-widened literals (`regW`). In `chains`, a result that does not fit the number as written, nor her unrounded source in the same message (`SRC31`, `reg.__sub31`), becomes a rounding ask (`ch13`).
- **U26 / D31-30** — `gap31` in `run` (chain reader only, same-length blanks).
- **B30·D10** — `OFRE31` + `stmtAnte31` in `ofPrev29`.
- **A31-36** — `verbs31` after `backPos`.
- **D31-29** — `ST.arithAskApply` writes a 📜 event. `ANS_NO`/`ANS_YES` ignore gerunds («… کردن»); the whole-tour diff found this one.

## Tests (red on BASE31 ⇒ green)
- `tests/test_tour1_r31_arith.js`: 21 claims red on BASE31 (incl. the API section), green now. Every look-alike is green on both builds.
- `tests/test_tour1_r31_arith_replay.js` + `_replay_b.js`: page-level replay of 9 round-31 runs (A s01 only with `ONLY=A_s01`; serial run green) from the frozen fixtures (coach prompt block + 📜): 14 claims red on BASE31, green now; the D tD1 look-alike is green on both.
- R25–R30 arith tests and replays all green. Two R30 assertions were replaced, each with a comment:
  - R30 U26 «نسنجیده» ⇒ ✓ (U26 STILL in round 31);
  - F2-034 «known» ⇒ C214.
- `test_tour1_r30_arith.js`: corpus R30 F2 79/79, up from 78/79.

## Corpus F2 (C178)
- **R30 F2:** 79/79.
- **R31 F2 (430 entries):** compared clause by clause by my own reader-independent comparator against the oracle's clauses.
  - **Equations:** 453 green, 8 at the floor («نسنجیده» where the oracle reads), 18 «DEF» rows, 2 unmatched.
    - None of the 18 is a page defect I could confirm:
      - 4 are comparator artefacts (two claims in one clause: 119, 317, plus 111 and 384);
      - 2 are cases where the page reads the quotient-with-remainder exactly and the oracle asks (166, 226/383);
      - 5 are unit-aware page readings that the unit-blind oracle marks ✗ (184 «۱۳۱ وات», 273 ×2, 272 «≈ ۲۴۷۰», 189 «۰٫۴۳» = C9 rounding of 0.425);
      - 3 are running sums the oracle reads as «1/20 = 4/5» (292, 297 ×2);
      - 192 «۳۵۳ هزار» for 353.16 thousand gives «؟» (C16);
      - 184 «۰٫۵۹» now gives «؟» (the B31·D23 ruling entry says «؟»; the sentence entry says ✗).
    - **One candidate real defect for the coordinator:** 313 «1.015/1.022 − 1 ≈ −0.69٪» gets ✓. The exact value is −0.685%, so the «≈» tolerance accepts the last digit. I did not change it: it needs a C9 ruling on «≈» tolerance.
  - **Remainders:** 72 green (69 on BASE31), 0 DEF (1 on BASE31: D31-8), 15 «disputed» (the page judged where the oracle could not; my second reading agrees with every one), 2 at the floor, 2 silent:
    - 059 «۱۸ صفحه مونده» and 257 «حدود ۱۲۰ ساعت مونده» are datum statements, not remainder claims — sent to the coordinator;
    - 064/406 «۱۸ … ۱۲ … ۶ … ۳ تا می‌مونه» stay «نسنجیده» under C191/C245 (the D runner held p35 that way).
  - **Readings the oracle did not parse:** 151 «نسنجیده»/silent per C246, and 123 page ✓/✗ that C246 requires a second independent reading for. Not done: no independent agent was available to me.

## C206 whole-tour diff
- **Run:** all 112 runs, BASE31 dump `h31/B1` vs this branch `N1`, `--exclude NONREPRO.json`: 331 changed turns in 14 runs; 199 turns excluded by name.
- **Intended:**
  - D tD3 p31 📜 ✓ (S1);
  - A s01 p61 (A31-11 both readings) / p62 («یکی می‌مونه» ✓);
  - A aA1 (A31-36);
  - A s02 / D arD1 (D31-29 📜 answer event; D31-30 ✗ ✗);
  - B aB3 (U26 ✓);
  - B pwB1 steps 3–31 (B31·D23 ask in the prior ledger);
  - C s25 p18–p23 (C216 naming);
  - D pwD1 p32 «۲۸٫۵ به‌علاوهٔ ۳۳ همون ۶۱٫۵ میشه» ✓ (correct look-alike of D31-30).
- **Side effect found and fixed:** D tD1 p25–p80. «هزینهٔ جمع کردنِ موکت» had always been read as «no» to «ضرب کردی؟» (silently, into `arithBad`); my 📜 event made it visible. Gerunds are no longer answers; a targeted re-dump of D_tD1/D_arD1/D_s31 is clean.
- **Not mine:**
  - D s31 t39–t47: 🎯 due-list order. A fresh BASE31 re-dump today shows the same order, so it is the environment or clock, not this change.
  - A tA1 t63 and C tC1/tC1t t85: probes print the page file path. I dumped with an `LLA_FILE` copy, so these are not page changes.
- **No prompt change in the dump:** the dump records page fields, not prompts, so chat-only effects (B nB3 p2/p19) are proved by the replay test.

## Tail table
| Id | Status |
|---|---|
| D31-8 (S1) | **closed — page proof** (tD3 replay: prompt + 📜) |
| A31-11 | **closed — page proof** (s01 p61 prompt + 📜: both readings, own sentence) |
| A31-21 | **closed — page proof** («؟ نسنجیده») |
| C214 / F2-034 (B30·D11) | **closed — page proof** (nB3 p19 prompt: run ✓, shortfall ✓ vs budget) |
| B30·D10 / F2-029 | **closed — page proof** (nB3 p2 prompt: ✗ ۱ میلیون و ۲۰۰ from the recorded hall) |
| C216 / C31-44 | **partial, needs ruling** — both readings are named in the 📜 and the prompt. In both cited examples the all-decimal reading fits (1.2 + 1.3 = 2.5; 1.3 + 1.2 = 2.5), so by C216/C191 itself they stay «؟ نسنجیده». p13 is also disowned («اون اشتباه کرده بود») and has no line. |
| B31·D23 | **closed — page proof** (pwB1 p1 rounding ask; ruling entry «؟»; it was in tension with C13, so the C13 look-alike from her unrounded source keeps ✓ — D aD3) |
| U26 (aB3 p13) | **closed — page proof** |
| D31-29 | **closed — page proof** (arD1 p14 📜 event). The arbiter side (which question a reply answers) is answer's. |
| D31-30 | **closed — page proof** (arD1 p8: two ✗) |
| A31-36 | **closed — page proof** (aA1 p10 label «۶ تا شد یکی هم موند») |
| D26-24 | **not reproduced on BASE31** — the 📜 and the prompt already carry «؟ نسنجیده» for both clauses (B1 dump, D_aD4 t8). A ✗ would need the blade width from another message (C180) ⇒ back to the coordinator. |
| A31-22 | **handed to bind/propagate** (F8-073: a scale clarification of a datum from the previous message) |
| D31-7 | **handed to file** (`a45_story.js` `clauses()` splits «۳،۳،۴» at the digit comma; a46 keeps it whole) |
| B28·D16 | **handed to file** (a45 📜 placement of clause marks beside «کارِ تو» lines; I did not reproduce it) |

## (c) scenarios (C204)
| Scenario | Replayed | Independent judge verdict | Ids handed over |
|---|---|---|---|
| D arD1 | yes (whole run in the dump and the replay test; D31-29, D31-30 now fixed) | **not run** — this session has no tool to launch an independent agent | none left in arith |
| D s31 | yes (dump) | not run | D31-7 ⇒ file; D26-32 (context-block fragment) ⇒ surface; D25-24 («# کارِ پیشینِ تو» for a practice report) ⇒ prior; D31-38 ⇒ forecast |
| A s08 | yes (dump; no change) | not run | A31-30 ⇒ answer (its tail) |

Green-ready: 0/3 claimed. The judge must be launched by the coordinator.

## C220
No regression is assigned to arith.

## Suite
- Docs gate: `pytest tests/test_learning_architecture_handbook.py tests/test_supervisor_ownership.py` gives 14 passed.
- Whole page suite (pytest gate module `tests/test_learning_architecture_graph_browser.py`, default 4-job pool) on head 42663cd3: **219 passed** (1 h 04 min). The first pool run had 2 failures, both mine and both fixed: the register-vocabulary guard of `test_tour1_r26_classify.js` caught a new «قسم» stem in a46, and `test_tour1_r31_arith_replay.js` hit the 900 s per-file cap. That replay is now split into `_replay.js` and `_replay_b.js`; A s01 (380 turns) runs only with `ONLY=A_s01`, and its page proof is the C206 dump (A_s01 t354) plus the passing serial run.

## Progress columns
- Families closed: F2 S1 (D31-8) and the arith S2s (A31-11, C214) in every group that showed them. C216 is partial (needs a ruling).
- Tail ids: 9 closed with page proof (A31-21, B31·D23, B30·D10, U26, D31-29, D31-30, A31-36, plus C214 and D31-8) of 10 assigned. Of the rest: D26-24 is not reproduced, A31-22 is handed to bind/propagate, D31-7 and B28·D16 are handed to file.
- (c) scenarios: 0 green-ready / 3 assigned (judge not run).
- Corpus: R30 F2 79/79. R31 F2 remainders 72 green, 0 page defects, 15 disputed (second reading agrees). Equations 453 green, with one candidate defect (313) sent for a ruling.
- Side effects: 1 found and fixed (gerund answer), plus 1 shown not to be ours (D s31 order).

## Not done
- C246 second independent reading of the 123 page ✓/✗ on clauses the oracle does not parse (needs an independent agent).
- C204 independent judge for D s31, arD1, A s08 (no agent-launch tool in this session).
- C216's two named examples remain «نسنجیده» pending the coordinator's word on the all-decimal reading.
- 313 «≈ −0.69٪» ✓ (C9 «≈» tolerance) — needs a ruling.
- The «answer» arbiter is not merged here. `arithAskApply(..., {noX: true})` is ready for it; until then «نه» to a rounding ask still books ✗ (R26 behaviour), and by code reading (not verified at page level) the B31·D24 reply in pwB1 p2 now meets two pending rounding asks (245 and the new B31·D23 ask), so `arithAnswer` would answer «کدام؟» instead of booking ✗. The answer fixer should consume this through the arbiter (C208 b: a reply naming another object answers none).
