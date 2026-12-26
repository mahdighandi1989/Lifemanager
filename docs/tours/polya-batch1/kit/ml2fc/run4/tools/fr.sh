#!/bin/bash
# fr.sh SID 'reply' 'why' : a fresh coach reply for the paused prompt, then continue
R=/tmp/claude-0/s/967059300564/scratchpad/ml2fc_run4; p=$(python3 -c "import json;print(json.load(open('$R/$1/pause.json'))['p'])")
python3 $R/tools/hand.py $1 $p "$2" "$3" && cd $R && timeout 1500 python3 tools/refeed4.py $1 ../ml2fc_run3/$1 2>&1 | tail -14
