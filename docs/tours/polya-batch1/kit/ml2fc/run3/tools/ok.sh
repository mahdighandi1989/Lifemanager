#!/bin/bash
# ok.sh SID : the paused run-2 reply is still true ⇒ reuse it and continue the replay
R=/tmp/claude-0/s/967059300564/scratchpad/ml2fc_run3; p=$(python3 -c "import json;print(json.load(open('$R/$1/pause.json'))['p'])"); touch $R/$1/ok/p$p
cd $R && timeout 1500 python3 tools/refeed4.py $1 ../ml2fc_run2/$1 2>&1 | tail -14
