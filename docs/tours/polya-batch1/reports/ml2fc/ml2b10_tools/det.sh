#!/bin/bash
# ml2-b10 (was: ml2-b9 det.sh)
# the runs the full replay found changed, dumped again alone: base twice (B1, B2) and ml2-b10 twice (N1, N2); then the four pair diffs.
S=/tmp/claude-0/s/967059300564/scratchpad; W=$S/wt_ml2b10/apps/learning-architecture; F=$S/b10/det; BASE=$S/b10/basepin/learning-architecture.html; NEW=$S/b10/pin/learning-architecture.html
export NODE_PATH=/usr/local/lib/node_modules_global PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers
L=${1:-A_pwA1,C_pC1,D_s31,D_tD2}; mkdir -p $F; cd $W; rm -rf $F/B1 $F/B2 $F/N1 $F/N2
LLA_FILE=$BASE node tests/tour1_r31_fullreplay.js dump --out $F/B1 --only $L --no-rich --jobs 2 > $F/B1.log 2>&1 & P1=$!
LLA_FILE=$NEW node tests/tour1_r31_fullreplay.js dump --out $F/N1 --only $L --no-rich --jobs 2 > $F/N1.log 2>&1 & P2=$!
echo "$P1 $P2" > $F/pids; wait $P1 $P2
LLA_FILE=$BASE node tests/tour1_r31_fullreplay.js dump --out $F/B2 --only $L --no-rich --jobs 2 > $F/B2.log 2>&1 & P1=$!
LLA_FILE=$NEW node tests/tour1_r31_fullreplay.js dump --out $F/N2 --only $L --no-rich --jobs 2 > $F/N2.log 2>&1 & P2=$!
echo "$P1 $P2" > $F/pids; wait $P1 $P2
for pr in "B1 B2" "N1 N2" "B1 N1" "B2 N2" "B2 N1" "B1 N2"; do set -- $pr
  node tests/tour1_r31_fullreplay.js diff $F/$1 $F/$2 --exclude tests/fixtures/r31_tour/NONREPRO.json --report $F/diff_$1_$2.md > $F/diff_$1_$2.log 2>&1
  echo "$1 vs $2: $(grep -o '{"runs".*}' $F/diff_$1_$2.log | head -1) $(grep '^| [A-Z]_' $F/diff_$1_$2.md | awk -F'|' '{print $2}' | sort | uniq -c | tr '\n' ' ')" >> $F/summary.txt
done
echo DETDONE >> $F/summary.txt
