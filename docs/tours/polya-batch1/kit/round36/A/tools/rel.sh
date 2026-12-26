#!/bin/bash
# rel.sh SID : release the held src step at pos and continue driving
R=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round36A
P=$(cat $R/$1/pos); K=$(ls $R/$1/src | sed 's/c//;s/.json//' | sort -n | sed -n "$((P+1))p")
RELEASE=$K timeout 300 python3 $R/tools/drv.py $1
