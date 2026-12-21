#!/bin/bash
# start.sh sid -> start my harness for that scenario, record PID
R=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round32C
D=$R/$1; mkdir -p $D
cd $R
export NODE_PATH=/usr/local/lib/node_modules_global
nohup node $R/tools/h27c.js "$D" >> "$D/harness.log" 2>&1 &
P=$!
echo $P >> $R/pids.txt; echo $P > $D/harness.pid; echo started $P
