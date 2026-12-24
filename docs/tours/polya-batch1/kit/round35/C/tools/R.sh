#!/bin/bash
# R.sh sid N  (stdin: line1 = reply JSON, line2 = audit JSON {"exp":[],"sent":[],"note":""}) -> man/fN.json + ans.sh; prints trimmed next digest
R=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round35C; cd $R
IN=$(cat); L1=$(echo "$IN" | sed -n 1p); L2=$(echo "$IN" | sed -n 2p)
mkdir -p man/$1
python3 - "$1" "$2" "$L2" <<'PY' || { echo BADAUDIT; exit 1; }
import json,sys
s,n,a=sys.argv[1],sys.argv[2],sys.argv[3]
R='/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round35C'
d=json.loads(a) if a.strip() else {"exp":[],"sent":[],"note":""}
u=json.load(open(f'{R}/{s}/ai/p{n}.json'))['user'].split('# نوبتِ تازه')[-1].strip()
d['turn']=u[:400]; json.dump(d,open(f'{R}/man/{s}/f{n}.json','w'),ensure_ascii=False)
PY
echo "$L1" | bash tools/ans.sh $1 $2 2>&1 | grep -v -E '^\[(برگه‌ها)\] \(هیچ' | cut -c1-${C:-900}
