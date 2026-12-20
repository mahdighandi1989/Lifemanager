# Handoff — Pólya tour round 31, fixer «loop» (territory loop + post-check over-reads), 2026-12-20

## Contracts the other fixers must respect
- **Fit answers go through the arbiter (C208, answer's `A.ARB`).** loop added no reader of its own: the arbiter's `fit` provider calls
  `PRE.sysTiePick(e, t)`, which now also sees the *new candidates of the same sheet* that the page has not asked (`extCands`: regDiff since
  filing, not ruled/rejected/asked, ≥1 need word). A reply that names one of them by a distinct part of its name is her pick
  (`pickOther31` ⇒ `tieChoose`). Do not add a second fit reader; improve `tiePick`/`extCands` instead.
- **The model's `sys_fit` quote is read by the page** (`tiePick(e, quote, {said: true})`): the quote decides WHICH candidate fit=true means.
  A quote that names a candidate of the pending ❓ answers that ❓ even when another word of the message (a day word) makes the arbiter
  name a date question.
- **A «نه/نیست» that is part of a candidate's own name** («… رفتارِ گذشته، نه نظر») is not a rejection (`nameNegFrag`).
- **Unclear candidates are never ranked by word count** (C3): `askFit(o, e, r, how, unc)` names every candidate with ≥1 need word; such an
  ask carries `ask.unc = 1` and is labelled «همراهِ», not «هم‌امتیاز». Tie answers read `ask.alts` as before.
- **Closing text:** any page-built text that sends her to close a problem uses `A.liveCloseHint31(pid[, here])` (a44). It returns the
  «✅ حل شد — بازنگری» button only when it is on her page (phase c with a plan); otherwise where it is and what comes first, in order.
  Consumers: a38 `resultQ`, a27 `closeWay31` (the «می‌گوید حل شد» line), a45 `closeNote31` (strip note). New closing texts must use it.
- **Post-check (`AS.replyCheck`, a27; AS.SYS untouched):** a sentence backed by another action of the SAME reply is not a correction
  claim — «… ثبت کردم» beside `live_new`, «گامِ N … درست شد» beside a `prior` item `{n: N, verdict: "ok"}`. A page quote is any text of
  this prompt or of the previous prompt of the same session (`AS._pq31`, memory only).

## Functions changed (exact)
- a44: `uncAlts` (new), `askFit` (5th arg `unc`, `ask.unc`, labels), `waitEv` (label for `unc`), `tieChoose` (label), `extCands` (new),
  `nameNegFrag` (new), `tiePick` (3rd arg `opt` {said, ext}), `pickOther31` (new), `tieAnswer` (quote pick), `PRE.sysFit` (quote binds the
  pending ❓; ext pick on fit=true), `sysLines` (ext pick in the shown and key branches; prompt label «همراهِ»), `sysLocal` (`uncAlts`,
  `mootNote31` on moot), `mootNote31` (new), `sysSheet` (`uncAlts`; FWq accepts sheet-text-only overlap of a new named area; `replyGist31`
  in the nameless ⚠️; `unseenLabel31` in ⏳), `replyGist31`, `unseenLabel31`, `herNo` (A31-45 wording), `herStepK31` (new) + one line in
  `sysOpen`, `sysCard` (label), `A.liveCloseHint31` (new).
- a27: `closeWay31` (new) + the «می‌گوید حل شد» line; `AS.replyCheck` (backed-claim filter, previous-prompt quotes).
- a38: `resultQ` (closing tail via `A.liveCloseHint31`; old text kept when the button is there).
- a45: `closeNote31` (new) + `paintStrip` note.

## Ids handed to others
- **stage / a38 owner — B31·D30 second half («name the empty fields»):** the closing text now names the remaining stages in order, but not the
  exact empty fields of the understanding form; that list is computed only inside the u-form (`vald` in a38 `uCard`). Exporting it (e.g.
  `A.liveUMissing(pid)`) would let `A.liveCloseHint31` list them. Not done here (a38's form internals).
- **coordinator — D27-27 (D oD1f):** evidence that it is not a page defect: the area was in the registry fingerprint when the sheet was filed
  (`e.fp`), so under R24/D24-1 nothing «came»; if the coordinator rules that an existing area a «built» reply names must be asked (C20), the
  change is one condition in `sysSheet` FWq (`NEWq`), and D24-1's negative arm (r24 loop test) must be re-judged.
- **harness / coordinator — U59 «open after resume»:** the B/C replay hosts have no `HOST.status`; the real host has it
  (`frontend/src/pages/LearningArchitecturePage.jsx`), and `sheetClose` closes the sheet on her confirmed arrival. The moot half is fixed.
