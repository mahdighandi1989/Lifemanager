# bind35 — round-35 fixer: binding answers/records to the right plan, problem, tool, record

## ▶ RESUME
- Worktree `S/wt_bind35`, branch `fix35-bind35`, base 804c44bf. Commit locally only, never push. Head src = 2776fa85; `S/bind35/final4.html` = its build.
- Disk was full around 01:37Z: every run that overlapped was discarded and restarted from scratch (repo verified clean/intact).
- RUNNING (from scratch): `S/bind35/NEW_F` dumps of the 16 r34 runs on final4 (`newf_dump.log`); red-first of `test_tour1_r35_bind35.js` on base.html (`t35_base_all.log`). Earlier base group a (before the window) was all-red on ids, look-alikes green.
- Next: full test on final4 (2 groups), diff BASE vs NEW_F + classify (`tools/linediff.py`, `tools/qcount.py`), regressions r33_take/r33_fcast/bind_oracle/r34_disp/r33_stale/r33_bigint/r32_corr, hand-back.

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

## Replay / questions: see hand-back.

## Ids
C31-25, C33-17, B34·D12, B34·D14, R34-D-1, R34-D-15, R34-D-17, A34-28, A34-31, A34-26, A34-24, R34-D-10, B34·D3 / C34-8.
