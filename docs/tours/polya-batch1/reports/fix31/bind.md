# FIX31 — fixer «bind» hand-back (C205 (1)(2))

Branch `worktree-agent-ac470e9b198d7f520` (worktree). Base: BASE31 04e8378e + harness f67ae8c9 + oracle 9ccfbc2a. Not pushed; main untouched.
Numbering taken: WORKLOG **181**, PROGRESS **178** (first free on this branch; the launch line said 184/181 — the coordinator renumbers).

## Root cause (one, behind every round-31 F8 binding case)
The old value of a correction was found **by its digits** in text, and every record of the corrected message (including her own calculation lines)
was rewritten with the new value:
- `a38 storyFollow26` rewrote her claim line («بنزین ۴ میلیون و ۲۰۰ + … = ۵ میلیون و ۷۰۰» ⇒ «۴ میلیون و ۵۰۰ + … = ۵ میلیون و ۷۰۰» + ✗) — S1 A31-24;
- `a38 coreDiff` cores were digit fragments of compound amounts («۲۰۰ ⇒ ۵۰۰», «۴۰۰ ⇒ ۷۰۰»), and `fixVal0.tryRep`, `numCopy23`, a27 `retractApply.sub`
  (C88 in-place, subst20/19b) found them inside other quantities: «۱ میلیون و ۴۰۰ می‌مونه» (A31-15), «۳ میلیون و ۴۰۰» of the expense list (D31-9),
  the list marker «۱)» (C31-36), the light-hours «۸» (A31-33), the shrubs' «۲ لیتر» (A31-42);
- the copula of her correcting sentence was part of the new value («۸×۸ بود», B31·D8).

## Mechanisms (file:function)
1. `a38 widen31` / `trim31` / `coreDiff` (last wrapper): the pair is the whole quantity (`N [بزرگی] (و N [بزرگی])*`), copula/function words trimmed,
   `ctx31` (quoted fragment) and `cur31`/`fix31` carried.
2. `a38 named28` (Persian ٪), `more31`, `idOf31`, `ident31`; `A.liveRetract`, `A.liveRetractSess`, `A.liveRetractSessApply`; a27 `retractApply` (`D21`):
   a bare model digit binds the quantity her sentence names (when it names more than a decimal separator) or the rate-qualified quantity of the
   quoted fragment («دقیقه‌ای ۲»).
3. Guards on every substitution: `a38 qPart31`, `resAt31`, `sameSrc31`, `foreign31`, `occUnit31`/`unitClash31`, `fixVal0.tryRep` (outside `ctx31`), `numCopy23`;
   a27 `guard31` around `sub` and the C88 in-place branch.
4. Her line never rewritten: `a38 storyFollow26.held31` + `claimLine31`, `staleOf31`, `fill31`, `A.liveStale31Line`/`A.liveStale31View`; a40 `A.dossier` wrapper.
   Her own fix of her line's result still rewrites and re-judges that line (C86).
5. a40 `dedup27.arrow27`: a compound proposal is reversed as one item.

## Tests (red on BASE31 ⇒ green on the branch)
- `tests/test_tour1_r31_bind_{1,2,3}.js` (cases in `tests/tour1_r31_bind_cases.js`) — page level on the frozen r31 fixtures (`tour1_r31_fullreplay.replayRun` up to the turn, rich dump), 11 cases:
  A31-24 (+ look-alike repair line, + resolved after her recompute), A31-15 (+ look-alike), D31-9, C31-36, A31-33, A31-42 (+ look-alike shrub line),
  B31·D8. All 8 positives RED on the BASE31 dumps (h31/B1), all 11 GREEN on the final whole-tour dump; the 3 look-alikes green on both.
- `tests/test_tour1_r31_bind_oracle.js` — ORACLE_R31_F8 binding properties on the page engine (unit-level: generated sentences have no model reply,
  so the chat ⇒ retract page path cannot be reached; the observed sentences are proved at page level above and by the C206 diff).
- Regression banks run green on the final build: r19b coach/live, r20 coach/live, r21 coach/live, r22 correction (bank R22), r24 correction,
  r29 correction bank (R29). Whole page suite: see «Suite».

## Oracle (C205 (3)) — binding properties
| set | green | judged | not judged (reason) |
|---|---|---|---|
| correction / lookalike_natural / lookalike_synthetic / second_correction (phrase_test her + normalised) | **373** | **373** | 109: 17 `builder_only` (C234 ⇒ «کدام …؟», not a binding check); 87 her token not in a single source message (context built from several turns); 5 token not whole in the source clause |
| BASE31 page on the same harness | 286 | 373 | — |
Checks: (1) the pair is the bound datum (value, with magnitude); (2) a same-digit text in her source message is untouched (`must_not_change`);
(3) a claim line of hers holding the bound quantity is held, never rewritten (`her_text_unchanged`). Stale sets, proposals, take-back, range, negation
are propagation properties — **propagate's**. Disputed: none raised. Note for the coordinator: the oracle lists pure-data lines («پمپ باید ۱۲۵ متر
مکعب رو تو ۸ ساعت بده») under `her_text_unchanged`; I keep such data records updating (they are the datum) — see WORKLOG 181 [DECISION].
CORPUS_R30_F8 binding entries: proved through the existing page tests that replay them (test_tour1_r30_correction.js, r29 bank) in the suite.

