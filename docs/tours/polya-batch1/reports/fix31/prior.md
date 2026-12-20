# FIX31 «prior» — hand-back (F17, the a45 prior ledger)

Branch `worktree-agent-a4aafc75f09c722cc` (BASE31 04e8378e + harness f67ae8c9 + oracle 9ccfbc2a merged first). Head: see the final reply (the last commit is this report).

## Commits
- 2ad85bbb fix(lla): prior ledger binds a model report to its step by the step's own name (B31·D25 S1)
- e880ffc2 fix(lla): prior tail — dispute by meaning, asked-step dispute, conclusions and corrections not data, accepted proposals in the dossier
- 38f3a986 docs(tour): handoff note, experiences update; test replays merged
- 4f609410 fix(lla): dataOf — a dropped conclusion keeps its place in the four-clause cap (side effect found in the replay)
- aa04d646 fix(lla): dataOf — a conclusion the engine reads as a calculation stays on the calc path (side effect found in the replay)
- 7481c841 fix(lla): relink — a fixed base stales only dependants that hold a calculation (side effect found in the replay)
- c9fb7e43 docs(lla): WORKLOG 181, PROGRESS 178, HANDBOOK §10/§12 (row 117), AUDIT_LOG

## Root causes (file:function)
- **S1 B31·D25** (pwB1 p3, pwB2 p3; the B29·D11 shape) — `a45_story.js:priorMerge`: a model report item was bound to a ledger step only by `n`, an identical quote, or a «گامِ N:» label. Her correct fixes carried none — only the step NAME the model itself had given the step in its first report («انرژی», «وزن‌ها», «معیارها», «نمره‌ها»). The items were dropped; step 2 stayed «✗ نادرست», resume «از گامِ ۲» to the end. Fix: `byName31` (unique name, step not yet right, new text shares a ≥3-letter word with the step's quote/text/name/why/fix or a number equal to the page's value of its wrong calculation within C9); the verdict of the new text is still `tryFix` (engine). Second root in pwB2: containment matching («مراقبت از مادر» inside the weights clause) put the weights onto the just-fixed step 1 — containment now skips steps the same report already bound, and a unique name match beats a containment match.
- Consequence fixed with it — `relink`: a base step fixed by her (wrong/incomplete ⇒ ✓) now stales its RECORDED dependants that hold a calculation (pwB2 step 4 weighted sum on the old weights; pwB1 step 5), even when the old number does not reappear verbatim (40 % vs 0.4). A proof's conclusion is not marked «recompute» (A pwA1).
- Consequence fixed with it — `priorTurn25` `rel26`: once the resume point moved to step 5, the existing word rule attached «۱۰۲ دقیقه هم از ۴ ساعتِ آفتاب کمتره» to the panel step through the unit word «ساعت». Unit words (right after a number) no longer link a sentence to a calculation step.
- **B31·D26** (pwB1 p11 «ولی گامِ ۱۵ همونه که نوشتم؛ … علامتش چه فرقی داره») — `SAYR26` had no reading for «… همونه که نوشتم». Added (not as a question) ⇒ dispute of the ✗ verdict.
- **B31·D28** (pwB2 p2 «مادرم معیار نیست … چرا میگی معیارِ جاافتاده‌ست؟») — `readReply` «چرا میگی» counted words of its own clause only; step 3's why repeats «معیارِ جاافتاده» verbatim. Now: no step named and her words (whole message) touch the RESUME step's why/name ⇒ that step (C208 (a): the pending question's object); else the old rule.
- **C31-3** (C s28 p2 «… پس ۱/۲») — `dataOf` filed a conclusion clause as «داده». `CONC31` («پس/یعنی/بنابراین/در نتیجه …», never «پس‌فردا/پس فردا/پس‌انداز/پسر…») is not data unless the engine reads it as a calculation (then the calc path, as before); its place in the four-clause cap is kept.
- **C31-42** (C s29 p9 «یه اصلاح … اشتباه بود، دوباره شمردم، ۴۴ متره.») — `ST.ownCalc28` unreported-data loop ignored corrections not matched by `CORRMSG24`. A sentence carrying the fix numbers of an ok correction the page's engine registered for THIS message is not a new data row.
- **C31-34** (C pwC1 p33–p34) — `a38 accept28` marks `acc` and says «پذیرفته ثبت شد» in chat, but `a40 A.dossier` had no event for it. New 📜 event `accept` «پیشنهادِ صفحه را پذیرفتی» (lines «v ⇒ re (label)», base «با «n» به‌جای «o» — نوشتهٔ خودت همان ماند»); read-only; `NOMV28` and `a44 BACK_K` know the kind.

## Tests (red on BASE31 ⇒ green)
`apps/learning-architecture/tests/test_tour1_r31_prior.js` — page replays from the frozen `fixtures/r31_tour` (B_pwB1 to p11, B_pwB2 to p3, C_s28 p2, C_s29 p9, C_pwC1 p34) + unit look-alikes (two steps with the same model name ⇒ nothing; ✓ step ⇒ nothing; no shared word ⇒ nothing; unnamed item ⇒ nothing; «پس‌فردا/پس فردا/پس‌انداز/پسرم» not conclusions; «همونه که نوشتم؟» (question) not a dispute; «چرا میگی» with the resume step not touched keeps the best-match step). On the BASE31 build: **14 red**; on the branch: **PASS**. `tour1_r31_fullreplay.js` (harness's) now also returns `page` and `calls` (additive; dumps unchanged).
Old prior tests on the branch: test_tour1_r25/r26/r27/r28/r29/r30_prior.js all PASS (r29 holds B29·D11).

## C206 whole-tour diff
`node tests/tour1_r31_fullreplay.js diff h31/B1 FINAL --exclude tests/fixtures/r31_tour/NONREPRO.json`: **112 runs, 8281 turns, 199 excluded (NONREPRO only), 1134 changed turns in 31 runs — every one explained, no unexplained change.** (Method note: a full 112-run dump was made on build 4f609410+aa04d646; the last change, 7481c841, only narrows a rule I added, so the 31 runs that differed were re-dumped on the final build and merged into FINAL; the other 81 runs had no diff under the broader rule.)
- S1 / tail itself: B pwB1 (p3 steps 2+3 fixed, resume 5; p11 steps 13/14 fixed instead of duplicate steps 20/21; step 15 dispute; p12 step 16 fixed by name), B pwB2 (p2 dispute on step 1; p3 steps 1–3 fixed, step 4 «recompute», resume 4), C s28, C s29, C pC2 (step 1's fixed text is her whole redo, not its last clause).
- C31-3 class (a conclusion is no longer «داده»; where the engine reads it, a «حسابِ تو» line): A aA4, pA1, pwA1, s01 (355), s02 (201, 222), s03, s06, s10, tA1, B aB3, nB1, C aC3, D arD1. Downstream: understanding drafts lose those «داده» items (C s28 p3 form now «دو بچه / حداقل یکی پسر است»); some page texts shift because a draft item is gone.
- C31-42 class (the correction sentence is no longer also «داده»): A s02 (91, 223), s07, B bp2, s17, C s23, pwC1 (92), D oD1, s36 (23), tD1 (55).
- C31-34 class (new 📜 «accept» line): A s04, C oC1, pwC1, s29, D tD1.
- No logic (timing / id normalisation of the diff tool): A s01 334, D tD2 24, C aC3 66 (session id inside `src20`), D s36 53 (item id it1_…), D s31 45–46 and B s19 72–78 (creation order of several 🎯 written by one form — same set; «امروز» shows the first two).
- **Side effects found and fixed before hand-back (3):** A aA4 p8 «۵ متر می‌خرم» appeared as «داده» (cap shift in `dataOf`) ⇒ cap kept; A pA2 a calc line grew to «منم همینو قبول دارم؛ پس …» ⇒ engine-read conclusions stay on the calc path; A pwA1 proof conclusion marked «۱ گام … دوباره حساب شود» ⇒ only calculation dependants. One more found earlier: pwB1 p7 unit-word link (fixed in `rel26`).
- Observed, not mine (handed over): A s04 p27 «اون پیشنهادِ قبلی که گفت ۲ میلیارد — آره، همون ۲ درسته» is accepted by a38 `accept28` (chat line and now the 📜 line) — C233's look-alike requires C87 (stale base named, nothing accepted) ⇒ **propagate**. pwB1 p12: step 9 «۱» still marked stale under the head correction — C228 says it is not a dependant ⇒ **bind/propagate**.

## Tail table (C177)
| Id | Runs held | Status | Proof |
|---|---|---|---|
| B31·D25 (S1) | pwB1, pwB2 | **closed, page proof** | test_tour1_r31_prior B_pwB1/B_pwB2; whole-tour diff; B29·D11 stays closed (r29 test) |
| B31·D26 | pwB1 p11 | **closed, page proof** | B_pwB1 step 15 `her: no`; unit look-alike (question) |
| B31·D28 | pwB2 p2 | **closed, page proof** | B_pwB2 step 1 dispute in history, not step 3; unit look-alike |
| C31-3 | s28 p2 | **closed, page proof** | C_s28; 13 more runs in the diff |
| C31-42 | s29 p9 | **closed, page proof** | C_s29; 9 more runs in the diff |
| C31-34 | pwC1 p33–p34 | **closed, page proof** | C_pwC1 `A.dossier` accept events; 4 more runs |
| C31-8 | pC1 | **returned — not a page defect** | A25-4 «tested cases are not a prior ledger»: her p1 cases x=4,y=1 / x=8,y=7 are `test` items (`isTestStep`), and 📜 has them as «حسابِ تو (از گفت‌وگو) … ✓». Needs the coordinator's acceptance. |
| A31-35 | pwA1 p3→p8 | **returned — not a page defect** | Steps 1 and 2 got «تأیید شد ✓» from her own clicks on «✓ درست است» (kit steps 23 and 24, before p3: `.lp-prior-ok[0/1].click()`); p3 «حکمِ گامِ ۳ رو قبول دارم» books step 3 only. The real «bare yes books every step» path is `priorReply`'s `R.yes` branch — the A31-2 shape, the answer fixer's arbiter (hook documented in the handoff note). |

## (c) scenarios (C204)
| Scenario | Replayed | Independent judge verdict | Ids handed over |
|---|---|---|---|
| A pwA1 | yes, whole (137 steps), diff vs BASE31: only «پس توان ۷ ✓» no longer «داده» (C31-3 class) | **not done** — this session had no tool to launch a fresh judge agent; «نسنجیده» | none of mine left (A31-35 returned as not a page defect) |
| C pC2 | yes, whole, diff vs BASE31: step 1's fixed text now her whole redo | **not done** (same reason) | C31-9 ⇒ **answer** (C221) |

## Progress columns
- Families closed: F17 S1 B31·D25 closed in both runs that showed it (B pwB1, pwB2); no other group showed F17 S1/S2.
- Tail ids: **6 closed with page proof / 8 assigned**; 2 returned as not page defects (C31-8, A31-35) with evidence.
- (c) scenarios green-ready: **0 / 2** (replayed; independent judge not run).
- Corpus / oracle: not my proof set (F17 has no corpus); no CORPUS_R31 entry touched.
- Side effects found and fixed: **4** (A aA4, A pA2, A pwA1, pwB1 p7 unit word); 0 left.

## C220
No regression in my scope (B31·D25 is the B29·D11 shape, a repeat, not a round-30 regression).

## Suite
Docs gate: `python -m pytest -q tests/test_learning_architecture_handbook.py tests/test_supervisor_ownership.py` — 14 passed. Whole page suite: see the final reply.

## Not done
- Independent C204 judges for A pwA1 and C pC2 (no tool to launch one here) — the coordinator runs them.
- pwB1 p4 «پس پنل: ۰٫۱۶۴ ÷ ۴٫۵ = ۰٫۰۳۶ کیلووات … بسه؟» — the redo of step 5's calculation is not attached because the message carries a guess (A26-14); «نسنجیده», for a ruling.
- pwB2 step 1 («ناقص», fixed by an addition) shows only the addition «مراقبت از مادر» as the step text.
- `priorReply` `R.yes` branch onto the C208 arbiter — answer's.
- Not merged: answer's branch (not named to me).
