#!/usr/bin/env python3
"""rw.py sid 'new reply' : answer a page rewrite request — same JSON as the previous reply, only reply text changed; then run."""
import json,sys,os,re
R='/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round34B'; sid=sys.argv[1]; D=f'{R}/{sid}/ai'
ps=sorted(int(f[1:-5]) for f in os.listdir(D) if re.match(r'p\d+\.json$',f)); p=[n for n in ps if not os.path.exists(f'{D}/r{n}.txt')][0]
prev=json.load(open(f'{D}/r{p-1}.txt')); prev['reply']=sys.argv[2]
open(f'{D}/r{p}.txt','w').write(json.dumps(prev,ensure_ascii=False)); print('rewrote p',p)
os.execvp('python3',['python3',f'{R}/tools/run.py',sid])
