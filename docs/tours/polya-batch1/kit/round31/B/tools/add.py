#!/usr/bin/env python3
"""add.py sid [ins|app] '<ctl json>' ... : insert ctl entries right after the last sent ctl (ins, default) or append at end"""
import json, os, sys, re
R = '/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round31B'; sid = sys.argv[1]; D = f'{R}/{sid}'
mode = 'ins'; args = sys.argv[2:]
if args and args[0] in ('ins', 'app'): mode = args[0]; args = args[1:]
seq = json.load(open(f'{D}/seq.json'))
k = len([x for x in os.listdir(f'{D}/ctl') if re.match(r'c\d+\.json$', x)]) if os.path.isdir(f'{D}/ctl') else 0
new = [{'ctl': json.loads(x), 'rebuilt': True} for x in args]
if mode == 'app': seq += new
else: seq[k:k] = new
json.dump(seq, open(f'{D}/seq.json', 'w'), ensure_ascii=False, indent=0); print('seq len', len(seq), 'at', k)
