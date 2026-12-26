#!/bin/bash
# fin.sh SID 'fresh-replies note' 'notes' 'next' : end frames (if not yet), stop, blind transcript, card row, sync + push
R=/tmp/claude-0/s/967059300564/scratchpad/ml2fc_run5; cd $R
[ -f $1/transcript.json ] || { bash tools/end.sh $1; bash tools/stop.sh $1; }
python3 tools/blind.py $1
T=$(python3 tools/tok.py $1 | awk '{print $3" / "$7}')
bash tools/card.sh "| $1 | done | $T | $2 | $3 |" "$4"
bash tools/sync.sh "chore(ml2fc-run5): $1 run and blind transcript" 2>&1 | tail -1
