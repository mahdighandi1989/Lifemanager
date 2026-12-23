#!/usr/bin/env python3
"""so.py sid 'json' : answer a raw (non-coach) pending call with the given JSON text, then run"""
import json,sys,os,re
R='/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round34B'; sid=sys.argv[1]; a=f'{R}/{sid}/ai'
ps=sorted(int(f[1:-5]) for f in os.listdir(a) if re.match(r'p\d+\.json$',f)); p=next(x for x in ps if not os.path.exists(f'{a}/r{x}.txt'))
d=json.loads(sys.argv[2]); open(f'{a}/r{p}.txt','w',encoding='utf-8').write(json.dumps(d,ensure_ascii=False)); print('answered p',p)
os.execvp('python3',['python3',f'{R}/tools/run.py',sid])
