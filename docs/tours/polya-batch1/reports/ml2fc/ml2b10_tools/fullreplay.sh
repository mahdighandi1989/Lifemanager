#!/bin/bash
# ml2-b10 (was: ml2-b9 fullreplay.sh)
# the r31 full replay, flags off: the base build (ml2fc-run5 186cd0ec = the ml2-b9 pin, docs/supervisor/ownership.json included) against the ml2-b10 build,
# (the ml2-b10 dist copied to S/b10/pin/learning-architecture.html before the run — the dump maps that file name to PAGEFILE, so a rebuild meanwhile cannot change it) in batches of 24 runs (dumps deleted after each diff: disk). Base dist: S/b10/basepin (built at 186cd0ec in this worktree before any change; in sync).
S=/tmp/claude-0/s/967059300564/scratchpad; W=$S/wt_ml2b10/apps/learning-architecture; F=$S/b10/fr; BASE=$S/b10/basepin/learning-architecture.html
export NODE_PATH=/usr/local/lib/node_modules_global PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers
mkdir -p $F; cd $W
NAMES=$(node -e "console.log(JSON.parse(require('fs').readFileSync('tests/fixtures/r31_tour/INDEX.json','utf8')).list.map(x=>x.name).join(' '))")
set -- $NAMES; b=0
while [ $# -gt 0 ]; do
  L=""; for k in $(seq 1 24); do [ $# -gt 0 ] && { L="$L,$1"; shift; }; done; L=${L#,}; b=$((b+1))
  [ -f $F/diff_$b.json ] && { echo "batch $b done before"; continue; }
  rm -rf $F/B $F/N; mkdir -p $F/B $F/N
  LLA_FILE=$BASE node tests/tour1_r31_fullreplay.js dump --out $F/B --only $L --no-rich --jobs 3 > $F/B.log 2>&1 &
  P1=$!; LLA_FILE=$S/b10/pin/learning-architecture.html node tests/tour1_r31_fullreplay.js dump --out $F/N --only $L --no-rich --jobs 3 > $F/N.log 2>&1 & P2=$!
  echo "$P1 $P2" > $F/pids; wait $P1 $P2
  node tests/tour1_r31_fullreplay.js diff $F/B $F/N --exclude tests/fixtures/r31_tour/NONREPRO.json --report $F/diff_$b.md > $F/diff_$b.log 2>&1
  cp $F/diff_$b.log $F/diff_$b.json; echo "batch $b [$L] $(tail -2 $F/diff_$b.log | tr '\n' ' ')" >> $F/progress.txt
  rm -rf $F/B $F/N
done
echo ALLDONE >> $F/progress.txt
