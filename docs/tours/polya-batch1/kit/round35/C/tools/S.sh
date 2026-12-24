#!/bin/bash
# S.sh sid N  (stdin: line1 reply text, line2 extra coach_state JSON (or {}), line3 audit JSON, line4 optional extra actions JSON array)
R=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round35C; cd $R
IN=$(cat); T=$(echo "$IN" | sed -n 1p); X=$(echo "$IN" | sed -n 2p); A=$(echo "$IN" | sed -n 3p); E=$(echo "$IN" | sed -n 4p)
J=$(python3 - "$1" "$2" "$T" "$X" "$E" <<'PY'
import json,sys,glob,os
s,n,t,x,e=sys.argv[1:6]
R='/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round35C'
prev=None
for k in range(int(n)-1,0,-1):
    f=f'{R}/fresh/{s}/r{k}.txt'
    if os.path.exists(f):
        d=json.load(open(f))
        if 'title' in d: prev=d; break
cs={"do":"coach_state","said":[],"ans":[],"stuck":False,"fail":False,"role":"self"}
cs.update({k:v for k,v in (prev or {}).get('_cs',{}).items()})
xx=json.loads(x) if x.strip() else {}
cs.update(xx)
acts=(json.loads(e) if e.strip() else [])+[cs]
mem=((prev or {}).get('memory','')+' / '+t[:90])[-1500:]
d={"reply":t,"title":(prev or {}).get('title',''),"pinned":(prev or {}).get('pinned',''),"memory":mem,"status":"related","next":False,"outside":"","know":[],"steps":[],"actions":acts,"_cs":{k:cs[k] for k in ('ph','nat','register') if k in cs}}
print(json.dumps(d,ensure_ascii=False))
PY
)
printf '%s\n%s\n' "$J" "$A" | tools/R.sh $1 $2
