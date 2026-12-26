#!/bin/bash
# start.sh sid  — run run33.js for sid in background (PID recorded in pids.txt by run33.js and here)
R=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round36D; s=$1
mkdir -p $R/$s; cd $R/tools
nohup node run33.js $R/$s $R/specs/$s.json >> $R/$s/node.log 2>&1 &
echo "$! start.sh-node $s $(date +%T)" >> $R/pids.txt; echo started $s pid $!
