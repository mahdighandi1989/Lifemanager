#!/bin/bash
# Copy the tour's durable state (text only, no model transcripts, no e-mail bodies) from the scratchpad into the repo,
# so a session that dies mid-round can resume from GitHub. Usage: checkpoint.sh <repo-root>
set -e
SP=${2:?scratchpad dir}   # usage: checkpoint.sh <repo-root> <scratchpad>
T=$SP/tour1_polya
D=${1:-/home/user/Lifemanager}/docs/tours/polya-batch1
mkdir -p "$D"/plan "$D"/decisions "$D"/runners "$D"/reports "$D"/findings "$D"/kit
cp "$T"/scenarios.md "$T"/scenarios.json "$T"/coverage_matrix.json "$D"/plan/
cp "$T"/DECISIONS_R*.md "$D"/decisions/
cp "$T"/RUNNER*.md "$D"/runners/
cp "$T"/reports/*.md "$D"/reports/
# findings of every round (the book's evidence): findings/<round>/<sid>.md
for r in "$T"/round*/ "$T"/rerun?/ "$T"/run?/; do [ -d "$r" ] || continue; rn=$(basename "$r")
  for f in "$r"*/findings.md; do [ -f "$f" ] || continue; mkdir -p "$D/findings/$rn"; cp "$f" "$D/findings/$rn/$(basename "$(dirname "$f")").md"; done; done
# replay kit of the LATEST round: tools + per-scenario control scripts
last=$(ls -d "$T"/round*A 2>/dev/null | sed 's/.*round\([0-9]*\)A/\1/' | sort -n | tail -1)
# kit of the latest round goes to kit/round<N>/ (kit/latest = the last COMPLETE kit stays untouched, so a mid-round checkpoint never loses it)
K="$D"/kit/round${last}; rm -rf "$K" && mkdir -p "$K"
for g in A B C D; do src="$T/round${last}$g"; [ -d "$src" ] || continue
  mkdir -p "$K/$g"; [ -d "$src/tools" ] && cp -r "$src/tools" "$K/$g/"
  for c in "$src"/*/ctl; do [ -d "$c" ] && { s=$(basename "$(dirname "$c")"); mkdir -p "$K/$g/$s"; cp -r "$c" "$K/$g/$s/"; }; done; done
# book evidence: every round's model replies per scenario (text, small) — the worked examples are rewritten from these + findings
for r in "$T"/round*/; do rn=$(basename "$r"); for sd in "$r"s[0-9][0-9]*/; do [ -d "$sd" ] || continue; ls "$sd"ans_*.json >/dev/null 2>&1 || continue
  mkdir -p "$D/evidence/$rn/$(basename "$sd")"; cp "$sd"ans_*.json "$D/evidence/$rn/$(basename "$sd")/" 2>/dev/null; done; done
cp "$SP"/harness5.js "$SP"/storyboard.py "$SP"/storyboard.css "$SP"/savehb.py "$SP"/gate_wt.sh "$SP"/resolve_bundle.sh "$SP"/pack_sb.py "$D"/kit/
# never commit the owner's address
grep -rlIE '[A-Za-z0-9._%+-]+@gmail\.com' "$D" | xargs -r sed -i -E 's/[A-Za-z0-9._%+-]+@gmail\.com/<owner-email>/g'   # any gmail address (the owner's) ⇒ placeholder; the address itself is never written here
python3 "${1:-/home/user/Lifemanager}"/scripts/tours/collect_dataset.py --src "$T" --out "${1:-/home/user/Lifemanager}"/docs/tours/dataset --quiet || echo "WARN: tour dataset collector failed"   # tour dataset for a local model (docs/decisions/2026-10-18-tour-dataset-for-local-model.md)
du -sh "$D"
