# Audit of the round-31 unmerged fixer branches vs roadmap §10.2 — and inventory of merge31

Reviewer: code-only (no browser, no page tests, no tour). Base for the audit: `merge31` = 23658823.
Rule audited (roadmap §10 item 2): meaning is judged by the model and reported in `coach_state`; the page only verifies; a word pattern may only propose or ask, never store.

## Status
Complete: all six branches (surface, loop, stage, forecast, dates, propagate), the conflict check, and the merge31 inventory (all families; F8 traced call by call).

## Summary — verdicts per branch

| Branch | KEEP | QUARANTINE | SPLIT | RULING-NEEDED | Rows |
|---|---|---|---|---|---|
| surface `a4116897` | 3 | 0 | 0 | 0 | S1–S3 |
| loop `a9655d00` | 11 | 1 (L3) | 1 (L2) | 0 | L1–L13 |
| stage `acea12b8` | 9 | 3 (T3, T5, T6) | 1 (T13) | 3 (T2, T7, T9) | T1–T16 |
| forecast `ae15c438` | 6 | 8 (F1, F3, F4, F9, F14, F16, F17, F18) | 3 (F2, F6, F10) | 3 (F5, F8, F13) | F1–F20 |
| dates `a72941f9` | 7 | 1 (D6) | 3 (D7, D11, D12) | 2 (D9, D13) | D1–D13 |
| propagate `a925cc22` | 8 | 0 | 0 | 0 | P1–P8 |
| **Total** | **44** | **13** | **8** | **8** | 73 |

Merge-readiness caveat: KEEP is a §10.2 verdict only. surface is WIP (no page replay, no whole-tour diff); stage and dates paused before their final whole-tour diff; forecast's report is a WIP RESUME card. Their own reports say so.

## Rulings needed (in full)

Three shared rulings cover most cases; the recommendation for each is given, then the individual items.

- **R1 — veto-only pattern** (a new pattern that only BLOCKS a store). Recommendation: KEEP temporarily when it narrows a page-only pattern→store path that the inventory lists for removal (it stores less; harm reduction until that path itself is quarantined); QUARANTINE when it overrides a MODEL `coach_state` report (that inverts §10.2). Applied: T3, T6 → QUARANTINE; T2, T7, T9, F8, F13, D13 → KEEP temporarily (they are the RULING-NEEDED rows below).
- **R2 — pattern-derived display claim** (nothing stored, but the page states a meaning-judgement as fact). Recommendation: display only from records and model reports; otherwise the neutral wording and let the question ask. Applied: the `CHECK209`/`CHECK209B` phrase branch inside `ST.checked209` (part of SPLIT T13) → drop; keep `arithOk209`, verdict/back events and the model `ansLog` path.
- **R3 — storing her reply to the page's own closed question.** Recommendation: KEEP when (a) the question was the page's own single-object question, (b) the reply is routed to it by `A.ARB` (or is the very next message), (c) only yes/no, which-one, or her verbatim words are stored, and (d) the stored line echoes her words so she can correct it. Anything read beyond that is PS. Applied: F2(b), F5, D5 → KEEP; inventory RT-2 bare part, RT-4, RT-5, RT-6, F8-16 bare part, F8-18, F8-20.

Individual RULING-NEEDED rows:
1. **T2 (stage)** — `ST.notAns209` as a veto inside the page's own `coachPhase0` (`said=false`) and `turnSig` (`resNow=false`). R1 → KEEP temporarily; quarantine together with `solvedSaid → ph="b"` (inventory SO-1) in the stage pilot.
2. **T7 (stage)** — `ansUnk(…, unq209(ut))` and `CLOSE25` needing a digit in `ST.wholeRes`. R1 → KEEP temporarily (narrows page readers SO-4).
3. **T9 (stage)** — `ST.planIdea` «… خوبه؟» keeps a proposed plan at «طرح». R1 → KEEP temporarily (narrows SO-6).
4. **F5 (forecast)** — `cz31` «… پس شد/نشد» answers the page's own settle question. R3 → KEEP.
5. **F8 (forecast)** — `conf31`/`subjOnly31` (+ a76ab7ed) narrow the page-only report detector. R1 → KEEP temporarily (narrows FO-2).
6. **F13 (forecast)** — `PR.bookPred` refuses a text ending in «؟». R1 → KEEP (a punctuation fact, not word meaning; also guards FO-4 harmlessly).
7. **D9 (dates)** — `dayless31` creates a persistent «کدام روز؟» row and an open call from a pattern reading of her intention. Recommendation: QUARANTINE; use the existing `coach_state.plan {when:"next-session"}` and ask «کدام روز؟» only for model-reported dayless plans.
8. **D13 (dates)** — `newObj29` in the free-row candidate filter. R1 → KEEP temporarily.

## What to merge (Step 2), in one line per branch
- **surface:** all three changes (after its own page replay; it is WIP).
- **loop:** everything except L3 (`pickOther31` calls at a44 1968/1971) and the page-only half of L2 (make `extCands` opt-in from the two model-report call sites).
- **stage:** T1, T2*, T4, T7*, T8, T9*, T10–T12, T14–T16, and T13 without the `CHECK209`/`CHECK209B` branch of `checked209`; quarantine T3 (`notAns209` in `finOf`/`wholeRes`), T5 (`x209` label), T6 (`roleplay31` — use `coach_state.role`). (*R1 temporary.)
- **forecast:** F2(a,b), F5, F6 ask part, F7, F8*, F10 ask parts, F11–F13, F15, F19, F20; quarantine F1, F2(c), F3, F4, F6 single auto-settle, F9, F10 auto re-verdicts, F14, F16, F17, F18.
- **dates:** D1–D5, D8, D10, D11(a), D12 ask part, D13*; quarantine D6, D7 removal, D9, D11(b) EVLOG filing, D12 pre-confirmation move.
- **propagate:** all (P1–P8).

Ids that reopen if the quarantines are applied (they stay on the defect list, per OWNER DECISIONS 1): C31-12 (no-report half: tC1, tC1t), B31·D6/B31·D11 (model-overriding half), B31·D6 label half, B31·D4, A31-7, B31·D18 («مطمئنی که X؟» half), C31-40, D31-36, A31-9, C31-41 (single case), A30-14, D31-28 (auto part), C31-39, D31-27, tD4 p44, B31·D32, D31-22 («فرستادم» half), C212/F6-031 (removal half), C213/F6-063/F6-042 (if D9 is quarantined), C182/A31-5/C31-27/D31-35 (label half), A31-6/C203 (move half).

---
# Task 1 — the six unmerged branches

Method: for each branch, the fixer's own non-merge commits in `23658823..<branch>` (79d95131 ignored; the "resolve setup merges" chores touch no `src`), read with `git show <c> -- apps/learning-architecture/src`, plus the branch's `reports/fix31/<name>.md` and handoff note. Line numbers are those of the branch head unless said otherwise.

Verdict key: **KEEP** = verify a model report / ask / display / plumbing / arithmetic of her written equation / A.ARB routing / pattern that only proposes or asks. **QUARANTINE** = page reads her free text by pattern and, with no model report and no question, stores or changes a record/verdict/binding/date/class/stage/forecast. **SPLIT** = both. **RULING-NEEDED** = unclear (recommendation given).

## 1. surface — `worktree-agent-a4116897efe4ae027` (1 commit: 37c67174, WIP, paused; no handoff note)

| # | File · function (lines) | What changed | Verdict | Why | Ids |
|---|---|---|---|---|---|
| S1 | `a27_tour.js` `POLYA_LBL31` / `AS.polyaLbl31` (+5 at ~1955) and `a26_assist.js` `AS.chatTask` (+2 at ~701) | Her own labelled «مجهول: / شرط: / بخش‌های شرط:» sets `sig` ⇒ turn routed to `lla_coach` | **KEEP** | Routing only; nothing is stored. Building the chat problem stays with the pre-existing detector (the comment says so). A routing pattern is a "trigger", and the coach model then judges. | B31·D1 (F22) |
| S2 | `a27_tour.js` `NOSH31` / `noSh31` (new), used inside `regSigns` and `fbSigns` (~3049, ~3466); old reader kept as `AS.R31_QUARANTINE.regSigns30` | Two non-«شما» forms («تمدید/تردید», ambiguous «نرسید/نپرسید») stop counting as «شما» witnesses | **KEEP** | `regSigns` is the verifier of the model's `coach_state.register` (a27 ~3557: `C.reg` is stored only if the model reported `rk` AND her own text shows it). Narrowing a verifier's false witnesses is verification. In `fbSigns` it narrows a pre-existing no-model fallback (see inventory, register family) — it makes the fallback guess less, never more. | A31-3, C31-15 |
| S3 | `a27_tour.js` `regDom26` (accepts no session), `regAll31`, `mtq31`, `A.render` wrapper, new `S.put` hook `_reg31` (~3212–3245) | Re-run the «شما» text pass after all render wrappers and once when the register becomes «شما» | **KEEP** | Display only (rewrites static page text to the already-decided register). Stores nothing. Note: the `S.put` hook sets `S.put._reg25 = true` on the new wrapper — plumbing, harmless. | B30·D1, B29·D3, D26-40 |

