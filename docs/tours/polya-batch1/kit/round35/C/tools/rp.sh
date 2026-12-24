#!/bin/bash
# rp.sh sid N (stdin short JSON for rp.py) -> build reply, write ai/rN + fresh/, drive to next AI turn, print digest
R=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round35C
cd $R; mkdir -p fresh/$1; [ -f $1/ai/r$2.txt ] && { echo "r$2 EXISTS"; exit 1; }
python3 tools/rp.py $1 $2 > /tmp/claude-0/s/967059300564/scratchpad/rp34c.json || { echo BADQ; exit 1; }
cp /tmp/claude-0/s/967059300564/scratchpad/rp34c.json fresh/$1/r$2.txt; cp fresh/$1/r$2.txt $1/ai/r$2.txt
timeout ${T:-560} python3 tools/run.py $1 ${3:-} 2>&1 | cut -c1-${C:-900}
