# dump.py SID : sealed label per turn beside what the page showed (FC lines) + the store's 🎯 rows at the end
import json,sys,re
R='/tmp/claude-0/s/967059300564/scratchpad/ml2fc_run5'; s=sys.argv[1]
L=json.load(open(f'{R}/labels/{s}.json')); T=json.load(open(f'{R}/{s}/transcript.json')); F=json.load(open(f'{R}/{s}/fc_end.json'))
pl={}; t=0
for m in T:
    if m['role']=='user': t+=1; continue
    if m['role']=='sys': pl.setdefault(t,[]).append(m['text'])
print(s,'cap',L['cap_q'],'calib',L['calib'])
def lab(x): return ' '.join(o['op']+('('+','.join(str(o[k]) for k in ('fc','verdict','p','kind','count','approx') if k in o)+')' if any(k in o for k in ('fc','verdict','p','kind')) else '') for o in x['lab'])
for x in L['turns']:
    lines=[l for l in pl.get(x['t'],[]) if re.search('🎯|❓|⏳',l)]
    o=[l for l in pl.get(x['t'],[]) if not re.search('🎯|❓|⏳',l)]
    if lab(x)=='NONE' and not lines and not x['page_q'] and not x['q_allowed']: continue
    print(' t%d %s  req %s allow %s'%(x['t'],lab(x),x['page_q'],x['q_allowed']))
    dues=[(o.get('fc'),o['due'].get('greg') if isinstance(o.get('due'),dict) else o.get('due')) for o in x['lab'] if o['op']=='BOOK']
    if dues: print('     due',dues)
    for l in lines: print('     PAGE',l[:260])
    for l in o: print('     (other)',l[:120])
print(' ROWS:')
for r in F['fc']: print('   ',r.get('src',{}).get('mid'),'p',r.get('p'),'hist',[h.get('p') if isinstance(h,dict) else h for h in r.get('pHist',[])],'due',r.get('due'),'->',r.get('outcome'),'by',(r.get('judgedBy') or {}).get('mid'),'|',r.get('q','')[:90])
print(' HELD:',json.dumps(F['held'],ensure_ascii=False)[:300])
