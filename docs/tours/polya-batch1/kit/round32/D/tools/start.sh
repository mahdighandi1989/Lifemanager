#!/bin/bash
# start.sh sid  — run run32.js for sid in background (PID recorded in pids.txt by run32.js and here)
R=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round32D; s=$1
mkdir -p $R/$s; cd $R/tools
nohup node run32.js $R/$s $R/specs/$s.json >> $R/$s/node.log 2>&1 &
echo "$! start.sh-node $s $(date +%T)" >> $R/pids.txt; echo started $s pid $!
