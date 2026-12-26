#!/bin/bash
# go.sh SID [STOPCTL]: fresh start + auto replay; log to SID/auto.log
R=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round36A
bash $R/tools/start.sh $1 > /dev/null; sleep 12
STOPCTL=$2 python3 -u $R/tools/auto3.py $1 > $R/$1/auto.log 2>&1
echo "EXIT $?" >> $R/$1/auto.log
