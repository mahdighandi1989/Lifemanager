#!/bin/bash
# rw.sh sid N  (stdin: new reply text) -> rewrite request: copy fresh r(N-1) with new reply text as rN, then drive
R=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round36C; cd $R; s=$1; n=$2; p=$((n-1))
python3 - "$s" "$n" "$p" "$(cat)" <<'PY'
import json,sys,shutil
R='/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round36C'; s,n,p,t=sys.argv[1:5]
d=json.load(open(f'{R}/fresh/{s}/r{p}.txt')); d['reply']=t; o=json.dumps(d,ensure_ascii=False)
open(f'{R}/{s}/ai/r{n}.txt','w').write(o); open(f'{R}/fresh/{s}/r{n}.txt','w').write(o)
shutil.copy(f'{R}/man/{s}/f{p}.json',f'{R}/man/{s}/f{n}.json')
PY
timeout 560 python3 tools/run.py $s 2>&1 | grep -v -E '^\[(برگه‌ها)\] \(هیچ' | cut -c1-${C:-900}
