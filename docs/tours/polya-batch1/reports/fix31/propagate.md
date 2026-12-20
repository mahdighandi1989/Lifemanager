# Round-31 fixer «propagate» — hand-back

Branch `worktree-agent-a925cc22b559d7810` (BASE31 04e8378e + harness f67ae8c9 + oracle 9ccfbc2a merged first). Not pushed, main untouched.
Merged later, on the coordinator's word: prior (worktree-agent-a4aafc75f09c722cc), arith (worktree-agent-a7c5de5931412636b), bind
(worktree-agent-ac470e9b198d7f520, e3ea5507). Docs renumbered to the merge order arith ⇒ prior ⇒ bind ⇒ propagate (WORKLOG 181–184,
PROGRESS 178–181, §12 117–120). On the merged build every r31 test of the four fixers and the correction tests are green (below).

## Commits
2543a17e magnitude across the chain (A31-28, D30-6) · db12ac6a all-data refresh, take-back of amounts, chat-only stale set, ranges ·
b68a60f6 chat path keeps writing order, data corrections only (three old-test side effects closed) · fe18421e chat statement dated, compound take-back,
range ends, red-first test · 8343e902 docs · 57cbea02 / 5bce8a88 / 34ad3029 / 93b22123 / 1cbc86ed fixes found by the C206 diff (take-back label, stale-base
wording by chain root, unit per registry link, undated-record rule narrowed to the ledger recompute) · bf5ff90a docs · merges e67b9b9d (prior), 07ab54f4
(arith), c2830a0f (bind) · this report.

## Root causes (file:function)
1. **The correction registry kept digits, not identity** — `a38_live.js:chain29` stored «۱۱»/«۱۸۵»; the datum's magnitude
   («۱۱ میلیارد», «۱۸۵ هزار») was read only from the current turn's clause (`staleCore25` `magIn27`/`dTxt27`). So the all-current-data
   recompute (`props29` `Dall`) and a second correction whose model `msg` quotes the earlier correcting message («۱۹۰ ـه») read the datum
   in her lines as another quantity: A31-28 (2.2 instead of 2.4), D30-6 (no stale set; the first mark was also superseded away).
   Fix: each registry link carries `cl`/`cl0` (its number with its magnitude word in its own source message) and a datum id; parts carry
   `cl29`/`cid31`; `dTxt27` reads `cl29` (`magTok31`, `mag31Fill`, `numParts0`, `pairs25`).
2. **An open proposal was never re-taken after a later correction of another datum** — `a38_live.js:staleMark`/`A.liveSessStale` kept
   each mark's `re` from the moment it was made; «همون ۲ درسته» (A s04 p27) accepted a proposal built on 6 heirs. Fix: `refresh31` — every
   other open mark re-takes its proposal from the same function (`props29`) with its own chain and all current data (history in `reH`);
   `accept28` names the true stale base.
3. **Equal digits of two data: the first pair in the list won** — `staleCore25` root selection; when the writing-time rule rejected it,
   no other datum was tried (C s23 «÷ ۸» of cake pieces recomputed with the eggs' «۸ ⇒ ۹»). Fix: `alt31` (another datum, `cid31`, whose
   writing time and magnitude fit).
4. **The chat stale engine ran only when the session had no live problem** — `a27_tour.js:retractApply` → `A.liveSessStale`; a datum
   recorded only in the chat (statement, chat ledger, her messages) beside a live problem got no stale set and no registry link, so its
   second correction / take-back had nothing to chain to (C s23 12 ⇒ 15 ⇒ 18 ⇒ 16, «chat-only records»). Fix: run it when no live problem
   produced a stale line, for data corrections (fact/said) only, never ✏️, with the writing-order rule (`ord27`) and writing times
   (`o.ord31`); the old no-live-problem path is unchanged.
5. **Take-back of an amount read as two numbers** — `a27_tour.js:retractCheck` (`bk29`, `nums19b(fix).length === 1`) and `numOnly29`:
   «همون ۲ میلیون و ۴۰۰ درست بود» was «the same value» (A31-20) or stored whole as the value (C31-21). Fix: the a38 amount reader
   (`A.liveOccs30`); take-back words are not part of the value.
6. **A range was not a value the engine knew** — `staleMark`: «بین ۱۴۰ تا ۱۶۰» kept only 140; range ⇐ range found nothing. Fix:
   `range31`, `rangeMark31`, `rangeItems31`, `mergeRange31` (three recomputations through `props29` on a registry copy; monotone ⇒
   «از a تا b», else asked).

