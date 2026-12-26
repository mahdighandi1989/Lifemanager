#!/bin/bash
# refeed.sh SID OLDDIR : replay her says and the recorded coach replies from an earlier try (same order)
R=/tmp/claude-0/s/967059300564/scratchpad/ml2fc_run4; D=$R/$1; O=$2
n=$(ls $O/ctl | grep -c '^c[0-9]*\.json$')
for i in $(seq 1 $n); do
  grep -q -E "\"(say|clock)\"" $O/ctl/c$i.json || continue
  bash $R/tools/say.sh $1 $O/ctl/c$i.json > /dev/null
  while :; do
    pend=$(python3 -c "
import os;D='$D';ps=sorted(int(f[1:-5]) for f in os.listdir(D+'/ai') if f.startswith('p') and f.endswith('.json'));rs=set(int(f[1:-4]) for f in os.listdir(D+'/ai') if f.startswith('r') and f.endswith('.txt'));pp=[x for x in ps if x not in rs];print(pp[0] if pp else '')")
    [ -z "$pend" ] && break
    [ -f $O/ai/r$pend.txt ] || { echo "no old reply r$pend"; exit 0; }
    cp $O/ai/r$pend.txt $D/ai/r$pend.txt; sleep 3
    c=$(ls $D/ctl | grep -c '^c[0-9]*\.json$'); while [ ! -f $D/out/s$c.json ]; do sleep 1; p2=$(ls $D/ai | grep -c '^p'); r2=$(ls $D/ai | grep -c '^r'); [ $p2 -gt $r2 ] && break; done
  done
done
cp $O/memory.txt $D/memory.txt 2>/dev/null; echo refed
