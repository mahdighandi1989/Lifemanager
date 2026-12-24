#!/bin/bash
# cont.sh SID : continue auto replay from pos
R=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round35A
python3 -u $R/tools/auto3.py $1 >> $R/$1/auto.log 2>&1; echo "EXIT $?" >> $R/$1/auto.log
tail -c ${2:-6000} $R/$1/auto.log
