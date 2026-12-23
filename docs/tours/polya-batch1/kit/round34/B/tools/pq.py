import json,sys,os,re
R='/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round34B'
s=sys.argv[1]; n=int(sys.argv[2]); d=json.load(open(f'{R}/{s}/ai/p{n}.json',encoding='utf-8')); u=d['user']
print(f'=== {s} p{n} task={d.get("task")} len={len(u)}')
if os.environ.get('RAW'): print(u); sys.exit()
W=int(os.environ.get('PW','700'))
SKIP=('# نقشهٔ سامانه','# سشن','# پرونده‌های تمرینِ باز: هنوز هیچ','# فهرست‌های جاری','# 🧭 نقشهٔ مسیرِ همین','# 🔭 مسئلهٔ حل‌نشدهٔ خودم (قاعدهٔ کوتاه)','# گزارشِ وضع (همهٔ نوبت‌ها)','# دانسته‌های قلمرو','# غربالِ لایه‌ها')
STDLINES=('پرسش‌ها را مکانیکی','قاعدهٔ سبک','زمینه (نه پرسشِ دوم): سکوت','شیوهٔ همان یک پرسشِ نوبت','پایانِ نردبانِ سرنخ','گامِ کوچک ارزش','ادعای محلِ بحث','زمینه (نه پرسشِ دوم): شکل','به تعریف‌ها برگرد','اول کل را ببین','ضرب‌المثلِ','حلی که در همین گفت‌وگو تمام شد','ضمیرِ گفت‌وگو','**گزارشِ وضع (در پایانِ')
for p in re.split(r'(?m)^(?=# )',u):
    hd=p.split('\n',1)[0]
    if not hd.startswith('# ') or hd.startswith(SKIP): continue
    if hd.startswith('# برگه‌های بازِ') and 'هیچ برگهٔ بازی' in p: continue
    if hd.startswith('# امروز'): print('TODAY', p.split('\n')[1][:30]); continue
    if hd.startswith('# مخاطب'): print('AUD', ' '.join(p.split('\n')[1:3])[:200]); continue
    if hd.startswith('# پیش‌نیاز (کمبودِ') and len(p)<1900: continue
    if hd.startswith('# گفت‌وگو تا این لحظه'):
        print('CONV…', p[-int(os.environ.get('CONV','500')):].strip().replace('\n',' ⏎ ')); continue
    if hd.startswith('# صفحهٔ فعلی'):
        L=p.split('\n'); print(L[1][:150]);
        fl=[l for l in L if l.startswith('- k') or 'فیلد' in l[:12]]
        if os.environ.get('FIELDS'): print('\n'.join(L[:60])[:4000])
        continue
    if hd.startswith('# مربیِ حل'):
        print(hd[:160])
        for l in p.split('\n')[1:]:
            if not l.strip() or any(x in l[:60] for x in STDLINES): continue
            if l.startswith('- پرسش‌های «'): 
                i=l.find('· پیشنهادِ این نوبت'); print('  PROPOSAL', l[i:i+200] if i>=0 else ''); continue
            print('  ', l[:W])
        continue
    if hd.startswith('# نوبتِ تازه'): continue
    print(p.strip().split('ساعتِ یادآورها')[0][:int(os.environ.get('BL','900'))])
j=u.rfind('# نوبتِ تازه'); print('TURN>>', u[j+13:].strip()[:3000])
