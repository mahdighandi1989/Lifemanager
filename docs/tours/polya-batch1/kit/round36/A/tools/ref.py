# ref.py SID : show r35 reply whose prompt has the same «# نوبتِ تازه» text as the pending r36 prompt (reference only, never copy)
import json,os,re,sys
T='/tmp/claude-0/s/967059300564/scratchpad/tour1_polya'; s=sys.argv[1]
D=f'{T}/round36A/{s}/ai'; O=f'{T}/round35A/{s}/ai'
ns=sorted(int(m.group(1)) for f in os.listdir(D) for m in [re.match(r'p(\d+)\.json$',f)] if m); n=ns[-1]
def turn(u): i=u.find('# نوبتِ تازه'); return u[i:i+600]
t=turn(json.load(open(f'{D}/p{n}.json'))['user'])
for m in sorted(int(x.group(1)) for f in os.listdir(O) for x in [re.match(r'p(\d+)\.json$',f)] if x):
    if turn(json.load(open(f'{O}/p{m}.json'))['user'])==t and os.path.exists(f'{O}/r{m}.txt'):
        r=open(f'{O}/r{m}.txt').read()
        try:
            j=json.loads(r); a=[x for x in j.get('actions',[]) ]
            print(f'R35 p{m}:',j.get('reply','')[:int(os.environ.get('RW','500'))]); print('  ACT:',json.dumps(a,ensure_ascii=False)[:int(os.environ.get('AW','700'))])
            extra={k:v for k,v in j.items() if k not in ('reply','actions','status','next','outside','know')}
            if extra: print('  TOP:',json.dumps(extra,ensure_ascii=False)[:300])
        except Exception: print('R35 raw',r[:500])
        break
else: print('no r35 match')
