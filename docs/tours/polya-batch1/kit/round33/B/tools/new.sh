#!/bin/bash
# new.sh sid [src] : create seq from kit ctl and start
R=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round33B; s=$1; src=${2:-$1}; mkdir -p $R/$s
python3 -c "
import json,os,re;K='/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round27B/$src/ctl'
n=len([x for x in os.listdir(K) if re.match(r'c\d+\.json$',x)]);json.dump([{'k':'$src:%d'%i} for i in range(1,n+1)],open('$R/$s/seq.json','w'))"
cd $R; QUIET=${QUIET:-} python3 tools/run.py $s 2>&1 | grep -v Deprecation
