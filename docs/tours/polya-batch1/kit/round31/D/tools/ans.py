#!/usr/bin/env python3
# ans.py sid n  < json-ish on stdin: {"reply":..., "actions":[...], ...}  — fills defaults and writes ai/r<n>.txt
import sys,json
R='/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round31D'; s,n=sys.argv[1],sys.argv[2]
a=json.loads(sys.stdin.read())
o={"reply":"","memory":"","status":"related","next":False,"outside":"","know":[],"steps":[],"actions":[]}; o.update(a)
open(f'{R}/{s}/ai/r{n}.txt','w').write(json.dumps(o,ensure_ascii=False)); print('wrote',s,'r'+n)
