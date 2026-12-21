#!/bin/bash
# g.sh sid N 'json' -> write reply and continue driving in background
cd /tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round32C
echo "${3:-{\}}" | python3 tools/w.py $1 $2 && (T=900 W=300 tools/d.sh $1 > $1/last.txt 2>&1 &)
