# bind35 — round-35 fixer: binding answers/records to the right plan, problem, tool, record

## ▶ RESUME
- Branch `fix35-bind35` (worktree `S/wt_bind35`), base 804c44bf; never pushed. STATE: DONE except `r32_corr` (running at hand-back, log `S/bind35/reg_r32_corr.log`). Head = last commit of this branch; `S/bind35/final8.html` = build of its src.
- Evidence in scratch `S/bind35/`: BASE/ (base dumps), NEW_H/ (head dumps), diff_h.md, linediff via tools/linediff.py, qcount via tools/qcount.py, test logs t35_*.log, reg_*.log.

## Per id (proof: `apps/learning-architecture/tests/test_tour1_r35_bind35.js`, r34 fixtures; red on base a94f8a8b build, green on head)
| Id | Status | Root (page path that decided) ⇒ now | Flag |
|---|---|---|---|
| C31-25 aC3 p31 | FIXED | a41 dateAnswer multi-day «آره» answered older questions on the same days ⇒ days used by the newest question are spent; only an extra day reaches an older one | BD35_YES |
| C33-17 aC3 p11 | FIXED (close gone) | a41 doneFromHer28 R3 path took her message as the answer to a «روزش گذشت — انجام شد؟» row created in the same turn ⇒ R3 only if that line was shown in chat right before her message. Residual: a new visit (new session) still gets one «… همان ⟨برنامه⟩ بود؟ انجام شد؟» per instalment for a recurring plan | BD35_R3 |
| B34·D12 dB1 p14 | FIXED | a27 showed the model only the last 6 open plans (pl1 dropped); a41 suggested by word overlap a plan the model saw by id ⇒ all due plans listed (≤10), ids logged in `coach.plShown35`; a single seen plan is not suggested (several candidates still get «کدام؟») | BD35_SHOWN |
| B34·D14 | dB2 FIXED · dB3 OPEN (ruling) | a27 plan18 dropped plan.same ⇒ `PR.sameWhen35`: same plan whose day passed + a new day in her words ⇒ one closed question («کدام روز: ۱۰ یا ۱۷؟»), answered ⇒ booked. dB3 (answer to an older waiting «۱۲ یا ۱۴ — کدام یکی؟» with plan.same): booking it changed r33 A_s01's later ✏️ (r34_disp red) ⇒ left as before; ruling: may a model plan.same answer an older (not the latest) page day question? | BD35_SAME |
| R34-D-1 s30 p6 | FIXED | a45 ordinal frame («مسئلهٔ دوم») bound by the page's own list ⇒ conflict with her named problem ⇒ «کدام؟» | BD35_ORD |
| R34-D-15 tD1 p18 | OPEN (ruling) | datum filed under the focused problem; needs a model field naming the problem a report belongs to (no deciding pattern added) | — |
| R34-D-17 tD3 p49 | veto added, NOT reproduced in replay (base replay did not bind to «روپوش»; live did) | a45 «یه X ِ دیگه» no longer names an existing X (R1 veto) | BD35_OTHER |
| A34-28 oA1/s01 📜 | OPEN (ruling) | a45 `importChat` window by word overlap pulls other problems' lines; needs per-item provenance (problem at write time) or the same model field | — |
| A34-31 tA1 p12 | FIXED | a44 tool-loop page reader applied an unnamed «نه» to every arrived tool before the model spoke ⇒ only a tool she named; the model's sys_fit binds the rest | BD35_ARR |
| A34-26 oA1 p13 | FIXED | a38 liveCopyChat read «عوض بشه» in a conditional question about something else, messages later, as «بله» ⇒ read outside conditional/question clauses; unnamed answer only right after the ask | BD35_CA |
| A34-24 aA4 p9, oA1 p14 | FIXED | the day item of a plan the model closed (plan_done) stayed open ⇒ swept (lapsed «done») | BD35_PD (+SHOWN) |
| R34-D-10 tD4 p21/p40, pwD2 p7 (+B33·D12 dB3 p5) | FIXED | a41 fcast33 required verbatim text ⇒ a model-built item is booked when every word/number is hers (this or her two previous messages) and its % is that clause's | BD35_FCB |
| B34·D3 s13 / C34-8 s29, oC1 | FIXED | a27 goalOk33 vetoed «؟» and checked numbers only in the last message ⇒ question text verified by her words; numbers from her session messages; a number she took back never | BD35_GOAL |

## Gates
- `test_tour1_r35_bind35.js`: head NO ERRORS (two groups); base: every id check red (25 named failures), look-alikes green (one look-alike uses a new API ⇒ exception on base).
- bind_oracle 373/373 · r33_fcast PASS · r33_take NO ERRORS (two blocks now run under BD35_GOAL / BD35_SHOWN: the round-33 path; edit named below) · r33_stale NO ERRORS · r33_bigint NO ERRORS · r34_disp / r32_corr: see hand-back · docs gate 14 passed · build --check in sync.
- Edited another owner's test (minimal): `tests/test_tour1_r33_take.js` B_oB1 block ⇒ `['BD35_GOAL']` («۵» there is the number she took back), B_dB1 block ⇒ `['BD35_SHOWN']`.

## Replay (16 r34 runs, 1,601 turns; BASE = base build, NEW_H = head; same harness) — 737 changed turns in 15 runs
| Run | Class | Why |
|---|---|---|
| A_aA4, A_oA1 (p14) | intended | A34-24: no «… انجام شد؟» beside plan_done (+ window/📜 cascade) |
| A_oA1 (p13) | intended | A34-26: the wrong «۵۴» no longer written «به تأییدِ خودش» |
| A_tA1 | intended + window shift | A34-31: her «نه» rejects the patent tool she named, not the market tool; later turns' 10-message windows and the tie flow (build3) follow; r.e file path = environment |
| A_s01 | intended + side effect | `coach.plShown35` in state; a done plan keeps a stale `whenPend` field after the sweep (no line, no Today row — data residue, not shown); card order = environment |
| B_dB1 | intended | B34·D12 ask gone |
| B_dB2 | intended | B34·D14 dB2: «کدام روز: ۱۰ یا ۱۷؟» then «همون سه‌شنبه ۱۰ آذر» ⇒ booked |
| B_dB3, D_pwD2, D_tD4 | intended | R34-D-10 / B33·D12: second forecasts booked (+ their own due questions, needed) |
| B_s13, C_s29, C_oC1 | intended | goal_update accepted; noise «❓ خواستهٔ اصلی» gone (and the later wrong «باشه» close of it) |
| C_aC3 | intended | C33-17 close gone; first-instalment suggestion gone (model saw pl1); new-session one ask; C31-25 doctor not booked |
| D_tD3 | intended | suggestion for a plan the model saw («۴۲ متر … این هفته») gone (partial purchase, was noise) |
| D_s30 | intended | R34-D-1: the turn is not bound to the closed problem (📜 session lines follow) |
| C_s29 r.e 97, A_s01 cards | environment | dossier/time ordering |
Unexplained: 0.

## Closed questions to her (distinct page question lines in these 16 replays): 138 ⇒ 134
Gone: 9 noise/wrong (B34·D3, C34-8 ×2, A34-24 ×2, B34·D12, D_tD3, C_aC3 ×1, C31-25 «کدام؟» item); new: 5 (two 🎯 due questions for newly booked forecasts — needed; B34·D14 «کدام روز؟» — needed; C_aC3 new-session done ask — possible noise, recorded).

## Ids
C31-25, C33-17, B34·D12, B34·D14, R34-D-1, R34-D-15, R34-D-17, A34-28, A34-31, A34-26, A34-24, R34-D-10, B34·D3 / C34-8.
