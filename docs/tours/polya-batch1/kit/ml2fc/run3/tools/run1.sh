#!/bin/bash
# run1.sh SID : one scenario end to end (start, replay, end frames, stop); stops early on a PAUSE for a hand reply
R=/tmp/claude-0/s/967059300564/scratchpad/ml2fc_run3; O=/tmp/claude-0/s/967059300564/scratchpad/ml2fc_run2
[ -d $R/$1 ] || { bash $R/tools/start.sh $1 $(cat $O/$1/clock0); sleep 20; }
cd $R && python3 tools/refeed4.py $1 $O/$1 2>&1 | tail -3 | tee $R/$1/refeed.out
grep -q 'refed all' $R/$1/refeed.out || { echo "NOT DONE — hand step needed"; exit 2; }
bash $R/tools/end.sh $1; bash $R/tools/stop.sh $1; cat $R/$1/new_replies.md 2>/dev/null
