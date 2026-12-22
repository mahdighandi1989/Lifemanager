import json,sys,os,re
R='/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round33B'
s=sys.argv[1]; n=int(sys.argv[2]); d=json.load(open(f'{R}/{s}/ai/p{n}.json',encoding='utf-8')); u=d['user']
print(f'=== {s} p{n} task={d.get("task")} len={len(u)}')
if os.environ.get('RAW'): print(u); sys.exit()
KEEP=('# کارِ پیشین','# اصلاح','# پیام‌های اخیرِ صفحه','# مسئلهٔ زندهٔ این سشن','# حساب','# وارسیِ حساب','# پرسشِ بستهٔ صفحه','# پاسخِ او','# پیش‌بینی','# برنامه','# موعد','# 🎯','# داوری','# نتیجهٔ','# وضعِ کنونی','# نردبان','# کمبود','# پرونده','# برگه')+tuple(x for x in os.environ.get('SEC','').split('|') if x)
SKIP=('# پرونده‌های تمرینِ باز: هنوز هیچ',)
BL=int(os.environ.get('BL','700'))
for p in re.split(r'(?m)^(?=# )',u):
    hd=p.split('\n',1)[0]
    if hd.startswith('# نوبتِ تازه') or hd.startswith(SKIP): continue
    if hd.startswith('# مربیِ حل'):
        print(hd[:140])
        for l in p.split('\n'):
            if 'پیشنهادِ این نوبت' in l: i=l.find('پیشنهادِ این نوبت'); print('  PROPOSAL',l[i:i+220])
            if 'پرسشِ این نوبت همین است' in l: print('  ',l[:300])
        continue
    if hd.startswith('# گفت‌وگو تا این لحظه'):
        print('CONV…', p[-int(os.environ.get('CONV','300')):].strip().replace('\n',' ⏎ ')); continue
    if 'هیچ برگهٔ بازی' in p: continue
    if hd.startswith(KEEP): print(p.split('ساعتِ یادآورها')[0].strip()[:BL])
j=u.rfind('# نوبتِ تازه'); print('TURN>>', u[j+13:].strip()[:2500])
