#!/bin/bash
# fin2.sh sid -> append route shots (main/hover) + fin.sh final shots + exit, then drive
cd /tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round34C
s=$1
python3 tools/rshot.py end ".rt-pt.rt-p-${2:-main}" | while read -r l; do python3 tools/nc.py $s raw "$l" >/dev/null; done
bash tools/fin.sh $s post >/dev/null
(T=900 W=300 tools/d.sh $s > $s/last.txt 2>&1 &)
