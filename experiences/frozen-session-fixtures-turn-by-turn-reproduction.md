---
title: "Frozen session fixtures replayed turn by turn — prove reproduction before you diff"
tags: ["testing", "replay", "fixtures", "regression", "playwright", "llm-apps"]
topic_canonical: "frozen-session-fixtures-turn-by-turn-reproduction"
source:
  type: "claude-code-task"
  origin: "claude-code"
  imported_at: "2026-12-18T00:00:00Z"
created_at: "2026-12-18T00:00:00Z"
updated_at: "2026-12-18T00:00:00Z"
merged_from: []
---

# Frozen session fixtures replayed turn by turn — prove reproduction before you diff

## 🎯 چالش / Challenge
An app driven by a language model is tested by long scripted sessions ("runs"): a driver sends
user turns and UI actions, the model's replies are recorded, the page's output is captured after
every turn. Regressions keep shipping even though every fixer "replayed" its own runs, because
(1) the recordings lived only on a scratch disk and were lost, (2) each team rebuilt its own
partial kit, and (3) nobody replayed **all** runs on the **merged** build. When the runs were
driven by several differently-written harnesses (different clocks, reload semantics, restart
behaviour, host stubs), a naive replay does not even reproduce the original output — so a diff
between two builds mixes real changes with replay noise.

## 💡 راه‌حل / Solution
1. **Pack every run into the repository**, small and self-contained: the driver steps, every
   model reply keyed by the stable tail of its prompt (not by call index — a fixed build may make
   one call more or less), the clock (start time, per-step and per-reply real-time offsets), and
   any out-of-band events (an operator editing a ticket between steps) inserted as explicit steps
   at the moment they happened. Keep the page output captured in the original run as a separate,
   compressed **reference** per turn.
2. **One replay engine with a "flavour" per original harness.** Port each harness's semantics
   exactly: the order of actions in a step, *when* the state was captured (before or after the
   settle wait), whether a reload restores the view, what an "exit" meant (a harness restart that
   reloads the page and re-installs the clock), how the host stubs behave.
3. **Reproduce time, not just steps:** install a fake clock at the original start and
   fast-forward it to each recorded step/reply time, so timer-driven behaviour fires as it did.
4. **Map random identifiers by creation order** (the i-th recorded id ⇔ the i-th created object),
   and normalise them (plus timestamps and file paths) only in the comparison.
5. **Prove reproduction first:** replay all runs on the build that produced them and compare
   every turn with its reference. No percentage threshold: list every non-reproducing turn with
   its cause, and exclude exactly those turns **by name** from later diffs.
6. **Then diff builds:** dump every turn on base and on the candidate (rich, read-only state
   dump, delta-encoded), and list every changed turn; each change is either intended or a side
   effect to fix.

## 🧪 نمونه کد (Anonymized)
```js
// reply lookup by prompt tail, consuming each recorded reply once
const keyOf = u => u.includes(MARK) ? norm(u.split(MARK).pop()).slice(0, 240) : 'RAW:' + norm(u).slice(0, 120);
async function ask(payload) {
  const k = keyOf(payload.user);
  const j = fx.keys.findIndex((x, i) => !used[i] && x === k);
  if (j < 0) { unmatched.push({ turn, k }); return NEUTRAL; }
  used[j] = 1; await flowTo(fx.replyTime[j]);          // fast-forward the fake clock
  return mapIds(fx.replies[j]);
}
```

## ⚠️ نکات حیاتی / Pitfalls
- File modification times of driver files are not reliable (they get rewritten); take a step's
  start time from the control file only when it lies between the previous and current outputs.
- An operator action outside the step stream (editing a ticket file) is invisible in the steps;
  recover it from the edited object's own timestamps.
- A "restart" in the original harness re-installs its clock; a reload in the replay does not.
- Rich state dumps must not write: block the store's write methods while dumping.
- Normalising too much hides real changes; normalise only ids, timestamps and paths.

## 🔁 چطور در جای دیگر اعمال کنیم / How to Apply Elsewhere
- [ ] Recordings in the repo, one compact file per run + a compressed reference output.
- [ ] Replies keyed by prompt content, consumed once; unmatched calls counted and reported.
- [ ] Clock and inter-step time reproduced; out-of-band events inserted as steps.
- [ ] Replay engine reproduces each original harness's step semantics.
- [ ] Reproduction proven on the original build; non-reproducing turns listed with causes.
- [ ] Whole-suite diff on every candidate and on the merged commit before release.

## 🔗 References
- مرتبط: [browser-storage-lost-across-reload-under-parallel-load], [two-sided-needs-judging-for-scenario-tours]
