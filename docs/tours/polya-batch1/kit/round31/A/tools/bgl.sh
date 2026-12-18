#!/bin/bash
# bgl.sh SID : run loop.sh in background, output to SID/loop.out
R=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round31A
( timeout 3000 bash $R/tools/loop.sh $1 > $R/$1/loop.out 2>&1; echo "LOOPDONE" >> $R/$1/loop.out ) &
