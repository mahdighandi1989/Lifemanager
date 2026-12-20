# Handoff — Pólya tour round 31, fixer «stage» (F20 / C209 + tail), 2026-12-18 (work 2026-12-20)

Contracts the other round-31 fixers must respect. Page source only under `apps/learning-architecture/src/`; nothing added to a26 AS.SYS. Branch merges: BASE31 04e8378e (+ main's 79d95131), harness, oracle 9ccfbc2a, prior, arith.

## C220 bisect (F20) — not caused by round 30
B s15, B s20, B s13 and D aD1 replayed from `tests/fixtures/r31_tour` on a build of 5c7ce364 (BASE30, before any round-30 fixer): the same «اکنون: بازنگری · مانده: فقط بازنگریِ خودت — حل به نتیجه رسید» at the same turns (s15 T7, s20 T8, s13 T36) and the same «حدس: ۴ تا — رد شد» in aD1. Only the destination label differed («مسئله: …» prefix, removed by round-30 D25-8). The suspected `chk30` / `chkBy: page30` (C186) and C183 `found30` are not the cause; the cause is older (rounds 25/26 `ST.finOf` / `ST.wholeRes` lexical signals, round 22 `guessVerdicts22`).

## a45_story.js (shared with file, prior)
- `ST.finOf`: (1) `ST.notAns209(ut, rx)` first — a clarified assumption («پس اون فرضم غلط بود و ابهامم هم حل شد») or her exploratory hypothesis («فرضم اینه که …», «حدس می‌زنم …») is not an answer; (2) `ansUnk` on her message reads only text outside «…» (`ST.unq209`) — a quoted classroom question's verb is not her answer; (3) `CLOSE25` («تموم شد/همینه») counts only when the result itself holds a number. Old rule kept as `A.R31_QUARANTINE.close25`.
- `ST.wholeRes`: `notAns209` and «result = the model's own guess in the same action» ⇒ not whole, before the model-`ph:"b"` fallback.
- New exports: `ST.notAns209(ut, rx)` ⇒ `"assume" | "explore" | ""` (the result's own sentence only); `ST.notAnsText209(ut)`; `ST.roleplay31(t)` (role-play frame «تو شاگرد باش من معلم», «بیا تمرین کنیم»); `ST.unq209(t)`; `ST.checked209(rid)` ⇒ `{by:"page"|"her", quote}` or null (the latest whole result of the problem is checked by the page's arith on its own text, or by a later message of hers that reports a check `CHECK209` without failure, or that the page reads ✓); `ST.chkText209(t)`; `ST.chkQ209(q)` (the «نتیجه را وارسی کن / جواب را در شرط جای‌گذاری کن» question); `ST.lastRes209(rid)`.
- `onState`: a role-play message files no `u/d/c/whole` into her problem's story; a res item that is not whole carries `x209: "assume"|"explore"`.
- `ST.planIdea`: a plan followed by a bare opinion question («… بخونم. خوبه؟») is an asked plan («طرح»).
- `unkCore30` / `qSentence`: a leading quoted question followed by «ولی/اما …» is the unknown alone (B31·D7); a fragment that starts with an unmatched «»» before «—» is dropped (D31-6).
- **file / prior:** your filing reads `onState`; the role-play guard runs before `wholeSaid`, nothing else in your paths moved.

## a27_tour.js (shared with answer, bind, dates, surface, loop)
- `coachPhase0` `said` and `turnSig` `resNow`: gated by `ST.notAnsText209` (same rule as the story ledger); `turnSig` returns `assume` (from the text or `C.rep.assume`).
- `reportCoach` `C.rep.assume` (B31·D11). `unkBy` is not set from a role-play message.
- `chkVerdict` (stage's): a model check text found verbatim in her own message after the statement, where that message is her reported check (`ST.chkText209`) or a calculation the page reads ✓ ⇒ `verified`, `chkBy: "page31"` (B31·D22). `chkLate` lets a later model quote replace `page31` as it did `page30`.
- `guessVerdicts22`: every judge is scoped to the guess's own problem (`pk` at the guess = `pk` of the result); her check message quoted by the model (`C.checkRep`, validated in her messages, tail after the last «نه وایسا …») can CONFIRM a numeric guess, never refute it (D31-19).
- `coachLines` answered filter + `liveList` (`chkAns31`): the check question is «[در گفت‌وگو پاسخ گرفته — دوباره نپرس]» once she checked (this message, `ST.checked209`, or a verified closing with her messages).
- `genTalk`: «پس/بنابراین/یعنی برای هر n …» (a conclusion) is not talk of generalising (B31·D16).
- B162 line also when `notAnsText209(mt) === "explore"` (B31·D6).
- **answer (C208):** `turn-assume` is a page turn question, not an asker with a pending object; nothing registered on the arbiter.

## a38_live.js (ladder / stage only)
- `coachCore`: `ok()` drops the check question once she checked (`chkDone31`); new turn pick `turn-assume` («فرضی که داشتی روشن شد — حالا گزینه‌ات با این دانستهٔ تازه همان است یا عوض می‌شود؟») before `turn-result`.

## a44_route.js (shared with loop, surface, answer, prior)
- `A.ROUTE.model`: at look-back the remain says «فقط بازنگریِ خودت — حل به نتیجه رسید» only with a check (`chk209`: dossier verdict «وارسی شد/اثبات شد/…», a look-back form, `ST.checked209`, or a closed-in-review problem); otherwise «وارسیِ نتیجه و بازنگری — نتیجه هنوز وارسی نشده». An exploratory last result adds «ناتمام — اکتشافی: «…» هنوز ثابت نشده». A solved problem whose verdict her correction superseded shows «حل شد — وارسی پس از اصلاح مانده» and «وارسیِ نتیجه با مقدارِ اصلاح‌شده — حکمِ پیشین کنار رفت» (B26·D31).

## a40_dossier.js (shared with file, forecast, prior)
- Live dossier `state` and the «حل شد» state event: when `b.chkSup` superseded the verdict and no new verified verdict came, «حل شد — ولی حکمِ وارسی پس از اصلاحِ خودت کنار رفت؛ با مقدارِ درست دوباره وارسی شود» (B26·D31). Strings starting «حل شد» keep every `^حل شد` reader working.

## Tests
- `apps/learning-architecture/tests/test_tour1_r31_stage.js` — page replays (B s15, s20, s13, D aD1, D dp1, B bp1, B aB4) + look-alikes (A s10, B aB2f) + units. Red on BASE31-after-setup (12 + 4 failures), green here.

## Ids handed over / left open
- **B28·D13 (s18)** — open. Root found: the recomputed result «dy/dt = −54/(144π) ≈ −0.12» was first written with a slip («≈ −0.37», page ✗) so it was filed «not whole» (R26 #164), and the ✏️ fix rewrites nothing in the story item (its text was already right), so nothing re-judges `fin`. Needs a re-judge hook on the ✏️ turn (a38 `storyFollow26` is bind/propagate's); attempted and withdrawn (no page effect proven).
- **B31·D20 (aB2 p6)** — open: `AS.unkPhrase` takes the last sentence («چون هر زوج یه L دور یه مستطیله»); the unknown is a noun phrase («مجموع n عدد زوج اول: 2+4+…+2n»). A safe rule was not found (pieces split at «…»).
- **A26-9 (pA1 p3)** — open: switching the u-ladder of a proof to the prove list makes the next unanswered rung «حالتِ خاصی را امتحان کن» although she tested three cases in p1 — needs her p1 cases marked answered first. Attempted, withdrawn.
- **C22-11 (C s26 p57), D25-16 (D pwD2, aD2)** — open: non-numeric guesses; the model sent no `guess_res`, and the chat text differs from the form text («به نظرم نه، نفر سوم ۶ ساعت پیاده‌ست» vs «نه، نمی‌رسیم»), so identity is not decidable without asking (C21). نسنجیده.
- **A23-19 (aA1 p1), A31-34 (pA1 p9), B24·D18, B26·D12 (bp3), C26-30 (s26)** — not done (time).
- s37 D26-42 (practice rhythm) ⇒ **dates**. aD3 D26-40 ⇒ **surface**. aD2 D31-2 ⇒ **dates**. pwD2 D25-5, D26-4, D27-15 ⇒ **prior / file**. aA1 A31-36 ⇒ **arith**; aA2 A31-37 ⇒ **file**. s16 (propagate's ids) ⇒ **propagate**.
