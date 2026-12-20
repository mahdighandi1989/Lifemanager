# Handoff — Pólya tour round 31, fixer «bind», 2026-12-18

Scope: C205 (1)(2) — a correction binds the quantity her phrase names (never its digits), and her own lines are never rewritten.
Page source changed: `src/app/a38_live.js`, `src/app/a27_tour.js`, `src/app/a40_dossier.js` (two small, named spots). Tests: `tests/test_tour1_r31_bind_{1,2,3}.js` (cases in `tests/tour1_r31_bind_cases.js`)
(page level, frozen r31 fixtures), `tests/test_tour1_r31_bind_oracle.js` (ORACLE_R31_F8 binding properties, engine level), and one returned field in
`tests/tour1_r31_fullreplay.js` (`replayRunOnce(...)` now also returns `p`, the page — no effect on dump/diff).

## Binder output contract (propagate consumes this — keep it stable)
`A.liveCoreDiff(frag, fix, cur)` (= a38 `coreDiff`, the last wrapper) returns the pair `D` with:
- `o` / `n` — the WHOLE quantity: a core that is part of a compound amount is widened by the quantity grammar `N [بزرگی] (و N [بزرگی])*`
  (`widen31`: «۴۰۰ ⇒ ۷۰۰» of «بنزین ۴ میلیون و ۲۰۰» ⇒ `o «۴ میلیون و ۲۰۰»`, `n «۴ میلیون و ۵۰۰»`; an insertion «۳ میلیون ⇒ ۳ میلیون و ۱۰۰» likewise);
  the copula of her correcting sentence and a function word after the old value are trimmed (`trim31`: «۸×۸ بود» ⇒ «۸×۸», «۱۰×۱۰ که» ⇒ «۱۰×۱۰»).
  `o31`/`n31` keep the pre-widening digits, `o31t`/`n31t` the pre-trim text. `win`/`winN` as before (trimmed with the pair).
- `ctx31` — the fragment the model quoted (≥ 3 tokens). In a text that contains it, a substitution lands only inside that span.
- `cur31` / `fix31` — her sentence and the model's fix (for unit identity).
- `c88: "named"` as before when her own sentence names X.

`A.liveRetract`, `A.liveRetractSess`, `A.liveRetractSessApply` — when the model sends a bare digit as `old`:
- her sentence names the same value more completely (unit / ٪ / magnitude) ⇒ `D = coreDiff(frag, fix, cur)` (named28 + locate28; C31-36 «۲٪ … نه ۱٪»);
- else if the quoted fragment has that digit exactly once after a rate qualifier («دقیقه‌ای ۲ لیتره») ⇒ `D = { o: "دقیقه‌ای ۲", n: "دقیقه‌ای ۱٫۶", id31: true }` (`ident31`; A31-42);
- else the old path (`rolePair`). a27 `retractApply` builds its `D21` the same way (`A.liveIdent31`, `A.liveTrim31`).

Guards (exported; propagate's stale-occurrence filter should use the same ones, not re-implement):
- `A.liveQPart31(T, at, en, old)` — the number at `[at,en)` is the tail of another compound («… ۳ میلیون و |۴۰۰|»), is followed by a magnitude the old value lacks,
  or is a list marker «۱)».
- `A.liveForeign31(T, at, en, old)` — `QPart31` (unless the same whole quantity is in the quoted fragment) or a written result («= ۳۰ تا», after «=/میشه/یعنی»).
- `A.liveUnitClash31(T, at, en, cur, fix)` — her sentence names X with a unit and the number in `T` carries another unit family (after it, or the final unit of its list
  «۲، ۴، ۶، ۸ و ۱۰ ساعت»; A31-33).
Every text substitution of a27 `retractApply` passes `guard31` (whatever path produced it), and a38 `fixVal0`/`numCopy23` apply the same tests.

