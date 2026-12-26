#!/usr/bin/env python3
# ans.py sid n [-r] < reply — coach: JSON {"reply":..,"actions":[..]} with defaults filled; -r: write stdin raw (other tasks)
import sys,json
R='/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round36D'; s,n=sys.argv[1],sys.argv[2]; raw=sys.stdin.read()
if '-r' in sys.argv: out=raw
else:
    a=json.loads(raw); o={"reply":"","memory":"","status":"related","next":False,"outside":"","know":[],"steps":[],"actions":[]}; o.update(a); out=json.dumps(o,ensure_ascii=False)
import os
open(f'{R}/{s}/ai/exp{n}.txt','w').write(os.environ.get('EXP','-'))
open(f'{R}/{s}/ai/r{n}.txt','w').write(out); open(f'{R}/{s}/ai/fresh.tsv','a').write(f'{n}\tFRESH-r35\n'); print('wrote',s,'r'+n)
