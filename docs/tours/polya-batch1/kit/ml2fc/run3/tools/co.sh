#!/bin/bash
# co.sh SID 'reply' ['coach_state json object or ""'] ['extra actions json array or ""'] : build the coach JSON and answer
R=/tmp/claude-0/s/967059300564/scratchpad/ml2fc_run3; D=$R/$1
python3 - "$2" "${3:-}" "${4:-}" "$D" > $D/r.json <<'PY'
import json,sys
rep,cs,ex,D=sys.argv[1:5]
mem_f=D+'/memory.txt'
try: mem=open(mem_f).read()
except: mem=''
mem=(mem+' | دستیار: '+rep[:140]).strip(' |')[-1800:]
open(mem_f,'w').write(mem)
acts=[]
if cs: acts.append(dict({"do":"coach_state"},**json.loads(cs)))
if ex: acts+=json.loads(ex)
q=rep.count('؟')+rep.count('?')
if q>1: sys.stderr.write('REPLY HAS %d QUESTION MARKS — not sent\n'%q); sys.exit(3)
print(json.dumps({"reply":rep,"memory":mem,"status":"related","next":False,"outside":"","know":[],"actions":acts},ensure_ascii=False))
PY
[ -s $D/r.json ] || exit 3
bash $R/tools/rep.sh $1 < $D/r.json | tee $D/last.out | grep -q 'بازنویسی کن' && echo '!!! REWRITE PENDING'; cat $D/last.out
