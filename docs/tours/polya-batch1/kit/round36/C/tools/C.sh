#!/bin/bash
# C.sh sid N (stdin: line1 consultant JSON, line2 audit JSON) -> raw write (no 'reply' key needed) + continue
R=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round36C; cd $R
IN=$(cat); L1=$(echo "$IN" | sed -n 1p); L2=$(echo "$IN" | sed -n 2p)
python3 -c "
import json,sys,os
d=json.loads(sys.argv[1]); o=json.dumps(d,ensure_ascii=False)
open('$1/ai/r$2.txt','w').write(o); os.makedirs('fresh/$1',exist_ok=True); open('fresh/$1/r$2.txt','w').write(o)
a=json.loads(sys.argv[2]) if sys.argv[2].strip() else {'exp':[],'sent':[],'note':''}
u=json.load(open('$1/ai/p$2.json'))['user'].split('# نوبتِ تازه')[-1].strip(); a['turn']=u[:400]
os.makedirs('man/$1',exist_ok=True); json.dump(a,open('man/$1/f$2.json','w'),ensure_ascii=False)" "$L1" "$L2" || { echo BAD; exit 1; }
timeout 560 python3 tools/run.py $1 2>&1 | grep -v -E '^\[(برگه‌ها)\] \(هیچ' | cut -c1-${C:-900}