## Tests (red on BASE31 ⇒ green)
`apps/learning-architecture/tests/test_tour1_r31_propagate.js` — frozen r31 fixtures replayed to the runners' own turns.
| case (runner's own turn) | BASE31 | branch |
|---|---|---|
| A31-28 A s04 p26 «همون ۵ نفر» ⇒ 2.4 bn / 2400 / 240 | red («⇒ ۲٫۲ میلیارد») | green |
| look A s04 p25 price correction with 6 heirs | green | green |
| C87/C111 A s04 p27 «همون ۲ درسته» ⇒ stale base named, current 2.4, nothing accepted (also prior's hand-over) | red (accepted) | green |
| D30-6 / C142 tD3 p12 «۱۹۰ هم نیست، ۱۹۵» ⇒ 16,380 / 3.62 | red (no stale set) | green |
| look tD3 p11 | green | green |
| C87 tD3 p13 acceptance on 190 ⇒ current 16.38 | red | green |
| C160 tD3 p41 «همون ۷ تا» not a value | red | green |
| chat-only C s23 p17 «۲۴ ⇒ ۳۰» | red | green |
| C142 + identity C s23 p21 «۲۴ ⇒ ۳۶», never «۳ ⇒ ۴» | red | green |
| C31-21 aC3 p45 value 4,200, not the phrase | red | green |
| look aC3 p44 | green | green |
| B31·D37 nB3 p15 range ⇐ range «۱ میلیون و ۷۰۰ ⇒ ۱ میلیون و ۹۰۰» | red («چیزی ثبت نشده بود») | green |
| look nB3 p17 C198 «۴۲ ⇒ ۴۳» | green | green |

9 positives red on BASE31, all 13 green on the branch and on the merged build (outputs: scratchpad prop31/red_base.txt, green_new.txt, m_*.txt).

Kept green (re-run on the branch, one at a time; and again on the merged build with prior/arith/bind: test_tour1_r31_bind_1/2/3, bind_oracle 373/373, r31_prior, r31_arith, arith_replay, arith_replay_b, r30/r29/r27 correction, r26 _acd — all green): `test_tour1_r30_correction` 9/9; `test_tour1_r29_correction` 14/14 and bank 40 pass /
0 fail / 2 nc (unchanged); `test_tour1_r28_correction` 8/8 and bank 34/0/5 (unchanged); `test_tour1_r27_correction` 12/12 (three cases
went red on an intermediate build — B27·D12, C27-14, D27-24 — and were fixed by root cause, commit b68a60f6) and bank 36/36;
`test_tour1_r26_correction` (B) and `_acd` (D26-8 went red on an intermediate build, fixed in b68a60f6) and bank 29/0/1 (unchanged);
R22–R25 correction tests green.

## Oracle (C205 (3)) and corpus
- **Observed properties (the runners' own sentences, 114) — page level, from the whole-tour dumps:** a loose automatic check (every expected `value`
  proposal present after «⇒», ranges shown as «از … تا …», the «پس چند است؟» ask) gives **30/114 on BASE31 ⇒ 35/114 on the branch** (pre-merge dumps).
  It does not penalise extra stale members, so it is an upper bound; manual reading per id is in the tail table.
- **Generated properties (961: correction, look-alikes, second correction, take-back, range, negation):** not run at page level — they need a
  scripted model `retract` per sentence on a reconstructed context, which no harness here provides (the bind fixer's engine-level oracle test
  covers the binding half: 373/373 green, 109 builder_only/unreachable). **Unit-only / not reachable — reported, not claimed.**
- CORPUS_R30_F8: the r30 correction test (9 corpus entries) stays green; no other R30 F8 entry was re-scored.
- `DISPUTED.md`: all ruled (C223–C235); none disputed by this fixer.

## C206 whole-tour diff (all 112 runs, BASE31 dumps h31/B1 vs this branch, `--exclude NONREPRO.json`)
**Result on my own code (1cbc86ed, built without the sibling merges): 112 runs, 8281 turns, 182 changed, 199 excluded by name (NONREPRO).**
Full table: `propagate_c206_diff.md` (next to this report). Dumps: BASE31 `scratchpad/h31/B1`; branch `scratchpad/prop31/NF` (runs without any correction
from the 34ad3029 dump N1/N2 — their code path is never reached; the 24 multi-correction runs re-dumped on 1cbc86ed, N5).

| run | origin turns (intended) | carried turns |
|---|---|---|
| A_s01 | 360 (p68 paint take-back accepted; display «۴۰۰ ⇐ ۷۰۰» mirrors bind-era record) | 361–379 same line; 374/378 runner probe (dossier, mind card «۵۷٪ ⇒ ۵۸٪» because the take-back is now a recorded self-correction) |
| A_s04 | 190 (A31-28 ⇒ 2.4/2400/240), 191 (p27 stale base «۶ نفریم», current 2.4) | 192–194 |
| A_s07 | — | 104 runner probe prints the stale entry's new stored fields (`cl31`, `o27`) — store shape, no page text |
| B_nB3 | 14 (B31·D37 range ⇐ range) | 15–29 |
| B_s17 | 36 (B31·D12), 45 (16.8 ⇒ 16.2) | 10 |
| C_aC3 | 95 (C31-21) | 20 |
| C_pwC1 | 84 (p35 100 ⇒ 180), 85 (p36 100 ⇒ 210), 86 (p37 stale base 6, current 210) | rest |
| C_s23 | 165, 167, 169–174 (chat-only chain: 24 ⇒ 30/36/54/48, 3 ⇒ 3.75/2.4/3.6) | rest |
| D_s35 | — | 31 runner probe lists APP exports (new `liveRange31`, `liveFmtRg31`) |
| D_tD3 | 23 (D30-6), 24 (C87 current 16.38), 53 (C160 «۷»), 57 (range mark, asked) | rest |

**Side effects found by this diff and fixed before hand-back:** A s01 p68 «⇐ «۲٫۷»» label; A s04 p24 «روی «۵»» (was «۴»); C pwC1 p35 «۱۰۰ ⇒ ۱۵۰» (unit lost);
C s23 p18 «۳ ⇒ ۳٫۳۳» (was right «۳٫۷۵»); B nB1/nB2/nB3 proposals after the undated-record rule (nB3 p12 «۹ میلیون و ۸۰۰» back). **Known, not fixed (open):**
C s23 p24 «۳ ⇒ ۴» (oracle 4.8; BASE had no stale line); D tD3 p45 range mark built only on the brother's «۶۰۰ هزار» and asked (oracle 5,880–6,720).
The merged-build diff (with answer/arith/prior/bind/file) is the coordinator's C206 (3).

## C220
**A31-28 is not caused by round 30.** The r31 fixture of A s04 replayed on the round-30 start page (`5c7ce364`, the page the round-30
runners used) gives the same «۲٫۷۵ ⇒ ۲٫۲ … ۲۷۵ ⇒ ۲۲۰» as BASE31. The round-31 conversation (model `retract.msg` = the earlier correcting
message, heirs chain 4⇒5⇒4⇒5⇒6⇒5 around a price 8⇒11⇒12) reached a shape the page had never read right: root cause 1 above.

## Tail table (C177)
| id | status | evidence (page level, r31 fixture replay) |
|---|---|---|
| A31-28 (regression) | **closed** | A s04 p26 «۲٫۷۵ ⇒ ۲٫۴ میلیارد …»; C220: not caused by round 30 |
| D30-6 | **closed** | tD3 p12 stale set 16,380 / 3.62 kept after the second correction |
| A31-20 | closed (paint half) | s01 p68 take-back accepted; the record display still shows bind's digit-level «۴۰۰ ⇐ ۷۰۰» on the paint record (A31-15 shape) |
| C31-21 | **closed** | aC3 p45 «داده: «۴ میلیون و ۲۰۰»» |
| B31·D12 | **closed** | s17 p7 «۱۶٫۸ ⇒ ۱۵٫۱۲، ۲۴ ⇒ ۲۱٫۶», tank asked; p9 «۱۶٫۸ ⇒ ۱۶٫۲» |
| B31·D37 | **closed** | nB3 p15 «۱ میلیون و ۷۰۰ ⇒ ۱ میلیون و ۹۰۰» |
| C29-13 / C29-14 / C30-2 / C30-4 (s23 chain) | partly closed | s23 p17, p21 stale sets now exist and use identity (24 ⇒ 30/36, 3 ⇒ 3.75/3.6); p24 «۳ ⇒ ۴» (oracle 4.8) and p25/p26 still wrong — open |
| C30-9 / D31-25 (chat-only records) | partly | the chat engine now runs beside a live problem (s23, s17, pwC1 p35 «۱۰۰ ⇒ ۱۸۰»); tD1 p26–p28 (D31-25) unchanged — open |
| D31-12 (C199) | partly | tD3 p45 now a range mark, but its only member is the brother's «۱۵۰ هزار × ۴ = ۶۰۰» (bind's collision) and is asked as non-monotone; «۴۲ × ۱۵۰ = ۶ میلیون و ۳۰۰» missed — open |
| A31-19, C31-23 range answers, A31-18, C31-32, D31-11 (C200) | open | the model sends no `retract`; needs a page-registered «پس چند است؟» (C208) — handed to answer/coordinator |
| A31-14 | open | s01 p73: values accepted on 19 not re-staled after the take-back to 18 |
| B31·D9, B31·D19, C31-22, C31-31, D31-10, D31-13, C25-8, C25-15, C28-14, C29-10, C29-12, C30-15, C30-16, D30-7, D30-9, U38 | open | dumps unchanged vs BASE31 at those turns (e.g. tD3 p47 «۱۰ ⇒ ۹», oracle 12; pwC1 p39 no «۱۷ و ۷ نهم») |
| C31-22 (C217 a reproduce first) | reproduced, open | aC3 p51 «میزِ دوم ۸ تیکه می‌خواد» is refused by retractCheck («نشانهٔ اصلاح نبود»): the sentence has no correction marker; the record held «۶ × ۷»? not verified — not a C198 failure as filed |
| A31-27, A31-31, B31·D5, B31·D13, B31·D15, B31·D17, B31·D38, B31·D42, C31-31, D31-37 | open | unchanged vs BASE31 (B31·D42: «۲ میلیون و ۸۵۰» still proposed) |
| bind's hand-overs A31-39, B31·D27, A31-33, A31-42, A31-15, C31-36, B31·D9; prior's pwB1 step 9 | open (A31-28-shape item 1 of prior closed) | not reworked after bind's merge; listed for round 32 |
| A31-22 (arith hand-over, F8-073) | returned | a filing/verdict of «پس ۱۴۰۰ هزار تومن» (no correction, no stale set) — file/arith, not propagation |

Closed with page proof: 6 (A31-28, D30-6, C31-21, B31·D12, B31·D37, A31-20 paint half); partly: 4; open: the rest (≈35).

## (c) scenarios (C204)
| scenario | replayed | independent judge verdict | ids handed over |
|---|---|---|---|
| B nB2 | yes (whole, in the C206 dumps) | **not judged** — no agent tool in this session to launch an independent judge | B31·D42 (mine, open), B29·D2 (forecast) |
| B nB3 | yes | **not judged** (same) | C197 «۲ میلیون و ۱۶۰ ⇒ ۲ میلیون و ۴۳۰» (mine, open), C214 (arith) |

## Progress columns
- families closed: F8 propagation not closed (partial: magnitude/identity, refresh, chat-only, take-back, range built; C200, C197 not built);
- tail ids closed / assigned: 6 closed + 4 partly / ≈45 (launch ids + TAIL_propagate);
- (c) scenarios green-ready / assigned: 0 / 2 (not judged);
- oracle: observed 35/114 loose (BASE 30); generated 961 not run at page level;
- side effects found and fixed: 8 (three by old correction tests: B27·D12, C27-14/D27-24, D26-8; five by the C206 diff: A s01 p68 label, A s04 p24 wording,
  pwC1 p35 unit, C s23 p18 «۳ ⇒ ۳٫۳۳», nB1/nB2/nB3 proposals after the undated-record rule).

## Not done (verbatim)
1. C200 «نه، X نیست» without a model retract and the range/number answer to «پس چند است؟» (A31-18/19, C31-32, D31-11, aC3 p54–p55) — needs the C208 arbiter.
2. C197 percent discount re-derivation (nB3 p14 2,460 vs 2,430; tD3 p38).
3. The range in the datum's own record (shows the low end «۱۴۰»); a range is never registered in the correction registry.
4. Closure misses that need recorded relations the engine does not read (tD3 p47 bags, pwC1 p39, aC3 p44/p53 sums, s16 result line, s19 result, tD1 p26–p28).
5. Acceptances on a later-withdrawn value (A31-14) are not re-staled.
6. bind's hand-overs (A31-39 66, B31·D27 stale set/ratio, A31-33, A31-42 exact 16.5625, A31-15 / C31-36 chat dependants, B31·D9) and prior's pwB1 step 9 — not reworked after bind's merge.
7. The generated 961 oracle properties at page level (no scripted-retract harness).
8. C204 independent judges for nB2, nB3.
9. The C206 diff is of my own code (pre-merge build); the merged diff is the coordinator's (C206 (3)).

## Coordinator rulings received while running
- file (worktree-agent-af6dccd1a1b1122f8): the tA1 pump flow now lives only in her «حدس» line; ruling: her guess «دقیقه‌ای ۲ لیتره» keeps her words and
  gets «⟳ کهنه» with a proposal (C205 (2)). Not merged here (optional); A31-42 stays open with this contract.

## ▶ RESUME (session paused by the owner; resume from here, zero steps back)
**Branch** `worktree-agent-a925cc22b559d7810`. Head = the commit that adds this section (see `git log -1`). Working tree clean. Nothing pushed.
**Merged in:** BASE31 04e8378e, harness f67ae8c9, oracle 9ccfbc2a, prior, arith, bind (e3ea5507). **Not merged:** answer (in coordinator's cee3d560), file.

**Done, with proof**
- Code (a38 `chain29`/`props29`/`refresh31`/`staleCore25` `alt31`·`tOk31`/`range31`…`rangeMark31`/`staleMark`→`staleMark1`/`A.liveSessStale`/`accept28`;
  a27 `numOnly29`/`retractCheck` `bk29`/`retractApply` chat path) — see «Root causes».
- `tests/test_tour1_r31_propagate.js` 13/13 green on branch and merged build; 9 red on BASE31.
- Old correction tests R22–R30 + banks green; sibling r31 tests (bind 1/2/3, bind_oracle, prior, arith ×3) green on the merged build.
- C206 diff of my code: table above; `propagate_c206_diff.md`.
- Docs: WORKLOG 184, PROGRESS 181, HANDBOOK §10 row + §12 row 120, AUDIT_LOG, handoff note `docs/overhaul/handoff-notes/_pending_tour1_R31_propagate_2026-12-18.md`,
  experience `experiences/propagate-a-correction-by-recorded-identity.md`. Docs gate green.

**Half-done**
- C s23 p24 «۳ ⇒ ۴» (a38 `props29` all-data recompute on the chat statement record): wrong proposal introduced by the new chat path (BASE had none).
- D tD3 p45 range (a38 `rangeMark31`): dependant set is the binder's; «۴۲ × ۱۵۰ = ۶ میلیون و ۳۰۰» missed.
- Not done list above (C200, C197, range in record, closure misses, A31-14, bind/prior hand-overs, generated oracle at page level, C204 judges).

**Exact next step**
1. `git merge` the coordinator's latest merge branch (answer + file) or wait for the coordinator to merge this branch; renumber docs to the coordinator's numbers.
2. Fix C s23 p24: probe `node /tmp/.../prop31/probe.js C_s23 173` style (or a replay to the turn «مهمونا ۱۸ تا نمیشن») and inspect which pair roots «÷ ۸» / «× ۲» in
   `A.liveSessStale` (ord31 path); expected 48 / 4.8 (oracle O8-C-s23-party-026).
3. Then bind's hand-overs (A31-39 66 via «۹ = n − 1», A31-42 exact 16.5625 and the guess line ⟳, B31·D27 stale set) using `A.liveQPart31`/`liveForeign31`/`liveUnitClash31`.

**Re-run after any change** (one browser at a time, `LLA_BROWSER_JOBS=1`): `tests/test_tour1_r31_propagate.js`, `test_tour1_r30/r29/r27_correction.js`,
`test_tour1_r26_correction_acd.js`, the bind/prior/arith r31 tests; then the C206 dump of the multi-correction runs
(A_s01 A_s02 A_s03 A_s04 A_s07 A_s09 B_nB1 B_nB2 B_nB3 B_s17 B_s18 B_s19 C_aC3 C_oC1 C_pwC1 C_s22 C_s23 D_aD3 D_arD2 D_pwD1 D_s34 D_tD1 D_tD3 D_s35)
with `tour1_r31_fullreplay.js dump --only …` and `diff …/h31/B1 NEW --exclude tests/fixtures/r31_tour/NONREPRO.json`. Scratch dumps may be lost with the container;
BASE dumps can be regenerated from BASE31 with the same tool.