surface: KEEP 3 · QUARANTINE 0 · SPLIT 0 · RULING-NEEDED 0. Caveat: the branch is WIP — its page replay and whole-tour diff were never run (its own report says so); KEEP is a §10.2 verdict, not a merge-readiness verdict.

## 2. loop — `worktree-agent-a9655d00531067610` (src commits cff5dcf8, 7209e7cf; handoff `_pending_tour1_R31_loop_2026-12-18.md`)

Line numbers: branch head (a44 / a27 / a38 / a45).

| # | File · function (lines) | What changed | Verdict | Why | Ids |
|---|---|---|---|---|---|
| L1 | a44 `uncAlts` (1287) + `askFit(…, unc)` (1292), summary line (~1216), `sysLines` prompt line (~2010), dossier `li` (~2086) | When the best tool is not clear, every other candidate with ≥1 shared word is NAMED in the same question (`ask.unc`) | **KEEP** | The page asks; nothing stored but the open ask. Removes a word-count pick between unclear candidates (C3). | C31-12 (half 1) |
| L2 | a44 `extCands` (1738) + `tiePick(e,m,opt)` (1750, default now concatenates `extCands`) + `tieAnswer` `byN` (≈1830) | Candidates the page did NOT ask about (from `regDiff`) join the name-matching of her pick | **SPLIT** | KEEP where the name-match verifies a MODEL report: `tieAnswer` `byQuote && yes && span` (1832, model reported fit:true with her quote) and `sysLines` `d.fit === true` (≈1908, model fit report). QUARANTINE where the page reads her raw message with no model report: `tiePick(e, m)` default inclusion of `extCands` reached from `shownNamed` (≈1805) and from `sysLines` page-only `tieAnswer(oS,e,m,…)` (≈1965/1975). Recommended mechanics: make `extCands` opt-in (`opt.ext === true`) and pass it only from the two model-report call sites. | C31-12 (half 2); quarantine reopens C31-12 «کارگاهی» (tC1t) only for the no-report path |
| L3 | a44 `pickOther31` (1821) and its two calls in `sysLines` (1968, 1971) | Her raw message names a not-asked candidate ⇒ `tieChoose` (tool «رسید» = binding to the step) or `e.rejected.push` (rejection) | **QUARANTINE** | Page reads her free text (name overlap + `NEG_T`/`NOFIT` polarity in `tiePick`), with no model report and without asking, and STORES a binding / rejection. A.ARB only says "this is an answer to fit"; which candidate and its polarity are new page guesses. Replace by: ask «منظورت «X» است؟» (store nothing), or wait for the model's `fit`+`pick`. | C31-12 (tC1t, tC1 «از رفتارِ گذشته …» ) reopen for the no-report path |
| L4 | a44 `nameNegFrag` / `NAMENEG31` (1745) used inside `tiePick` | A «نه» that is part of a candidate's NAME is not a rejection | **KEEP** | Narrows a pre-existing reader (stores less, never more). Note: it only matters inside the page-only reader that the inventory lists (loop family); after L3 is quarantined it protects the model-report verification paths. | C31-12 |
| L5 | a44 `sysLines` `qp31` / `mine31` (≈1905–1908) | The MODEL's quote names a candidate of this ❓ ⇒ treat the reply as this question's answer (not the date ask) | **KEEP** | Routing driven by the model's quote; the store that follows is the model's `fit` report. | C31-12 |
| L6 | a44 `FWq` in the sheet path (1454) | A new named item whose only overlap is with the sheet text ⇒ ASK instead of reject | **KEEP** | Turns a page rejection into a question (R27 R7). | B27·D16 |
| L7 | a44 `herStepK31` (1555), call in `sysOpen` (≈1642) | A late sheet whose model-written `where`/`title` says «گامِ N» binds to her own «گام N — …» line | **KEEP** (with a note) | Source of the claim is the model's gap report (`g.where`/`g.title`, a27 gap action); the page verifies it against her own record (her message with that numbered line). Note: it reads a free-text MODEL field with a regex; the clean form is a structured `gap.step` that the model already may send (`stepNamedK`). Recommend the prompt ask for `gap.step` and keep `herStepK31` as the verifier only. | C31-30 |
| L8 | a44 `mootNote31` (1357) + call at moot transition (~1373) | Note under a still-open sheet when its step went moot | **KEEP** | Plumbing/display driven by the page's own state (closed problem), no reading of her text. Outward: writes a note to the host sheet (already the routine channel). | A30-23 (U59) |
| L9 | a44 `unseenLabel31` (1511), `replyGist31` (1486) | Persian label / gist of the ROUTINE's reply in the ⏳/⚠️ lines | **KEEP** | Display; reads the routine's text, not hers; stores only the display reason string. | A31-44, A26-39 |
| L10 | a44 `herT31` wording in `herNo`/`mismatch` (1716–1720) | The line quotes her words instead of claiming «هیچ‌کدام» | **KEEP** | Wording. (The underlying «نه ⇒ reject all» read is pre-existing — inventory, loop family.) | A31-45 |
| L11 | a44 `A.liveCloseHint31` (2107), a27 `closeWay31` (1237) + use in the claim line (~1578), a38 `resultQ` tail `tl31` (~1585), a45 `closeNote31` + `paintStrip` (~2216) | Every "how to close" text names the real path of the moment | **KEEP** | Display/prompt wording from page state. | B31·D30 |
| L12 | a27 post-reply check (`hasNew31`/`okN31`, 5259) | A «ثبت کردم» / «گامِ N درست شد» sentence backed by `live_new` or a `prior` «ok» verdict in the SAME reply is not an unbacked claim | **KEEP** | Verifies the model's reply against the model's own actions; reads no user text, stores nothing. | C31-6, C31-35 |
| L13 | a27 `quotesNotHers23` input `pr31` / `AS._pq31` (5241) | The previous turn's page prompt also counts as "page text" for the quote check | **KEEP** | Verification of the model's quotes; in-memory only. | C31-13 |

loop: KEEP 11 · QUARANTINE 1 · SPLIT 1 · RULING-NEEDED 0.

## 3. stage — `worktree-agent-acea12b889bc6b1ac` (src commits e8ee648d, e3f8f2eb, 6768bbc1, 5a2e9a8e, 0f2dd798, aafe3c74, 8d80a980; handoff `_pending_tour1_R31_stage_2026-12-18.md`)