## C206 whole-tour diff (all 112 runs, every turn; BASE31 h31/B1 vs final; `--exclude tests/fixtures/r31_tour/NONREPRO.json`)
`{"runs":112,"turns":8281,"changed":854,"excluded":199}`; BASE vs BASE (h31/B1 vs h31/B2) = 0. Final dump: a full 112-run dump of f092f826 (2 jobs) + re-dump of A_s07 and B_s11 on the final head (the last delta only removes a stored `edit31` field; those two runs are identical to the previous full dump otherwise). 0 harness-invalid.
Every changed run, explained (a run's count includes the later turns that carry the same changed record):

| run(s) | first turn | what changed | verdict |
|---|---|---|---|
| A_s02 | 226 | A31-24: her trip line keeps words + ✓ + «⟳ کهنه — با ۴ میلیون و ۵۰۰ ⇒ ۶ میلیون»; «ثبتِ از گفت‌وگو «۵۰۰» ⇐ «۲۰۰»» gone; then «✓ … دوباره حساب کردی» | intended |
| A_s01 | 243 | change notes show the whole quantity («۲۱۶ میلیون» ⇐ «۲۱۶ هزار», «۲ میلیون و ۷۰۰» ⇐ «۲ میلیون و ۴۰۰»), msg corr records the whole quantity; A31-15: «۱ میلیون و ۴۰۰ می‌مونه» no longer rewritten | intended |
| A_s04 | 28 | «۱۱ میلیارد» ⇐ «۸ میلیارد» shown whole in notes/msg corr (carried by every later turn: 167) | intended (display) |
| A_s07 | 215 | A31-33: heights «۴، ۹، ۱۳» corrected; light-hours «۸» untouched | intended |
| A_tA1 | 9 | A31-42: pair «دقیقه‌ای ۲ ⇒ دقیقه‌ای ۱٫۶»; «۲۴، ۲۶٫۵» no longer stale; «۱۳ ⇒ ۱۷» stale; g1 not reopened; pump line held «⟳ کهنه» | intended |
| C_pwC2 | 42 | C31-36: «۲٪» in both statements, list marker «۱)» untouched | intended |
| D_tD3 | 29 | change notes whole quantity («ثبتِ «۵۰۰» ⇐ «۲۰۰»» gone); D31-9 «۳ میلیون و ۴۰۰» of the expense list no longer rewritten | intended |
| B_nB1, C_aC3 | 4, 94 | digit-fragment note «۳۰۰ ⇐ ۵۰۰» / «۵۰۰ ⇐ ۲۰۰» no longer emitted (the datum line is reported whole) | intended |
| B_s11 | 49 | B31·D8: «… صفحه ۸×۸ که …», title «دومینو روی صفحهٔ ۸×۸ بی دو گوشه», **plus** now stale «۴۹ ⇒ ۳۱، ۱۰۰ ⇒ ۶۴، ۹۸ ⇒ ۶۲ …» and «این‌جا هم عوض شود؟» for the form and the review problem («۸×۸» not «۸×۸ بود»); 🧭 route titles follow | intended (a correct pair lets the stale engine reach B31·D9's dependants) |
| B_nB2, B_nB3, C_pwC1, C_s23, D_tD1, D_arD2 | 7, 8, 54, 163, 3, 2 | 📜 retract line: compound proposals reversed as one item («۶ میلیون و ۲۴۰ ⇐ ۶ میلیون و ۱۵۰», «۱ و ۹ یازدهم ≈ ۱٫۸۲ ⇐ ۱٫۷۵») instead of the garbled «۶ میلیون و ۶ ⇐ ۱۵۰ میلیون و ۲۴۰» | intended (a40 arrow27) |
| D_pwD1 | 17 | «با «میانگینِ هر مرور ۸ ثانیه» دوباره حساب شود» (copula «بود» trimmed) | intended |
| B_aB3 | 14 | pair label «ماهی ۱۸» / «ماهی ۱۹» instead of «۱۸ میلیونه» / «۱۹ میلیونه» in the stale line and change notes; numbers and proposals unchanged | **side effect, not fixed** (display only: the magnitude word drops from the label; the attempt to keep it broke `numCopy23` — reverted) |
| A_pwA1, A_s05, B_s19, D_tD2, D_s31, D_s35 | 80, 71, 72, 11, 39, 31 | `r.e` (runner probe) list order only (same items); base-vs-base shows the same class (D_tD2, D_s31, D_s35, A_s05) | not a page change (async order) |
| C_tC1, C_tC1t | 85 | `r.e` contains the page file path (LLA_FILE) | harness artifact |

Side effects found by this diff **and fixed before hand-back**: (1) A_s01 «۲۱۶ میلیون، هزار رو اشتباه نوشتم» — her own fix of her result was held
stale (C86 requires rewrite + re-judge) ⇒ fixed (`held31` skips a result-position correction); (2) B_s17 «۰٫۷» vs «۰.۷» — the pair went to «۱۶.۸» and
the stale line was lost ⇒ fixed (`more31`). Also found by the old banks and fixed: r20 RO2/RO5, r21 A21-4/#78 («قیمت ۸ میلیارده» with a bare «۱۱»),
R22 #176 (title «قالبِ ۲۰» with a unit-only identity).

## C220 bisect — B31·D27 (pwB1 p12)
Page built at 0934b820 (round-29 base), a71a5c2f (arith), 81a1e113 (prior), fcc0a19d (correction), 9bb1fda4 (story), 8bcbcf9c (round-30 main),
each replaying the frozen r31 pwB1 to step 22: **identical** output at every commit: «عددهای حساب‌شده از «۱۵»: «۱، ۱٫۵، ۳٫۰۶» … (۳٫۰۶ ⇒ ۳٫۶۷۲)».
(9b3a6276 surface: build/replay produced no output — not re-tried.) ⇒ **not caused by round 30**; it was already the behaviour of the round-29 base
(the round-30 «held» was a different r30 run/context). On this branch the binding is right («۱۵ متر» ⇒ «۱۸ متر»); the stale set and ratio proposal are the
stale engine — handed to propagate.

## Tail (C177)
| id | runs replayed | result |
|---|---|---|
| A31-12 | — | open (statement rewrite drops «اجاره الان»/«ارتفاع» — spanGrow window) |
| B31·D8 | B s11 | **closed** (page: no «۸×۸ بود» in page lines or 🧭) |
| B31·D14 | — | open (non-minimal span «۱۸ هفته تا عروسی بود نه ۱۶ برادرم مونده») |
| C31-17 | — | open («X‌ست نه Y» in a review answer read as a correction) |
| C31-29 | C s23 | **open**: a38 `fixVal` keeps «تا» («۱۵ تا مهمون»), but the a27 chat-statement path still writes «۱۵ تان» |
| D26-50 | — | open (C74: her refuted guess record rewritten by her result correction) |

## Family items
| id | status |
|---|---|
| A31-24 (S1) | **closed with page proof** (A s02 p19, look-alike, resolution after her recompute) |
| A31-15 | binding **closed with page proof**; chat-only dependants not stale ⇒ propagate |
| A31-33 | binding **closed with page proof**; stale «۱۶ ⇒ ۱۸، ۱ ⇒ ۳» wrong ⇒ propagate |
| A31-39 | binding right («۱۰ هزار کاربر» untouched) — proposal 54 vs 66 ⇒ propagate (open) |
| A31-42 | **closed with page proof** (binding, «۲۴، ۲۶٫۵» untouched, g1 kept); exact display 16.5625 ⇒ propagate |
| B31·D27 | bisect: not round 30; binding right; stale set ⇒ propagate (open) |
| C31-36 | binding **closed with page proof**; dependants not stale ⇒ propagate |
| D31-9 | **closed with page proof** |

## (c) scenario
| scenario | replayed | independent judge | ids handed over |
|---|---|---|---|
| B s11 | yes (whole run, final dump) | **not run** — this session has no tool to launch a fresh agent; the coordinator must launch it | B31·D9 (S2) ⇒ propagate (the now-correct pair already produces the stale line «۴۹ ⇒ ۳۱ …» and the «این‌جا هم عوض شود؟» asks); not green-ready |

## Suite
Whole page suite on the final head, 4-job pool (`LLA_BROWSER_JOBS=4 pytest tests/test_learning_architecture_graph_browser.py`): **220 passed** (1:07:53). An earlier run on f092f826~ found 4 red (r23 #109, r26 U6/U38 — a syntax slip in my a27 comment, r28 story bank B179/B180 ✏️, and my own test over the 900 s limit); all fixed and re-proved before this run. Docs gate (`tests/test_learning_architecture_handbook.py`, `tests/test_supervisor_ownership.py`): 14 passed.

## Progress columns
- families closed: F8-binding (a+b) in A, B, C, D — binding half of every round-31 F8 S1/S2 instance closed with page proof; their stale/proposal halves are propagate's.
- tail ids closed / assigned: 1 / 6 (B31·D8).
- (c) scenarios green-ready / assigned: 0 / 1 (B s11 — judge not run, carries propagate's S2).
- oracle binding properties green / total: 373 / 373 judged (482 generated binding-kind properties; 109 not judged with reasons).
- side effects found and fixed: 2 by the C206 diff + 5 by the regression banks; 1 left (B_aB3 label, display only).

## Not done (verbatim)
1. Independent judge for B s11 (no sub-agent tool in this session).
2. Tail A31-12, B31·D14, C31-17, C31-29 (a27 chat-statement path), D26-50.
3. Proposals/stale sets of A31-39, B31·D27, A31-33, A31-15, C31-36, A31-42 exact display — propagate's.
4. The rate-qualified pair drops the magnitude word from its label (B_aB3 «ماهی ۱۸»).
5. Whole-tour dump ran at 3 parallel jobs (not 1) to fit the session; BASE vs BASE determinism and the re-dump of the last-changed runs are noted above.