Her line is held (C205 (2)): in a chat correction (`by: "model"`), a story item / 📜 event of the corrected message whose text holds the bound quantity (by identity: `fixT`)
AND is a claim line (written relation, a46 check, or «= ≈ میشه می‌مونه کم دارم یعنی پس» between numbers) keeps its words and its mark:
- `it.stale31` / `e.stale31 = { at, src, sess, o, n, items: [{ raw, v, re|null, disp, redisp }], line }`; the 📜 event gets one line `line` (prefix `⟳ کهنه — `).
- proposals: single-line `staleCore25` on that line; a held line without its own derived number is filled after `staleMark` from the newest `L.stale24` entry
  whose items' values occur in the line (`fill31`). **propagate:** keep `L.stale24[].items[]` = `{ k, v, re, mag, dec30, raw }`; if you change how proposals are
  computed, the held line follows automatically.
- render time: `A.dossier` (a40, last wrapper) maps the stale line through `A.liveStale31Line(e)` — her later message (not a bare «آره») containing every exact
  proposal ⇒ «✓ با … دوباره حساب کردی: … (پیشین: …)».
- A pure-data line (no claim) is the datum record and is still updated with history (unchanged behaviour). Her ✏️ (`by: user`) keeps the old path.

## Functions changed
- a38: `fixVal0` (`tryRep`: `part31` = list label | `qPart31` (unless `sameSrc31`) | `resAt31` | outside `ctx31` | `unitClash31`; suffixed-counter rule «تان ⇐ تا»),
  new `qPart31`, `resAt31`, `qWhole31`, `sameSrc31`, `foreign31`, `occUnit31`, `unitClash31`, `ident31`, `idOf31`, `widen31`, `trim31`, `claimLine31`, `staleOf31`, `fill31`;
  `coreDiff` (last wrapper adds `widen31`, `trim31`, `ctx31`, `cur31`); `named28` (Persian «٪»); `storyFollow26` (`held31`, full-quantity change note);
  `A.liveRetract` (`nm31`, `id31`, `trim31`, `fill31`), `A.liveRetractSess`, `A.liveRetractSessApply`; `numCopy23` (`foreign31`); exports `A.liveQPart31`,
  `A.liveForeign31`, `A.liveUnitClash31`, `A.liveIdent31`, `A.liveTrim31`, `A.liveHeld31`, `A.liveStaleOf31`, `A.liveStale31Line`, `A.liveStale31View`.
- a27: `retractApply` — `D21` via `A.liveTrim31` / `A.liveIdent31`; `sub` wrapped by `guard31`; C88 in-place branch skips `A.liveQPart31` hits.
- a40: `dedup27`'s `arrow27` (a compound proposal «۵ میلیون و ۷۰۰ ⇒ ۶ میلیون» is reversed as one item inside its parentheses); `A.dossier` wrapper
  (`A.liveStale31View`).

## Ids handed to other owners
- **propagate:** A31-39 (oA1 p6: binding right — «۱۰ نفره ⇒ ۱۲ نفره», «۱۰ هزار کاربر» untouched — proposal 45 ⇒ 54 must be 66, i.e. the closure through «۹» = n − 1);
  B31·D27 (pwB1 p12: binding right — «۱۵ متر ⇒ ۱۸ متر»; the stale set «۱، ۱٫۵، ۳٫۰۶» and the ratio proposal 3.672 are the stale engine; bisect result in the report);
  A31-33 (s07 p12: binding right; stale «۱۶ ⇒ ۱۸، ۱ ⇒ ۳» wrong — oracle: only the differences line, ⇒ ۲); A31-42 (tA1 p8: binding right; proposal «۱۳ ⇒ ۱۷» should
  show the exact 16.5625 per C161); A31-15 (s01 p65: binding right; the chat-only dependants «۱ میلیون و ۶۰۰ ⇒ ۱ میلیون و ۹۰۰», «۱ میلیون و ۴۰۰ ⇒ ۱ میلیون و ۸۰۰»
  get no stale line — chat-only records); C31-36 (pwC2 p24: binding right — both statements read «۲٪»; the dependants ۱۰، ۹، ۹۹۰، ۸۹٫۱، ۹۸٫۱، ۹٫۲٪ are not stale);
  B31·D9 (B s11, S2).
- **file:** her correcting sentence itself filed «داده (از گفت‌وگو)» (A s07 p12 «یه اصلاح: گلدانِ دوم ۸ سانت نیست، ۹ سانته.») — B31·D40 shape.
- **(c) B s11:** not green-ready — it still carries propagate's S2 B31·D9; the independent judge was not run (no sub-agent tool in this session) — coordinator.
