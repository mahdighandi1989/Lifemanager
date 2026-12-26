#!/usr/bin/env python3
# nd.py sid [n] — compact digest: live-problem block (page question), arithmetic block, correction/date/🎯 blocks, new turn
import sys,json,glob,re,os
R='/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round35D'; s=sys.argv[1]; D=f'{R}/{s}/ai'
ns=sorted(int(re.findall(r'\d+',os.path.basename(f))[0]) for f in glob.glob(D+'/p*.need'))
n=int(sys.argv[2]) if len(sys.argv)>2 else (ns[0] if ns else None)
if n is None: print('NO NEED'); sys.exit()
p=json.load(open(f'{D}/p{n}.json')); u=p['user']; print(f'=== {s} p{n} task={p["task"]} step={p["step"]}')
parts=re.split(r'\n(?=# )',u)
want=('# مسئلهٔ زنده','# حسابِ صفحه','# اصلاح','# نتیجهٔ صفحه','# تاریخ','# 🎯','# پیش‌بینی','# صفحه پرسید','# کارِ دیگری','# درخواستِ','# پرسشِ','# کدام','# داوری','# دو مسئله','# چند مسئله','# پیامِ صفحه','# ثبت','# پیام‌های اخیر')
for x in parts:
    h=x.split('\n')[0]
    if any(h.startswith(k) for k in want): print('-----'); print(x[:1800])
m=re.search(r'گزارشِ وضع \(در پایانِ[^\n]*',u)
print('----- NEW TURN:'); print(u.split('# نوبتِ تازه')[-1].strip()[:1500])
