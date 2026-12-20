# Handoff — Pólya tour round 31, fixer «file», 2026-12-19

(The launch line named `_pending_tour1_R31_file_2026-12-18.md`; the work landed on 2026-12-19, so the file carries the work date.)

Page source changed: `apps/learning-architecture/src/app/a45_story.js` only. Nothing added to a26 AS.SYS. Tests: `apps/learning-architecture/tests/test_tour1_r31_file.js`.

## Functions changed (a45)
- `ST.ownCalc28` — its «دادهٔ بی‌گزارش» loop now calls **`ST.untold31(s, um, ut, OW, have, I, pid, C)`**. The round-28 loop is quarantined as `ST.untold28` (REMOVAL_CANDIDATES: comparison only).
- New: `ST.lblOf31(x)` ⇒ `"u" | "c" | "d" | ""` (her label at sentence start: «نامعلوم‌ها/مجهول‌ها/سؤال‌ها:», «شرط/قید:», «داده‌ها/معلوم‌ها:»); `ST.LBL31`; `ST.unkPieces31(body)` (her enumerators «یکی … ؛ اون یکی …» group the pieces).
- New story kind **`usub`** («نامعلومِ تو (از گفت‌وگو)», EVLOG kind `cunk`). It is NOT `k:"u"`: destination / `goalSentence26` / a27 `st.u` / `feed()` ignore it. stage: if you ever read sub-unknowns, read `usub`, never turn them into the main unknown.
- New: `ST.fcBooked31(s, text)` — true when a 🎯 record of THIS chat (`fcast.src.chat === s.id`) has its `q` inside the text. forecast: this is the only link; if you change where chat 🎯 records keep their chat id, keep `src.chat`.
- New: `ST.ansClause31(s, um, clause)` and `ST.ansParts31` — a clause is an answer (not data) only when the last page/coach turn before `um` asked something (`؟`) AND the clause is a confirmation («… درسته/همینه»), a single bare quantity naming nothing («۶۵ درصد.»), a 🎯 outcome («…: شد/نشد», «۶۰ درصدی»), or a day-of-month adjacent to a month name («۱۵ دی»). **answer (C208 arbiter):** this is a narrow filing guard, not an arbiter; when your arbiter lands, `ansClause31` may consult it (pending question exists ⇒ same result) — do not route arbitration through it.
- `dataOf` skips sentences labelled «نامعلوم/شرط»; `onState` drops a `dataOf` piece that is a booked 🎯 or an answer clause.
- `frames26` — «(دقیقاً) همون مسئلهٔ Y ـه/ست/است» after a deictic subject («این …») is a like-frame (`cop31: true`), so the C31 like-rule applies (no focus switch; un-owned data ⇒ «کدام؟»). Exported for tests as `ST.frames26`.
- `ST.owns(se, pid, at, ev)` — a post-closure rule (`ST.OWN31`, helpers `pkKey31`/`pkAt31`/`newPk31`) was written for D31-4 and is **switched off** (`ST.OWN31 = false`): the whole-tour diff showed it also hid next-day review of the same closed problem (B aB4, B bp1, C s25), because the page splits those messages into a new chat problem with a statement too. Ownership is unchanged from BASE31. D31-4 stays open: the «new problem or back to the closed one» decision belongs before filing (a27 / `closedNew28` / `priorPid27`).

- `clauses()` and `clauseSpans29`: a comma between two digits with no space («۳،۳،۴») is not a clause boundary (D31-7, from arith). Note for arith: a46 `ST.arithClauses` already agrees.
- `a40_dossier.js`, the «کارِ تو در گفت‌وگو» (`chatwork`) line: when the message has a calculation, it now carries `ST.markOf27`'s ✓/✗ line, added only when the verdict contains ✓ or ✗ (B28·D16, from arith).
- Merged arith + prior. `ST.untold31` now carries prior's correction-sentence guard (`RF31`/`isCorr31`). The tour replay keeps both prior's `calls` and arith's `opt.onAsk`.

## Contracts for the other fixers
- A sentence is filed once: never add a second «داده» line for a sentence whose clauses were already filed from the same message (check the union of the message's records, clause by clause).
- Her label decides the class of a labelled line.
- A page-booked 🎯 clause is 🎯 only (C170).

## Side effects for others
- With the whole sentence no longer duplicated as «داده», a corrected datum that the page also filed as «حدس» (A tA1 p7–p8, the pump flow) now lives only in the «حدس» line, and the correction sys line no longer lists a «ثبتِ از گفت‌وگو» row for it ⇒ **bind** (A31-42) should check its binder on the guess line.

## Ids handed over / left
- C31-45 system-question half ⇒ **surface** (not touched).
- C31-4 (aC2): C220 bisect says NOT round 30 (reproduces on 5c7ce364 and 9bb1fda4). Root seen: the opening message's result («ثابت کردم که … = n²», coach `said:["result"]`) never reaches any story (a27 `said` filter on the opening/pasted message), so the chat-born live problem opens at «فهم». Needs the a27 intro/said path ⇒ **stage/answer** decision (a27 owners); not built here.
- D31-4 open (see `ST.owns` above).
- Not built (open, file): B25·D24 inference half and subject-less fragments; C31-5, C31-18, C31-43, C31-45 (problem-slot half), B27·D7, B28·D9, B29·D15, B31·D41, D31-5, A29-13; tail A29-22, A31-37, B31·D3, B31·D36, C31-2, C31-16, C31-33.
- C204 independent judging of the (c) scenarios was not run in this session (no tool to launch a fresh agent) ⇒ coordinator.
