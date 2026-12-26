#!/bin/bash
# rep.sh SID < reply.json : answer the oldest pending coach prompt, then wait as say.sh does
R=/tmp/claude-0/s/967059300564/scratchpad/ml2fc_run5; D=$R/$1
c=$(ls $D/ctl | grep -c '^c[0-9]*\.json$')
pend=$(python3 -c "
import os;D='$D';ps=sorted(int(f[1:-5]) for f in os.listdir(D+'/ai') if f.startswith('p') and f.endswith('.json'));rs=set(int(f[1:-4]) for f in os.listdir(D+'/ai') if f.startswith('r') and f.endswith('.txt'));print([x for x in ps if x not in rs][0])")
cat > $D/ai/r$pend.txt.tmp; python3 -c "import json,sys;json.load(open('$D/ai/r$pend.txt.tmp'))" || { echo BAD JSON; exit 1; }
mv $D/ai/r$pend.txt.tmp $D/ai/r$pend.txt; np=$pend
python3 $R/tools/w.py $D $c $np
