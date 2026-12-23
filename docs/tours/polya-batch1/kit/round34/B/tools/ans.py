#!/usr/bin/env python3
"""ans.py sid  (stdin: reply JSON) : answer pending call then continue run.py"""
import json, os, sys, re
R = '/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round34B'; sid = sys.argv[1]; D = f'{R}/{sid}'
a = f'{D}/ai'; ps = sorted(int(f[1:-5]) for f in os.listdir(a) if re.match(r'p\d+\.json$', f))
n = next((x for x in ps if not os.path.exists(f'{a}/r{x}.txt')), None)
t = sys.stdin.read().strip(); d = json.loads(t)
assert 'reply' in d
open(f'{a}/r{n}.txt', 'w', encoding='utf-8').write(json.dumps(d, ensure_ascii=False)); print('answered p', n)
os.execvp('python3', ['python3', f'{R}/tools/run.py', sid])
