#!/bin/bash
# redo.sh sid K -> archive current run to <sid>_tryN, restart fresh keeping ai/r1..rK replies
R=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round32C; s=$1; K=$2
P=$(cat $R/$s/harness.pid 2>/dev/null); [ -n "$P" ] && kill -0 $P 2>/dev/null && grep -q h27c /proc/$P/cmdline && kill -9 $P
i=1; while [ -d $R/${s}_try$i ]; do i=$((i+1)); done
mv $R/$s $R/${s}_try$i; rm -rf $R/${s}_try$i/profile
mkdir -p $R/$s/ai; for n in $(seq 1 $K); do cp $R/${s}_try$i/ai/r$n.txt $R/$s/ai/; done
echo "archived to ${s}_try$i, kept r1..r$K"