Two shared rulings are used here and below (they recur in several branches; see "Rulings needed" at the end):
- **R1 veto-only pattern.** A new pattern that only BLOCKS a store (stores nothing itself). Recommendation: KEEP temporarily when it narrows a page-only pattern→store path that the inventory already lists for removal (harm reduction, it stores less); QUARANTINE when it overrides a MODEL `coach_state` report (the page then overrules the model's meaning by a word pattern — §10.2 inverted).
- **R2 pattern-derived display claim.** No store, but the page shows a meaning-judgement as fact (e.g. «حل به نتیجه رسید» vs «هنوز وارسی نشده»). Recommendation: display only from records and model reports; when neither exists, show the neutral form and let the question ask.

| # | File · function (lines on branch) | What changed | Verdict | Why | Ids |
|---|---|---|---|---|---|
| T1 | a27 prompt builder, B162 line `ex31` (1638) | «فرضم اینه که …» adds the «ناتمام — اکتشافی» guidance line | **KEEP** | Pattern only proposes a prompt line. | B31·D6 |
| T2 | a45 `ST.notAns209` / `ASSUME209` / `EXPLORE209` (329–338) used in a27 `coachPhase0` (`said=false`, 2407) and a27 `turnSig` (`resNow=false`, 2224) | Her «ابهامم حل شد» / «فرضم اینه که …» no longer counts as «حل شد» in the PAGE's own pattern readers | **RULING-NEEDED (R1 → KEEP temporarily)** | Vetoes the page-only `solvedSaid` pattern that moves the stage (inventory stage family S-1/S-2). It stores nothing; `rep.result` (model) still wins in `turnSig`. Harm reduction until `solvedSaid → ph="b"` itself is quarantined. | B31·D6, B31·D11 |
| T3 | a45 `ST.finOf` (`if (ST.notAns209(ut, rx)) return false`, ~318) and `ST.wholeRes` (same, ~352) | Same veto applied to the model-reported result (`said:result`, `ph:"b"`) | **QUARANTINE (R1)** | Here the pattern overrules the MODEL's report of a whole answer — the page judges "assumption vs answer" by words. Replace with a model field (e.g. `coach_state.result_kind: answer|assumption|hypothesis`, quoted) verified by quote, or ASK «این جوابِ نهاییِ «مجهول» است؟». | B31·D6, B31·D11 reopen |
| T4 | a27 `C.rep.assume` (2827–2828) + a38 `Q_ASSUME31` / `turn-assume` (~1578, ~1754) | Pattern on a model-reported result sets `assume` ⇒ the page's turn question becomes «گزینه‌ات با دانستهٔ تازه؟» | **KEEP** | `assume` only selects a question; `result` is untouched. Pattern triggers a question. | B31·D11 |
| T5 | a45 `onState` `x209` on the `res` item (627) + a44 `A.ROUTE.model` `ex209` «ناتمام — اکتشافی: … هنوز ثابت نشده» (~744) | Stores the pattern class `x209:"explore"` on the story item, shown in 🧭 | **QUARANTINE** | Stores a class decided by `EXPLORE209` on her text, no model report, no question. | B31·D6 (label half) reopens |
| T6 | a45 `ST.roleplay31` / `ROLE31` (339–340) in `onState` (`said` filtered of u/d/c, `wholeSaid` skipped, ~600) and a27 `unkBy` guard (2829) | «تو شاگرد باش …» ⇒ the model's said u/d/c is dropped | **QUARANTINE (R1)** | Overrides the model's report by a pattern. A model field already exists: `coach_state.role: "self\|teacher"` (a27 STATE_RULE 1381) — use it (role=teacher ⇒ not her unknown) and verify with her quote. | B31·D4 reopens |
| T7 | a45 `ST.wholeRes`: `ansUnk(s,pid, unq209(ut))` (~357) and `CLOSE25` now needs a digit in `rx` (~361; old kept as `A.R31_QUARANTINE.close25`) | Narrow two page-only readers of "answered the unknown" | **RULING-NEEDED (R1 → KEEP temporarily)** | Both narrow pre-existing page pattern→stage readers (`ansUnk`, `CLOSE25`; inventory stage family); store less, never more. | B31·D4 |
| T8 | a45 `ST.wholeRes` `gt209` (~353) | A model `result` that equals the model's own `guess.text` in the same action is not the answer | **KEEP** | Cross-checks one model report against another model report; no reading of her text. | B31·D6 |
| T9 | a45 `ST.planIdea` `nx31` «… خوبه؟» (368) | A plan followed only by «خوبه؟/درسته؟» stays «طرح», not «اجرا» | **RULING-NEEDED (R1 → KEEP temporarily)** | Narrows the page's pre-existing `planIdea` reader (IDEA25); keeps the stage back, stores nothing new. Long-term: model `step.done` / `plan` reports decide. | B s15 p7 (B31·D4 tail) |
| T10 | a27 `guessVerdicts22` `ck31` (5735) + pk scoping (`v.pk`, `gpk`) | Guess outcome from her check message that the MODEL quoted (`C.checkRep.msgs`), page finds it in her messages, numbers must all appear; confirm only, never refute; a verdict only within the same problem (pk) | **KEEP** | Model report (check.msgs) verified against her record + numeric match; pk scoping is a records check. The «نه وایسا» tail-cut is inside the verification. | D31-19 |
| T11 | a27 `chkVerdict` `page31` (~3512, ~3526) | The model's `check` quote found in her own message AND (phrase `chkText209` OR page arithmetic ✓) ⇒ `b.verdict="verified"` | **KEEP** | Store happens only on the model's `check` report verified by quote; the phrase test is an extra gate (stricter). | B31·D22 |
| T12 | a27 `coachLines` `chkDone31` (~1530), a27 `chkAns31` (~2077), a38 `coachCore ok()` (~1706), a38 live list `chkAns31` (~6578) | Check question marked answered / not asked after her check | **KEEP** | Question selection only; nothing stored. | D31-17, B24·D15, B31·D22 |
| T13 | a45 `CHECK209` (+ «وارسی:» label 0f2dd798, + «ثابت کردم / معلم گفت درسته» aafe3c74), `CHECK209B` (8d80a980), `ST.chkText209`, `ST.checked209` (2188–2230) and its use in a44 `A.ROUTE.model` `chk209` (~735) | Phrase patterns decide "she checked"; `checked209` decides the 🧭 line «حل به نتیجه رسید» vs «نتیجه هنوز وارسی نشده» | **SPLIT** | KEEP: `arithOk209` (page arithmetic of her written equation), the verdict/`back` event paths, and the model `ansLog` path added in 8d80a980 (model-reported answered check question). RULING-NEEDED (R2): the `CHECK209`/`CHECK209B` phrase reading inside `checked209` — it stores nothing but shows a verdict as fact and is a live treadmill (the fixer's own RESUME plans two more phrase forms). Recommend dropping the phrase branch from `checked209` and relying on `coach_state.check` (already in the prompt) + arithmetic. | C209 label, A aA2/aA3/aA4 |
| T14 | a40 dossier `sup31` (~305, ~355, ~445, ~457) and a44 `remain`/`dest` «کنار رفت» (~744, ~753) | «حل شد» whose check verdict her own correction superseded is marked | **KEEP** | Display from records (`b.chkSup`, verdict state). | B26·D31 |
| T15 | a45 `unkCore30` `q31`/`q31b` (~135), `qSentence` (~2163) | Trim «ولی …» tail and orphan «» fragment from the 🧭 destination | **KEEP** | Display/wording of an already-stored quote (`unkBy` is gated by the model's `said:u`). | B31·D7, D31-6 |
| T16 | a27 `genTalk` (1111) | «پس برای هر n …» is not talk of generalising | **KEEP** | Only selects the A263 prompt window/question. | B31·D16 |

stage: KEEP 9 · QUARANTINE 3 (T3, T5, T6) · SPLIT 1 (T13) · RULING-NEEDED 3 (T2, T7, T9 — all R1 → KEEP temporarily).

## 4. forecast — `worktree-agent-ae15c438618abc9d2` (src commits 297d4bfb, 7811dbc5, b1bfe820, fdb4f9fb, ac9f7ec0, 233d4e08, 029b6fef, dc2d28ec, c0a6e9bf, a76ab7ed, 31d44a52; handoff `_pending_tour1_R31_forecast_2026-12-18.md`)

Context that decides most verdicts here: on merge31 the 🎯 ledger is booked almost entirely by the PAGE from her text (`PR.bookPred(…, "page")` from `PR.predExplicit` / `apply28` / `read28`), and settled by the page (`PR.predVerdict` / `outcome28` / `verdict28`). There is NO `coach_state` field for a forecast; the only model channels are the guess path (a27 ~3561, `bookPred(…, "model")` when the model's `guess` is quoted and `predTurn23`) and the model action `{"do":"fcast_verdict", id, res, quote}` (a41 ~3023) for re-verdicts. So every change that widens booking/settling from her words is a pattern→store change.

A third shared ruling appears here:
- **R3 reply to the page's own closed question.** The page asked a one-object question («اطمینانِ کدام پیامد؟», «حساب می‌شود؟ شد یا نشد؟») and stores her reply (verbatim words, or the polarity of a yes/no). Recommendation: KEEP when the question was the page's own, the reply is routed to it by `A.ARB` (or is the very next message), and the stored line echoes her words so she can correct it; QUARANTINE any reading beyond yes/no/which-one/verbatim.

Line numbers on the branch head (a41 unless said).

| # | Function (lines) | What changed | Verdict | Why | Ids |
|---|---|---|---|---|---|
| F1 | `confNow31` (2421) used before `PR.whenInfo` in the booking path | «الان ۸۰٪ …» no longer sets the 🎯 due date to today | **QUARANTINE** | Changes the stored due date of a page-booked 🎯 by a new word pattern. | A31-7 reopens |
| F2 | `PR.predExplicit` `CA31`/`confAsk31` (2574) and `apply28` `pz31`/`am31` (2621) | (a) a bare «۸۰٪ مطمئنم» with no outcome ⇒ page asks «اطمینانِ کدام پیامد؟»; (b) her next message is booked as that outcome; (c) if the coach's previous question reads «مطمئنی که X؟», X is booked with her percent | **SPLIT** | (a) KEEP — the page asks and stores nothing. (b) R3 — verbatim reply to the page's own question (recommend KEEP). (c) QUARANTINE — the outcome is parsed by regex from the COACH's text, no model report, no question. | B31·D18 (c reopens the «مطمئنی که X؟» half) |
| F3 | `FUT28` (2772) | More future/subjunctive and prefixed verbs count as an outcome | **QUARANTINE** | Widens the page's forecast detector (more 🎯 booked from her words). | C31-40, D31-36 reopen |
| F4 | `read28` `re29` (2834) | A second percent after «،» is a second 🎯 | **QUARANTINE** | Books an extra 🎯 by pattern. | A31-9 reopens |
| F5 | `PR.predVerdict` `cz31` (3057) | «… پس شد/نشد» at the end of her message answers the page's own «حساب می‌شود؟» | **RULING-NEEDED (R3 → KEEP)** | Reply to the page's own closed settle question (`Q.kind==="res"`); only polarity is read. | C31-38 |
| F6 | `PR.predVerdict` `bn31` (3104) | «بارون نه.» ⇒ settles the one open 🎯 whose words match; several ⇒ «کدام؟» | **SPLIT** | Ask for several: KEEP. Single auto-settle: QUARANTINE — no page question was asked about that 🎯; name+polarity read by pattern and a verdict stored. | C31-41 reopens (single case) |
| F7 | `PR.dateAnswer` `left` filter (3682) | A 🎯 settled this turn closes its due ask | **KEEP** | Plumbing over records. | A31-41, B31·D46 |
| F8 | `outcome28` `conf31` + `subjOnly31` (2975) with a76ab7ed tune (`گفته بودم`, `fv27`) | A sentence with its own new confidence, or naming only the claim's subject, is not a report | **RULING-NEEDED (R1 → KEEP temporarily)** | Narrows the page-only report detector (net effect vs merge31: fewer silent settlements/asks). a76ab7ed re-widens it slightly (claim's own verb) but the combination is still narrower than merge31. | D31-24, A31-8; bank R28 #154/#159/#160 |
| F9 | `trim31` (2654) used in `apply28` booking | Cuts data/reason/condition clauses out of the 🎯 text | **QUARANTINE** | A new pattern decides which part of her sentence is the outcome and stores that text. | A30-14 reopens |
| F10 | `PR.predVerdict` `tb31` (3083), cross-session `F31` (3087), `re31` take-back (3074) | «داوریِ X رو قبول ندارم؛ نشد» ⇒ re-verdict of the named 🎯 (this or another session); «اشتباه کردم … شد» undoes it | **SPLIT** | The asks («شد یا نشد؟», «کدام؟») KEEP. The automatic `reverdict26` / `y.out` rewrites QUARANTINE — the model action `fcast_verdict {id,res,quote}` already exists for exactly this; the prompt hook (a41 ~3040) already advertises it. | D31-28 reopens (auto part) |
| F11 | `PR.predVerdict` end (3081 on fdb4f9fb) | A verdict always prints its own line | **KEEP** | Display; makes an existing store visible. | A31-29 |
| F12 | `PR.predNews31` (4357) + call in the turn hook | Every new 🎯 gets a news line | **KEEP** | Display of records. | D31-20 |
| F13 | `PR.bookPred` `qt31` (2475) | A text that ends with «؟» (or the sentence of hers that holds it) is never booked | **RULING-NEEDED (R1 → KEEP)** | Veto on a punctuation fact of her own sentence (not word meaning); stores less. It also guards the model path, but a question mark is a checkable fact, not an interpretation. | B31·D33 |
| F14 | `dayConf31` / `TW31` / `QW31` (2551–2553), applied in `multi27`/booking | «جمعه ۶۰ درصد …» rewritten to «… مطمئنم»; «و ۳۰ درصد برف» rewritten into a synthesized outcome sentence | **QUARANTINE** | The page rewrites her text and books 🎯 with synthesized wording. | C31-39 reopens |
| F15 | a29 `mind` calibration line (761) | Persian decimal in Brier | **KEEP** | Display. | D31-38 |
| F16 | `score28` `sv` (2899) | A value report («۴۲ تا شد») is a report even with several 🎯 open | **QUARANTINE** | Widens the page's report→settle detector. | D31-27 reopens |
| F17 | `verdict28` `cop31` (2923) | «X بازه» settled by «X باز بود / آماده نبود» | **QUARANTINE** | New pattern that produces a stored verdict. | tD4 p44 (no id in the commit) reopens |
| F18 | `apply28` `L0`/`Lx` «هر دو رو N٪» (2641) + trailing «هر دو» trim | One 🎯 per listed outcome | **QUARANTINE** | Pattern splits her sentence and books several 🎯. | B31·D32 reopens |
| F19 | a40 dossier `lv31` (~150) | A 🎯 booked under the chat problem shows in the 📜 of the live problem it became | **KEEP** | Display from records (`STORY.lived26`). | B29·D2 |
| F20 | a47 `A.ARB` provider `named()` for the settle question (~116) | Numbers / 4-letter words of the 🎯 text count as naming that question | **KEEP** | Arbiter routing only; stores nothing (the consumer's store is F5/R3). | A s05 p26 |

forecast: KEEP 6 · QUARANTINE 8 · SPLIT 3 · RULING-NEEDED 3 (F5 R3, F8 R1, F13 R1).

## 5. dates — `worktree-agent-a72941f9bd351f1fd` (src commits 889c519d, 39a02c50, e05e382c, bf9e4cd9, abb49ddf, 79370e8d, e5d9f045, aa5011cd; handoff `_pending_tour1_R31_dates_2026-12-18.md`)

Context: on merge31 the date reader `PR.herDates` → `PR.datePend` proposes a date as an ASK row («… تاریخ درسته / تاریخ نه»); a date is booked only on her confirmation (or a model `plan.when` verified by `planWhen26`). So pattern work that only creates or shapes an ask row is KEEP; work that removes/moves a booked date, closes a plan, or files a past-act event before she answers is a store. Model fields that already exist: `coach_state.plan {text, when, same, step}` (incl. `when:"next-session"` for a dayless self-promise) and `coach_state.plan_done {id, done}`.

Line numbers on the branch head (a41).

| # | Function (lines) | What changed | Verdict | Why | Ids |
|---|---|---|---|---|---|
| D1 | `PR.planWhen26` `pd31` (3190) | A past month-day that the MODEL reported as past (`plan.when`) is not re-asked as next year | **KEEP** | Verifies the model's `plan.when` against her text's past day; removes a duplicate question. | A31-32 |
| D2 | `PR.herDates` weekday-vs-date block (3296–3320; e5d9f045 merges the act clause `hp` into the same item) | Weekday that disagrees with the written date ⇒ one «کدام یکی؟» row with both days | **KEEP** | Pattern only creates an ASK; nothing booked. | B30·D20 |
| D3 | `PR.datePend` ✏️ filter `nb31` (4151) | In an ✏️ turn only clauses whose text changed are re-read | **KEEP** | Plumbing of the edit diff (C58/C144); reads less. | B31·D39 (F6-044) |
| D4 | `gone31` (3921), `goneLine31`, `PR.dateResolve` `done31` (3662), Today row with «انجام شد / کنار بگذار» buttons (~4281–4296), `PR.dateAnswer` `gone31L` (~3505), `lapsed27` order `dt31` (3683, aa5011cd) | An unanswered ask whose day passed becomes ONE open row «روزش گذشت — انجام شد؟ یا روزِ تازه؟»; «انجام شد» only by her tap | **KEEP** | Driven by the page's own records (date passed, no answer) and closed by her explicit tap; it asks. The `lapsed27` re-order is plumbing (but `lapsed27`'s own "done" reading is an inventory item, dates family). | C211, D31-22, C31-48 |
| D5 | `PR.dateAnswer` «تاریخ نه» on the first reply (e05e382c, several sites ~3527–3561) + `NO25b` / `arbV31` A.ARB gate (79370e8d, 3492) | Bare «نه» / «تاریخ نه» withdraws the page's own date ask, now only when A.ARB says the reply is to the date ask | **KEEP** (R3) | Reply to the page's own closed question, routed by A.ARB; the store is `dateNo` (a withdrawal of the page's proposal). | C211 negative, A31-2 (via answer's migration order) |
| D6 | `verbs28` `re31` (3715; widened `{0,8}` in abb49ddf) | «باید/قراره … بفرستم» now yields the past form «فرستادم» ⇒ her «فرستادم» closes that plan | **QUARANTINE** | Page reads her past verb by pattern and marks a plan/ask done (`lapsed27` "done" ⇒ `P0.lapsed`). The model field `coach_state.plan_done {id, done}` exists for this. | D31-22 («فرستادم» half) reopens |
| D7 | `putOff31` / `LATER31` (3957) + call in `PR.datePend` (~4112) | «X رو بعداً.» ⇒ the booked day is removed (`q.when="next-session"`, `whenHist`, deadline `done/replaced`) and a «کدام روز؟» row opens | **SPLIT** | The «کدام روز؟» ask: KEEP. Removing the booked date and closing the deadline BEFORE she answers: QUARANTINE (pattern decides "postpone" and changes a date). Recommended form: ask «روزِ ⟨X⟩ بماند یا برداریم؟» and change nothing until she answers (or the model reports `plan` with `same:"plN"` and a new `when`). | C212, F6-031 (removal half reopens) |
| D8 | `clauseOk26` `ord31` (3249) | «اولیش ⟨روز⟩» of a course/class she names (no other owner) is ASKED | **KEEP** | Pattern only makes a date clause eligible for the ask row; the negative (another owner) asks nothing. | C212 / F6-050 |
| D9 | `dayless31` (3977) + call in `PR.datePend` (~4114) | Her dayless intention («یه روز … زنگ بزنم», «باید به … زنگ بزنم») ⇒ an open «کدام روز؟» row in «امروز» and an open call for C117 | **RULING-NEEDED** | It asks (good) but it also creates a persistent pending record (Today row + an open "call" that a later «زنگ زدم» closes) from a pattern judgement of "her intention". The model field `coach_state.plan` with `when:"next-session"` exists for exactly a dayless self-promise. Recommendation: QUARANTINE `dayless31` and ask «کدام روز؟» only for model-reported dayless plans. | C213, F6-063, F6-042 |
| D10 | `unL31` (3480) | Wording of the «بی‌جواب ماند» line for «کدام روز؟» rows | **KEEP** | Wording. | A31-1 |
| D11 | `relPast31` (3793) in `pastActs30` (3788) | «ماهِ پیش رفتم بانک» is a past act: (a) it no longer closes a future plan; (b) it is logged as an EVLOG «کارِ گذشته — ماهِ پیش» event | **SPLIT** | (a) veto on a page-only closing path — R1, KEEP temporarily. (b) QUARANTINE — widens `pastLog30`, which files a dossier event from a pattern reading of her sentence, no model report, no question. | C182, A31-5, C31-27, D31-35 ((b) reopens the label half only) |
| D12 | `clauseOk26` `fell31` (3222) + `PR.datePend` move block (4143) | «X افتاد ⟨روزِ آینده⟩» is not a past report; the matching booked plan/deadline is moved: `when="next-session"`, `whenPend={date}`, deadline closed `replaced`, then asked «(به‌جای …)» | **SPLIT** | Treating «افتاد ⟨future day⟩» as a date clause that is ASKED: KEEP (R1-style narrowing of PAST25 + ask). Matching the booked act by `sameAct28` and removing its date/closing the deadline BEFORE she confirms: QUARANTINE (same mechanics as D7). | A31-6, C203 (move half reopens) |
| D13 | `PR.dateAnswer` `newObj29` in the free-row candidate filter (3545) | A clause naming a new act never answers another act's «کدام روز؟» row | **RULING-NEEDED (R1 → KEEP temporarily)** | Narrows the page-only reader that binds a bare date to an open row (stores less). | C31-26 (F6R31-231) |

dates: KEEP 7 · QUARANTINE 1 · SPLIT 3 · RULING-NEEDED 2 (D9, D13).

## 6. propagate — `worktree-agent-a925cc22b559d7810` (src commits 2543a17e, db12ac6a, b68a60f6, fe18421e, 57cbea02, 34ad3029, 5bce8a88, 93b22123, 1cbc86ed; handoff `_pending_tour1_R31_propagate_2026-12-18.md`)

Context: every propagate change runs DOWNSTREAM of a verified model report — `coach_state.retract {msg, key, what, fix, old?, rests?}` checked by `A.liveRetractChat` / a27 `retractCheck` (the quote is in her earlier message, the fix in the current one). After that, the page works on its own records: which written occurrences carry the corrected datum (digits + magnitude + unit + writing time + registry chain), recomputation with all current data (`props29`), and proposals she must accept. That is records/units/arithmetic, which §10.2 allows. No change here reads new MEANING from her free text.

| # | File · function | What changed | Verdict | Why | Ids |
|---|---|---|---|---|---|
| P1 | a38 `MAG31`, `magTok31`, `mag31Fill`, `chain29` (cl/cl0), `numParts0` (cl29), `staleCore25` `dTxt27`; 34ad3029 unit from source (`unitAt`) | Each registry link keeps the magnitude/unit of its number as written in its own source message | **KEEP** | Units/magnitude of a number she wrote, read from the record the link points to. | A31-28, D30-6, C pwC1 p35 |
| P2 | a38 `staleCore25` `tOk31`/`alt31` (+ `cid31`, `oth31`, `und31` in 1cbc86ed/93b22123) | With equal digits in two data, the datum is chosen by writing time, unit and registry chain root | **KEEP** (note) | Records check (time order, unit family, chain id), not word meaning. Note for the F8 pilot: the model already reports `retract.key = "datum:نام"`; the pilot should make that the binding and keep `alt31` as the verifier. | C s23 (C142), C205 |
| P3 | a38 `refresh31` + `staleMark` | Every open stale mark re-takes its proposal with all current data (history in `reH`) | **KEEP** | Arithmetic over records; proposals stay proposals (accepted only by her). | C89, C87 (A s04 p27) |
| P4 | a38 `range31`, `rangeMark31`, `rangeItems31`, `mergeRange31`, `fmtRg31`, `midRaw31` (+ fe18421e range-end magnitude, `old31`) | A range correction is recomputed at both ends; non-monotone ⇒ asked «کدام سر؟» | **KEEP** | Arithmetic on the model-reported `fix`/`old`; asks when ambiguous. | B31·D37 |
| P5 | a27 `numOnly29` (compound amount via `A.liveOccs30`; take-back words «همون/درست/…» not part of the value) and `retractCheck` `bk29` / `fv31` / `fm31` (compound take-back, shown in her scale) | The value of a take-back is the amount, not the phrase | **KEEP** | Number/amount reading of the MODEL-quoted `fix`, matched to the registry; no new meaning decided. | A31-20, C31-21, C160 |
| P6 | a27 `retractApply` `liveSt31` / `ord31` (db12ac6a, b68a60f6) and a38 `A.liveSessStale` (`ord27`, `at31`, `dg31`, `stmtHist` dating) | The chat stale engine also runs beside a live problem, for data corrections (`what` fact/said) only, with the writing-order rule | **KEEP** | Plumbing driven by the model's `what`; dating by matching record texts to her messages is a records check. | C30-9, D31-25, C205 |
| P7 | a38 accept path `base31` (57cbea02, 5bce8a88) | «another datum changed» decided by registry chain root, not by text | **KEEP** | Records check; removes a text comparison. | C87 |
| P8 | a27 (57cbea02/fe18421e) take-back base wording | Wording in her scale | **KEEP** | Display. | — |

propagate: KEEP 8 · QUARANTINE 0 · SPLIT 0 · RULING-NEEDED 0.

## 7. Conflicts between branches (same function edited by two or more)

Textual check: `git merge-tree --write-tree` for all 15 branch pairs reports NO conflict in `apps/learning-architecture/src` (conflicts are only in docs/handbook/bundle files). The logical overlaps (same function, different hunks) are:

| Function (file) | Branches · rows | Nature | Merge note |
|---|---|---|---|
| `PR.dateAnswer` (a41) | dates (D4 `gone31L`, D5 `NO25b`/«تاریخ نه», D13 `newObj29`) · forecast (F7 due-ask `left` filter at its end) | Same function, separate hunks; both change which open asks survive a turn. | Merge dates first, then forecast; re-run both r31 tests on the merged build (F7 filters `left`, which dates' `gone31` now also feeds). |
| `coachLines` (a27) | stage (T1 B162 line, T12 `chkDone31`) · loop (L11 `closeWay31` in the claim line) | Same prompt builder, additive lines. | No logic interaction. |
| `coachCore` (a38) | stage (T4 `turn-assume`, T12 `ok()`) | stage only; loop edits the neighbouring `resultQ` (L11). | Adjacent hunks. |
| a40 dossier | stage (T14 state lines ~305/355/445/457) · forecast (F19 🎯 events ~147) | Different functions. | Additive. |
| a45 | stage (`ST.finOf`, `ST.wholeRes`, `onState`, `CHECK209`/`ST.checked209`, `unkCore30`, `qSentence`) · loop (`paintStrip`) | Different functions. | Additive. |
| a44 | stage (`A.ROUTE.model` remain/dest) · loop (`askFit`, `tiePick`, `sysLines`, `A.liveCloseHint31` …) | Different functions. | Additive. |
| a27 `regSigns` / `fbSigns` / render hooks | surface only | — | — |
| a27 `retractApply` / `retractCheck` / `numOnly29`, a38 stale engine | propagate only | — | — |

Two verdict-level interactions matter more than text: (1) forecast F2(b)/F5 (R3) and dates D5 (R3) store replies to the page's own questions — whatever is ruled on R3 should be ruled once for both; (2) stage T13's `CHECK209` and loop/propagate do not overlap, but stage's own RESUME plans more `CHECK209` phrases — stop that per R2.

---
# Task 2 — inventory on merge31 (23658823): where the page decides meaning from her text by pattern AND stores it

Method (code only): (1) every store site tagged as hers or the page's (`by:"page"`, `by:"her"`, `src:"her"`, `kind:"her-words"`, `bookPred(…,"page")`, `fixed.by`), (2) every correction / negation / take-back regex constant and each of its call sites, (3) the `coach_state` contract (a27 `STATE_RULE` 1381, `STATE_X` 3623, `AS.DO.coach_state` wrappers 2744/3589/4932/5038/5453, a44 prereq 379) and the model actions (`fcast_verdict` a41 3023, `deadline`/`deadline_done` a33 49/62, `promise_done` a27 3295, `live_new`, `chat_solved`). F8 was traced call by call; the other families list the main store sites found by (1)–(2), not every helper regex.

**Model fields that already exist** (a27 STATE_RULE / STATE_X; a44): `ph`, `said[]`, `ans[]`, `stuck`, `fail`, `role: self|teacher`, `nat`, `plan {text, when, same, on_guess, step}`, `plan_done {id, done}`, `defer {what}`, `taste`, `register`, `guess {text, q}`, `check {msgs}`, `step {step, done, what, match}`, `result`, `guess_res {id, res}`, `retract {msg, key, what, fix, old, rests}`, `prior` (verdicts of prior steps), `prereq`/`prereq_res`/`learned`/`cause`; actions `fcast_verdict {id,res,quote}`, `deadline`, `deadline_done`, `promise_done`, `live_new`, `chat_solved`. **Missing:** no field for a new 🎯 forecast (only the guess path), no field for "this reply answers which page question", no field for the date of an act other than `plan.when`, no field for "this sentence is data / result / assumption" beyond `said`.

Column "Kind": **PS** = pattern decides and stores (no model report, no question) — the target of §10.2; **PV** = pattern VETOES a model report (stores nothing, but overrules the model — the F8 treadmill); **R3** = stores her reply to the page's own closed question (see ruling R3); **ok** = listed for completeness, already §10.2-compliant (model-backed, arithmetic, or ask-only).

## F8 — corrections (complete trace)

| # | File · function (line) | Her-text pattern | What it stores / blocks | Kind | Model field that can carry it |
|---|---|---|---|---|---|
| F8-1 | a27 `retractCheck` (4235) gate `!CORR20.test(own)` (4242); `CORR20` = `CORR19b` (3965, re-extended at 3977–3992 seven times) + `CORR_PAIR30` (4226) | «اشتباه گفتم / منظورم / نه، … درسته / X نیست، Y / X بود نه Y …» | Rejects a model `retract` whose current message lacks a listed correction wording ⇒ nothing is corrected | **PV** | `retract` itself (msg/fix quotes already verified below). Replace the wording gate by: quotes verify ⇒ accept; quotes verify but no sign ⇒ ASK «اصلاحِ ⟨msg⟩ به ⟨fix⟩؟» |
| F8-2 | a27 `retractCheck` `fixQ22(own, fix) && !CORR19b` (4243) | question shape | Rejects as "a question, not a correction" | **PV** | `retract` (model already judged); ask if ambiguous |
| F8-3 | a27 `retractCheck` `OTHER_ERR19b` (3972, used 4244) | «تو اشتباه گفتی / دوستم گفت …» | Rejects as "someone else's error" | **PV** | `retract` (prompt already says "not the coach's or another's error") |
| F8-4 | a27 `retractCheck` `REJ29` (4330, used 4304) | «جوابم غلط بود …» | STORES `coachEv[].rej29 = «ردشده به حرفِ خودت»` on result events and refuses the correction | **PS** | `guess_res {id, res:"refuted"}` / `retract.rests` |
| F8-5 | a27 `retractCheck` `rooKon20(own, fix)` olds (≈4310) | «X رو Y کن» shapes | Rejects when the derived "old" is not alone in the source | **PV** | `retract.old` (already a field) |
| F8-6 | a27 `retractCheck` `named28` / `A.liveNamed28` / `liveOccOf28` (≈4275–4295) | «X نیست، Y» naming | ASKS «کدام عدد را اصلاح می‌کنی؟» when ambiguous | ok (ask) | `retract.key` |
| F8-7 | a27 `numOnly29` (4027) + `retractCheck` `bk29` take-back (4299) | take-back words, compound amounts | value extraction from the MODEL-quoted `fix` | ok (arith/units) | — |
| F8-8 | a38 `A.liveRetractCheck` (6309): `selfCorr` / `SELF_…` and `contrastOld` gate (6325) | same family as F8-1 | Rejects the model report «نشانهٔ اصلاح … را ندارد»; `logRefusal` stores the refusal | **PV** | `retract` |
| F8-9 | a38 `A.liveRetractCheck` (6317) | «اشتباه/غلط» with no value | ASKS «مقدارِ درست؟» | ok (ask) | — |
| F8-10 | a38 `negStrip48` / `NEG48` (3924) inside retract verification | «نه X / به‌جای X» | strips the negated part of the quoted fragment | ok (verification) | — |
| F8-11 | a27 `corrAsk20` / `corrCands` / `corrTurn21` (4985–4994) and prompt lines (5012, 5016) | correction wording without a report | prompt line + «کدام را اصلاح کنم؟» | ok (ask/propose) | — |
| F8-12 | a27 `metaMsg22` `MP_CORR22` (5526/5549) | «یه اصلاح:», «اشتباه گفتم» | message kind "correction" — prompt/routing only (5656) | ok (propose) | — |
| F8-13 | a27 coach event gate `!CORR19b.test(mt)` (2556) | correction wording | blocks the stuck/unsolved event for that turn | PV-lite (blocks a page-pattern store) | — |
| F8-14 | a45 `onState` `corr = a.retract \|\| CORRMSG24.test(ut)` (59, 592) and filters at 81, 2479 | «اشتباه کردم/گفتم …» | drops the MODEL's `said` u/c/d/whole items for that turn | **PV** | `retract` present ⇒ same effect; drop the pattern alternative |
| F8-15 | a45 `pageFix` (1378) — called from `onState` (683) and `priorReply` (738) | step name + «درست کردم», «درستش N», «X، نه Y» (`pre` regex), a correct calc that matches a wrong step's key | STORES `applyFix` on prior steps (`x.fixed`, `x.verdict`, `x.her="ok"`) "بی گزارشِ مدل" — the arithmetic check (C8) is real, but WHICH step and THAT it is a correction come from the pattern | **PS** (arith part ok) | `retract {key:"step:N", fix}` or `prior` verdict; the page keeps C8 as the verifier |
| F8-16 | a45 `priorReply` (1333) / `readReply` (1257) | «آره», «گامِ n رو قبول دارم», «X، نه Y» (`a.pair`), «نه» / undo / drop | STORES `x.her`, `applyFix(x, x.fix, "yes")`, pair fixes via `fixK`, undo history, `x.drop` | **R3** (reply to the page's «درست است؟»; ARB-gated at 1340 for bare yes/no) — but `a.pair` and `drop` read more than yes/no ⇒ **PS** for those two | `prior` / `retract`; R3 for bare yes/no |
| F8-17 | a45 `priorMerge`/`onState` retract `RX` (≈686–700) | — (uses the MODEL `retract` + page `C.retracts`) | `subFrag`/`subNum` ⇒ `fixK` (C8 arithmetic) or `x.stale` | ok (model + arith) | — |
| F8-18 | a38 `accept27` / `accept28` / `acc28` (6130–6229) | `ACC27` «آره/درسته/همینه …» + a number equal to exactly one stale proposal | STORES `x.fixed {by:"her", kind:"accept"}` on the stale step / accepts the proposal | **R3** (reply to the page's own proposal; the number is checked against records) | R3; or `retract` with `fix` = the proposal |
| F8-19 | a44 `TAKE_BACK` (1788) in `sysLines` (1859, 1901) + `takeBack` (1757) | «اشتباه گفتم … همون بود» with her quote | STORES: the tool "arrives" (binding) and the sheet closes | **PS** (quote must match a stored «نه», which is a records check, but the take-back meaning is pattern) | `retract {key:"field:fit"}` / model `fit` report |
| F8-20 | a41 `PR.dateAnswer` `R.corr` = `CORRW27` (3377, 3411) and `AS.CORR_RE` (3549, 3605) | «اشتباه گفتم / منظورم …» | re-dates the page's own proposal (`re27`, `dateNo`) on the first reply | **R3/PS** (reply to the page's date ask, but the correction wording decides) | `plan {same, when}` / `retract {key:"deadline:dN"}` |
| F8-21 | a41 `negBooked27` (3873) / `negBookedDl27` (3887) | «نه X، Y» about a booked plan/deadline | STORES `whenHist`, `whenPend {src:"her"}`, closes the deadline `replaced` | **PS** | `retract {key:"plan:plN"|"deadline:dN", fix}` |
| F8-22 | a41 `editOf27` (3862) / `editBooked27` (3988) | ✏️ edited text re-read by `PR.whenInfo` | `whenPend` on the booked plan | ok-ish (✏️ is her explicit edit; the date is re-read by the date reader, then asked) | — |
| F8-23 | a41 `PR.predVerdict` path (7) (2982) | «اشتباه گفتم، در واقع شد» | STORES `reverdict26` on a 🎯 | **PS** | `fcast_verdict` (exists) |
| F8-24 | a46 `ST.arithContest` (1495) | her objection to a ✗ | page re-checks arithmetic, stores `x.re {by:"page"}` | ok (arithmetic) | — |
| F8-25 | a38 `A.liveRetract` / `A.retractMsg` / `A.liveEditCommit` (5443–5514) | ✏️ edit diff | records diff of her explicit edit | ok (explicit edit) | — |

F8 counts: PS 6 (F8-4, F8-15, F8-19, F8-21, F8-23, F8-16 pair/drop part) · PV 6 (F8-1, F8-2, F8-3, F8-5, F8-8, F8-14) + 1 lite (F8-13) · R3 3 (F8-16 bare, F8-18, F8-20) · ok 9.
**Pilot note:** the treadmill is F8-1/F8-8 (`CORR19b`/`CORR20`/`selfCorr`): a correct model `retract` is thrown away whenever her wording is new, and every round added one more alternative to `CORR19b` (3977–3992). The pilot's field (old value, new value, which datum) is almost exactly the existing `retract {old, fix, key}`; the change is to drop the wording gates (PV) and make `key` the binding, keeping the quote/number/unit/arithmetic checks as the verifier and an ASK when they do not fit.

## Reply-target (which question her reply answers, and storing it)

| # | File · function (line) | Pattern | Stores | Kind | Model field |
|---|---|---|---|---|---|
| RT-1 | a47 `A.ARB.decide/answers/which` (148–168) | bare / named / hypothetical / stuck readers | decision cache only | ok (allowed arbiter) | — |
| RT-2 | a44 `sysLines` page-only fit (`FIT_YES`/`FIT_NO`, `noFitSpan`, `shownNamed`/`tiePick`, ≈1880–1910) | «آره/نه/همونه/نیست», candidate names | `fitAnswer`/`tieAnswer` ⇒ tool arrives or mismatch; `e.rejected` | **R3/PS** (bare yes/no to the page's ❓ = R3; name/polarity picking = PS) | `coach_state` `fit` report with `pick` (already in the prompt at ≈2010) |
| RT-3 | a45 `priorReply` (= F8-16) | — | — | R3/PS | `prior` |
| RT-4 | a41 `PR.dateAnswer` (3481) | «تاریخ درسته/نه», bare day, «آره» (`NO25`, `R.yes`) | books / withdraws the page's proposed dates | **R3** (ARB-gated after round 31 answer) | `plan.when` |
| RT-5 | a41 `predAsk` replies inside `PR.predVerdict` (2952) | «شد/نشد», «کدام»: percent or words | settles a 🎯 | **R3** | `fcast_verdict` |
| RT-6 | a46 `ST.arithAskApply` (1640) | her answer to the page's «؟» on a calculation | EVLOG + verdict | **R3** | — |
| RT-7 | a38 `accept27/28` (= F8-18) | — | — | R3 | — |

## Dates / F6

| # | File · function (line) | Pattern | Stores | Kind | Model field |
|---|---|---|---|---|---|
| D-1 | a41 `PR.herDates` (3258) → `PR.datePend` (4018) | day words, weekday, «فردا», clause frames (`clauseOk26`) | an ASK row (date proposed, booked only on «تاریخ درسته») | ok (ask) | `plan.when` |
| D-2 | a41 `PR.dlDoneFromHer` (2173) | `DONE_ME` / `NOT_DONE` past verbs | deadline `done {kind:"her-words"}` | **PS** | `deadline_done` (exists) |
| D-3 | a41 `PR.doneFromHer28` (3813) / `close29` (3772) / `doneOn29` (3923) | past verbs matched to plans (`verbs28`, `cands29`) | plan `done`, `whenHist` | **PS** | `plan_done {id, done}` (exists) |
| D-4 | a41 `stay29` (3800) / `rebook27` (3932) | «… همون روز/ … افتاد» | rebooks a plan/deadline (`move:true`, `whenPend`) | **PS** (moves before asking) | `plan {same, when}` |
| D-5 | a41 `negBooked27` / `negBookedDl27` (= F8-21) | — | — | PS | — |
| D-6 | a41 `lapsed27` (3642) | "done" read from later messages | `P0.lapsed {why:"done"}` | **PS** | `plan_done` |
| D-7 | a41 `pastLog30` / `pastActs30` (3753/3744) | past day + past verb | EVLOG «کارِ گذشته» event | **PS** | none (would need `said:"past"` or an event field) |
| D-8 | a27 `planR17` (3960) | `planDate(pt)` when the model's `when` is missing/past | plan `when` from her words | **PS** (fills a model report by pattern) | `plan.when` (make it required, else ask) |
| D-9 | a41 `editBooked27` (= F8-22) | — | — | ok-ish | — |

## Filing / clauses (what kind of thing a sentence is, and where it goes)

| # | File · function (line) | Pattern | Stores | Kind | Model field |
|---|---|---|---|---|---|
| FC-1 | a45 `ST.untold31` (2574; file fixer; old loop `ST.untold28` quarantined) inside `ST.ownCalc28` | numbers in sentences not covered by any record, her labels («داده:», «مجهول:») | files the sentence as «داده» (dossier/story item) with no model report | **PS** | `said:["d"]` + a quoted datum (field would need the quote) |
| FC-2 | a45 `onState` `OWS29` / `ST.otherWorks29` (508; used 631, 2486) | «داداشم حساب کرد …» | story item `k:"other"` | **PS** | none (`role`/a new `other` field) |
| FC-3 | a45 `ST.advice30` (525; used 616) | advice frames | story item | **PS** | none |
| FC-4 | a45 `frames26` (1951) / `ST.owns` (222; `ST.OWN31=false`) | «X همون مسئلهٔ Y است», next-day ownership | binds events to a problem | **PS** (OWN31 already switched off) | none — needs a model "which problem" field |
| FC-5 | a27 `statedParts` (959) → `C.st.u/d/c` (coachPhase0 ≈2413) | `ST_LAB`/`ST_WEAK` labels | "stated" flags that suppress understanding questions | **PS** (soft: only question choice, but stored) | `said:["u","d","c"]` (exists) |
| FC-6 | a45 `onState` `u`/`c`/`tried`/`whole` items (593–599) | `unkOf`, `condOf`, `triedOf`, `wholeSaid` | story items — gated by the MODEL's `said` | ok (model-gated; the pattern only extracts the span) | — |
| FC-7 | a45 `ST.vagueGoal27` (2415) | vague goal sentence | books a 🎯 (`bookPred(…,"page")`) | **PS** | none (forecast field missing) |

## Stage / outcome

| # | File · function (line) | Pattern | Stores | Kind | Model field |
|---|---|---|---|---|---|
| SO-1 | a27 `coachPhase0` (2354): `said = solvedSaid(mt)` ⇒ `ph="b"`; `LOOK_RE` ⇒ b; `uns` ⇒ c; `varEq` ⇒ c; `why23` ⇒ b + `C.lookWhy23`; then `C.ph = ph` (2552) | «حل شد», «تموم شد», look-back words, a new variable relation | the chat problem's stage `C.ph` | **PS** | `ph` (exists) and `said:["result"]` |
| SO-2 | a27 coach event (2556) `STUCK_RE` / `unsolvedNow` | «گیر کردم», «حل نشد» | `coachEv` stuck/fail (unsolved ⇒ `pend`) | **PS** (stuck) | `stuck`, `fail` (exist) |
| SO-3 | a27 `turnSig` (2219) `resNow` | result wording | turn question choice | ok (question choice) | — |
| SO-4 | a45 `ST.finOf` (309) / `ST.wholeRes` (349): `FIN24`, `CLOSE25`, `ansUnk` | «حل شد/تموم شد», the unknown's verb | `fin` on the `res` story item ⇒ stage moves to «بازنگری» | **PS** (partly overriding the model `result`) | `ph:"b"` + `result` (exist) |
| SO-5 | a45 `ST.subRes` / `ST.splitOff` (299) | «هنوز … مونده» | veto of a whole result | PV (on model `result`) | `step.done:"part"` |
| SO-6 | a45 `ST.planIdea` (364) `IDEA25` | «یه فکر: …» | plan vs execution stage | PS | `step` / `plan` |
| SO-7 | a27 `guessVerdicts22` (≈5700) | numbers of a result vs a guess | `g.res` confirmed/refuted | ok (model result + numbers) | `guess_res` |
| SO-8 | a27 `abandonNow` (2195) `ABANDON_OWN` | «ولش کن …» | abandonment signal | **PS** if stored (feeds closure) | `fail` / a model field |

## Forecast / 🎯

| # | File · function (line) | Pattern | Stores | Kind | Model field |
|---|---|---|---|---|---|
| FO-1 | a41 `PR.predExplicit` (2539) + `multi27` (2528), `apply28` (2576), `read28`, `confAll28`, `FUT28` | percent + future verb, «مطمئنم», «احتمالاً» | books 🎯 (`bookPred(…,"page")`) and its due date (`PR.whenInfo`) | **PS** | none — **add a forecast field** (claim, p, due, quote) |
| FO-2 | a41 `PR.predVerdict` (2952) / `outcome28` (2892) / `score28` / `verdict28` (2849) / `approx28` | report wording, shared words, numbers | settles a 🎯 (`judgedBy {kind:"her-words"}`) or asks | **PS** (asks when unsure) | `fcast_verdict` (exists; make it the only settle path, page verifies quote + numbers) |
| FO-3 | a41 path (7) take-back (2982) | — | (= F8-23) | PS | `fcast_verdict` |
| FO-4 | a27 guess path (3561) `bookPred(…,"model")` | — | 🎯 from the model's `guess` | ok (model) | — |
| FO-5 | a45 `ST.vagueGoal27` (= FC-7) | — | — | PS | — |

## Register

| # | File · function (line) | Pattern | Stores | Kind | Model field |
|---|---|---|---|---|---|
| RG-1 | a27 `regAsk23` (3126) in `regIn` (3054) | explicit «با من شما/تو حرف بزن» | `settings.profile.reg` | **PS** (explicit request, but read by pattern) | `register` (exists) |
| RG-2 | a27 `regIn` fallback `fbSigns` count (3060) | own-voice «شما/تو» witnesses | not stored; decides the page's register each render | soft (computed, steers all wording) | `register` |
| RG-3 | a27 coach_state register check (3557) `regSigns` | verifier | `C.reg` only if the model reported it | ok (verifier) | — |

## Routing

| # | File · function (line) | Pattern | Stores | Kind | Model field |
|---|---|---|---|---|---|
| RO-1 | a26 `AS.chatTask` (683) | problem/stuck/formula signals | coach vs assistant route | ok (routing) | `nat` |
| RO-2 | a27 `coachPhase0` `C.stmt = …` when `intro` (≈2423) via `statesProblem`/`NAMED_PROB`/`notProblem`/`narr27` | "this message states a problem" | the chat problem statement `C.stmt` (+ `stmtRaw24`) | **PS** | `said:["u"]`/`nat` + a quoted statement field |
| RO-3 | a27 `sysQ29` (1875) / `PAGEAG30` (1873) | "a question about the page" | keeps it out of the chat problem | PV-lite | — |

## Arithmetic reading (allowed when it checks an equation she wrote; listed so the pilot does not touch it)

| # | File · function | Stores | Kind |
|---|---|---|---|
| AR-1 | a46 `ST.arithChk` / `ST.arithClauses` | ✓/✗ of an equation she wrote | ok |
| AR-2 | a45 `tryFix`/`applyFix` C8 check, `pageRe` (≈1300–1325) | verdict re-check by page arithmetic | ok |
| AR-3 | a46 `ST.arithContest` (1495) | `x.re {by:"page"}` | ok |
| AR-4 | a45 `calcSpan30` (≈1050) | trims the step text to its calculation (stored as `x.fixed.t`) | ok-ish (wording of a stored record, META30 label strip) |

## Other

| # | File · function | Pattern | Stores | Kind | Model field |
|---|---|---|---|---|---|
| OT-1 | a41 `pastLog30` (= D-7) | — | — | PS | — |
| OT-2 | a44 `sysLines`/`takeBack` (= F8-19) | — | — | PS | — |
| OT-3 | a27 quarantined sets kept for reference: `AS.R17_QUARANTINE`, `AS.R18_QUARANTINE`, `AS.R23_QUARANTINE`, `A.R25_QUARANTINE` | — | not active | — | — |

## Count per family (merge31)

| Family | PS | PV | R3 | ok (listed) |
|---|---|---|---|---|
| F8 corrections | 6 | 6 (+1 lite) | 3 | 9 |
| Reply-target | 1 (RT-2 name/polarity) | 0 | 5 (RT-2 bare, RT-3, RT-4, RT-5, RT-6; RT-7 = F8-18) | 1 |
| Dates / F6 | 6 (D-2, D-3, D-4, D-6, D-7, D-8; D-5 = F8-21) | 0 | 0 (RT-4) | 2 |
| Filing / clauses | 6 (FC-1, -2, -3, -4, -5, -7) | 0 | 0 | 1 |
| Stage / outcome | 5 (SO-1, -2, -4, -6, -8) | 1 (SO-5) | 0 | 2 |
| Forecast / 🎯 | 2 (FO-1, FO-2; FO-3 = F8-23, FO-5 = FC-7) | 0 | 0 | 1 |
| Register | 1 (RG-1) + 1 soft (RG-2) | 0 | 0 | 1 |
| Routing | 1 (RO-2) | 1 lite (RO-3) | 0 | 1 |
| Arithmetic reading | 0 | 0 | 0 | 4 |
| Other | (cross-listed) | — | — | — |
