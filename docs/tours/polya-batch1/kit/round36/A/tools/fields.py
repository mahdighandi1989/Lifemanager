# fields.py SID : build SID/fields.tsv from ai/rN.txt (sent), exp/pN.txt (expected, comma list), aout/pN.txt + next prompt (verified), fov.tsv overrides
import json,re,os,sys
R='/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round36A'
s=sys.argv[1]; D=f'{R}/{s}'
F=['fcast','fcast_verdict','past','plan','plan_done','deadline_done','goal_update','retract','register','guess']
ov={}
if os.path.exists(D+'/fov.tsv'):
    for l in open(D+'/fov.tsv',encoding='utf-8'):
        x=l.rstrip('\n').split('\t')
        if len(x)>=4: ov[(x[0],x[1])]=x[2:]
ns=sorted(int(m.group(1)) for f in os.listdir(D+'/ai') for m in [re.match(r'r(\d+)\.txt$',f)] if m)
rows=[]; tot={f:[0,0,0,0] for f in F}
def nxt(n):
    f=f'{D}/ai/p{n+1}.json'
    return json.load(open(f))['user'] if os.path.exists(f) else ''
for n in ns:
    p=json.load(open(f'{D}/ai/p{n}.json'))
    if p.get('task')!='lla_coach' and not os.path.exists(f'{D}/exp/p{n}.txt'): continue
    try: r=json.loads(open(f'{D}/ai/r{n}.txt').read())
    except Exception: r={}
    cs={}; acts=r.get('actions') or []
    for a in acts:
        if a.get('do')=='coach_state': cs=a
    sent=set(k for k in F if k in cs and cs[k] not in (None,[],{},''))
    if any(a.get('do')=='fcast_verdict' for a in acts): sent.add('fcast_verdict')
    if cs.get('guess_res'): sent.add('guess')
    if any(a.get('do')=='deadline' for a in acts): sent.add('plan')
    exp=set(x.strip() for x in (open(f'{D}/exp/p{n}.txt').read().split(',') if os.path.exists(f'{D}/exp/p{n}.txt') else []) if x.strip())
    sysl='\n'.join(l for l in (open(f'{D}/aout/p{n}.txt',encoding='utf-8',errors='replace').read().split('\n') if os.path.exists(f'{D}/aout/p{n}.txt') else []) if l.startswith('  > sys'))
    nu=nxt(n)
    def ver(f):
        if f=='fcast': return 'yes' if '🎯 ثبت شد' in sysl or ('🎯' in sysl and 'پیش‌تر' in sysl) else 'no'
        if f=='fcast_verdict': return 'yes' if re.search('⇐ (شد|نشد)',sysl) else 'no'
        if f=='past': return 'yes' if 'کارِ گذشته' in sysl else 'no'
        if f=='plan': return 'yes' if ('📌' in sysl or '📅' in sysl or 'موعد' in sysl) else 'no'
        if f in ('plan_done','deadline_done'):
            v=cs.get(f) or {}; i=v.get('id') if isinstance(v,dict) else None
            if i and nu: return 'yes' if not re.search(r'\b%s: «'%re.escape(i),nu) else 'no'
            return 'yes' if 'انجام شد' in sysl else 'no'
        if f=='goal_update':
            v=(cs.get(f) or {}).get('text','')
            m=re.search(r'خواستهٔ اصلی \(سنجاق‌شده\): ([^\n]*)',nu)
            return 'yes' if v and m and v.strip()[:20] in m.group(1) else 'no'
        if f=='retract': return 'yes' if re.search('اصلاح|↩|پس گرفت',sysl) or re.search(r'# اصلاحی که صفحه انجام داد',nu) else 'no'
        return 'na'
    any_row=False
    for f in F:
        e='yes' if f in exp else 'no'; se='yes' if f in sent else 'no'
        if e=='no' and se=='no': continue
        any_row=True
        v=ver(f) if se=='yes' else 'na'; eo=('yes' if v in ('yes','na') else 'no') if se=='yes' else ('no' if e=='yes' else 'na')
        note=''
        if e=='yes' and se=='no': note='model-missed'
        if e=='no' and se=='yes': note='sent-not-expected'
        if (f'p{n}',f) in ov:
            o=ov[(f'p{n}',f)]; v=o[0] or v; eo=(o[1] if len(o)>1 and o[1] else eo); note=(o[2] if len(o)>2 else note)
        rows.append(f'p{n}\t{f}\t{e}\t{se}\t{v}\t{eo}\t{note}')
        t=tot[f]; t[0]+=e=='yes'; t[1]+=se=='yes'; t[2]+=v=='yes'; t[3]+=eo=='yes' and se=='yes'
    if not any_row: rows.append(f'p{n}\t—\tno\tno\tna\tna\tno field called for')
open(D+'/fields.tsv','w',encoding='utf-8').write('p\tfield\texpected\tsent\tverified-by-page\teffect-ok\tnote\n'+'\n'.join(rows)+'\n')
print(s,'turns',len(set(r.split('\t')[0] for r in rows)),'| '+' '.join(f'{f}:{t[0]}/{t[1]}/{t[2]}/{t[3]}' for f,t in tot.items() if any(t)))
json.dump(tot,open(D+'/fields_tot.json','w'))
