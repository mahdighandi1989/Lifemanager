# REBUILD37 · dossier37 — spec (the family's contract)

Module: `apps/learning-architecture/src/app/a52_dossier37.js`, namespace `APP.DS37` (`APP.D37` is date37's). Flag: `Q31.RB37_DOSSIER37_OLD` (set ⇒ every
decision below takes the old path; presettable via `window.__llaQ31`; listed in `docs/overhaul/REMOVAL_CANDIDATES.md`). §10.2 binds: meaning comes from a
model-reported, verified field or a provenance link the page already recorded; number patterns only verify; nothing decides meaning from her words.

## Inputs (records only)
- `coach_state.prob` (bind36 contract) as recorded and verified in `s.coach.prob36` — id shown by the same prompt (`pb_l_…` or `c:N`).
- The prompt's own problem list (a45 `probs26`): which ids it showed and whether `c:N` was shown as a chat problem or as a live one (a45 `lived26`).
- Chat-problem records `s.coach.probs26[pk]` (statement, creation time `at`), story items (`storyOf`), `pkLog`.
- Correction records: `s.coach.retracts` (frag, fix, changes, `err`, `ask31`, `ans32`), `se.retracts`, `L.retracts`, `C.ownLog` entries (model `said` parts).
- The page's own arithmetic checker (`STORY.arithChk`): which value of a line is the said result of a calculation.
- 📜 move offers (a40 `mvApply28` destinations).

## States and decisions — one owner each
| # | decision | owner | old path (kept behind the flag) | what she sees |
|---|---|---|---|---|
| D1 | which live problem a reported `c:N` names | `DS37.livedPk` (= the prompt's `lived26`) | a45 `ST.livedPk` (any chatImp with that key) in `probRes36` / `probOwns36` / `probDest36` | her data/📜 lines go under the problem she and the coach meant (oA1: the handshake calc and check no longer in the job 📜) |
| D2 | a chat problem made from her message is removed when the verified `prob` names an existing problem | `DS37.bornOfMsg` (record created at/after the message) + no story items since the message | a45 `dropNew36` required `C.prev.intro` (word-derived) and no items under a reused key | C s25 p18: her system question is not «مسئلهٔ ۳ ⟵ کانون»; the turn stays on the pattern problem |
| D3 | label of a corrected own line | `DS37.ownLab` — the changed value is the said result of a calculation the page's checker parsed ⇒ «حسابِ تو»; else the model-reported part label | a27 `put(pn + " به حرفِ خودت")` | «✓ اصلاح شد: حسابِ تو: «۲۱۶ میلیون» (اصلاح شد ⇐ «۲۱۶ هزار»)», not «شرط …» |
| D4 | the pair shown in a correction row | `DS37.qtyPair` — a whole quantity, never a bare magnitude/punctuation token | a38 `note()` / a27 `put()` minimal diff | «۲۱۶ میلیون» ⇐ «۲۱۶ هزار», not «میلیون.» ⇐ «هزار.» |
| D5 | head of a 📜 correction row | `DS37.retHead` (+ `DS37.askPair`) — «اصلاح شد» only when something changed; asked / refused / no-op say so, with the pair the page's ask named | a40 `hd27` / `chFa24` heads | ««۰٫۰۷ متر» به‌جای «۰٫۷ متر» — پیشنهادِ اصلاح (هنوز عوض نشد)» |
| D7 | 🧭 «مقصد» of the session's first chat problem | `DS37.destOf` — the model's pinned goal (reply.pinned, goal_update verified) before the page's question-sentence pick; owner bank R23 B·D2 (the problem's question when no pin) kept | a45 `ST.dest` question sentence first | «مقصد: هر صبح ساعت ۶ بیدار شدن …», not «از اول بگو چیکار کنیم — ولی قبلش بگو: …» |
| D6 | the «↪» move offer of a 📜 row | `DS37.MV_SUMMARY` — one folded question per row; the destinations inside | a40 `mvApply28` buttons on every row | no column of «↪ این سطر مالِ مسئلهٔ «…» است» under her own rows |

## Look-alikes that must keep working
- a verified `prob` naming a live problem (s30 tickets, xM carpet) — unchanged; an unverifiable `prob` — unchanged, no question;
- a chat problem she really started in that message with a `prob` of the same new problem — not dropped (rec.pk === npk);
- a data correction inside a calculation line («۴ نفر ⇒ ۵ نفر» in «۱۱ میلیارد تقسیم بر ۴ نفر …») — still «داده به حرفِ خودت»;
- a landed correction row — the same «… (اصلاح شد ⇐ …)» head;
- the move buttons themselves (class `lp-dmv`, labels, dependent-step ask) — the same, only folded.

## Replaced functions (old path kept, flag-guarded)
a45 `probRes36`/`probOwns36`/`probDest36` lived mapping; a45 `dropNew36` intro/items gate; a27 own-line label; a38/a27 correction pair; a40 retract heads; a40 `mvApply28` row buttons.
