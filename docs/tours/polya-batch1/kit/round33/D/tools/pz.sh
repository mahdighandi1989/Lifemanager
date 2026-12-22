#!/bin/bash
# pz.sh sid tag '<json list of steps>' — answer a pause (her side), then wait for next
R=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round33D; echo "$3" > $R/$1/out/pause_$2.json; echo "$(date +%T) PAUSE $1 $2 -> $3" >> $R/notes_pause.log; timeout 590 $R/tools/next33.sh 585
