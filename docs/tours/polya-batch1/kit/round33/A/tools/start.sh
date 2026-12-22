#!/bin/bash
R=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round33A
mkdir -p $R/$1/{ai,ctl,out}; cp $R/tools/inject.js $R/$1/inject.js; [ -f $R/$1/clock0 ] || echo "2026-10-16T09:00:00" > $R/$1/clock0
cd $R; nohup node $R/tools/harness7.js "$R/$1" >> "$R/$1/harness.log" 2>&1 &
echo "$! $1 harness $(date +%H:%M:%S)" >> $R/pids.txt; echo $! > $R/$1/pid
echo started $!
