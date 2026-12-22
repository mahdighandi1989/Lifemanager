# c32.py sid [W] -> compare r31 vs r32 outputs per step (eval/eval0/shotjs/error + new sys/ai msgs), normalized
import json,sys,re,os,glob
T='/tmp/claude-0/s/967059300564/scratchpad/tour1_polya'
s=sys.argv[1]; W=int(sys.argv[2]) if len(sys.argv)>2 else 500
def norm(x):
    x=re.sub(r'pb_l_[a-z0-9]+|achat_[a-z0-9]+|\d{4}-\d\d-\d\dT[\d:.]+Z|lv_[a-z0-9]+|sh\d+|[a-z]+_[a-z0-9]{8,}|\d\d:\d\d|\d+ (دقیقه|ثانیه)|#\d{3}','X',x); return x
def ld(f):
    try: return json.load(open(f))
    except Exception: return {}
fs=sorted(glob.glob(f'{T}/round33C/{s}/out/s*.json'),key=lambda x:int(x.split('/s')[-1][:-5]))
prev_a=[];prev_b=[]
for f in fs:
    n=f.split('/s')[-1][:-5]; a=ld(f); b=ld(f'{T}/round32C/{s}/out/s{n}.json')
    for k in ('eval0','eval','shotjs','error'):
        x=norm(json.dumps(a.get(k,''),ensure_ascii=False)); y=norm(json.dumps(b.get(k,''),ensure_ascii=False))
        if x!=y:
            i=0
            while i<min(len(x),len(y)) and x[i]==y[i]: i+=1
            st=max(0,i-60)
            print(f's{n} {k} @{i}\n  32: {y[st:st+W]}\n  33: {x[st:st+W]}')
    ma=[m for m in a.get('state',{}).get('msgs',[]) if m.startswith('sys:')]; mb=[m for m in b.get('state',{}).get('msgs',[]) if m.startswith('sys:')]
    na=[m for m in ma if m not in prev_a]; nb=[m for m in mb if m not in prev_b]
    if [norm(m) for m in na]!=[norm(m) for m in nb]:
        print(f's{n} SYS\n  32: '+' ‖ '.join(m[:W] for m in nb)+'\n  33: '+' ‖ '.join(m[:W] for m in na))
    prev_a=ma; prev_b=mb
