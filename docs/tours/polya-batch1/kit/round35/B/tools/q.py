#!/usr/bin/env python3
"""q.py sid 'reply' ['coach_state json (without do)' | '-'] ['[extra actions]'] : build the full model JSON (title/pinned carried, memory accumulated) and answer"""
import json, os, sys, re, subprocess
R = '/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round35B'; sid = sys.argv[1]; D = f'{R}/{sid}'
a = f'{D}/ai'; ps = sorted(int(f[1:-5]) for f in os.listdir(a) if re.match(r'p\d+\.json$', f))
n = next((x for x in ps if not os.path.exists(f'{a}/r{x}.txt')), None)
prev = {}
for m in range(n - 1, 0, -1):
    try: prev = json.load(open(f'{a}/r{m}.txt')); break
    except Exception: pass
u = json.load(open(f'{a}/p{n}.json'))['user']; j = u.rfind('# نوبتِ تازه'); turn = u[j + 13:].strip()
mem = (prev.get('memory') or '')
if not turn.startswith('['): mem = (mem + ' · ' + turn[:90]).strip(' ·')
mem = mem[-900:]
d = {'reply': sys.argv[2], 'title': prev.get('title', ''), 'pinned': prev.get('pinned', ''), 'memory': mem, 'status': 'related', 'next': False, 'outside': '', 'know': [], 'steps': prev.get('steps', []), 'actions': []}
if len(sys.argv) > 4 and sys.argv[4].strip(): d['actions'] += json.loads(sys.argv[4])
if len(sys.argv) > 3 and sys.argv[3] != '-':
    cs = json.loads(sys.argv[3]); cs = dict({'do': 'coach_state'}, **cs); d['actions'].append(cs)
if len(sys.argv) > 5: d.update(json.loads(sys.argv[5]))
open(f'{a}/r{n}.txt', 'w', encoding='utf-8').write(json.dumps(d, ensure_ascii=False)); print('answered p', n)
os.execvp('python3', ['python3', f'{R}/tools/run.py', sid])
