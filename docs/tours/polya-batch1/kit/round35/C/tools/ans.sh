#!/bin/bash
# ans.sh sid N  (stdin = reply JSON) -> validate, write ai/rN.txt, continue driving
R=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round35C
cd $R; python3 -c "
import sys,json
t=sys.stdin.read().strip(); d=json.loads(t); assert 'reply' in d
o=json.dumps(d,ensure_ascii=False)
open('$1/ai/r$2.txt','w').write(o); import os; os.makedirs('fresh/$1',exist_ok=True); open('fresh/$1/r$2.txt','w').write(o)" || { echo BADJSON; exit 1; }
timeout ${T:-560} python3 tools/run.py $1 ${3:-}
