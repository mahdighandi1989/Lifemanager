#!/usr/bin/env python3
# need.py sid [n] — show pending AI call digest: new turn block, turn-question lines, coach_state ask lines, last msgs
import sys,json,glob,os,re
R='/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round32D'; s=sys.argv[1]; D=f'{R}/{s}/ai'
ns=sorted(int(re.findall(r'\d+',os.path.basename(f))[0]) for f in glob.glob(D+'/p*.need'))
if len(sys.argv)>2: ns=[int(sys.argv[2])]
if not ns: print('NO NEED'); sys.exit()
n=ns[0]; p=json.load(open(f'{D}/p{n}.json')); u=p['user']
print(f'=== {s} p{n} task={p["task"]} step={p["step"]} len={len(u)}')
full='-f' in sys.argv
if full: print(u); sys.exit()
parts=re.split(r'\n(?=# )',u)
heads=[x.split('\n')[0][:80] for x in parts]
print('HEADS:',' | '.join(heads))
keep=('# نوبتِ تازه','# پرسشِ این نوبت','# وضعِ کنونی','# اصلاح','# کارِ پیشین','# حساب','# مخاطب','# پیش‌بینی','# تاریخ','# پیام‌های اخیر','# گفت‌وگو','# صفحه')
for x in parts:
    h=x.split('\n')[0]
    if any(h.startswith(k) for k in keep) or 'نوبت' in h or 'پرسش' in h or 'coach_state' in x[:300]:
        print('-----'); print(x[:2500])
