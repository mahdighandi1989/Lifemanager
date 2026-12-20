# score.py DUMPDIR CORPUS.json OUT.json : mechanical shape check of every CORPUS_R31_F6 entry on a whole-tour dump
import json,sys,os,re,gzip
D,CF,OUT=sys.argv[1:4]
C=json.load(open(CF))
cache={}
def load(run):
    if run in cache: return cache[run]
    p=os.path.join(D,run+'.dump.json')
    if not os.path.exists(p): cache[run]=None; return None
    j=json.load(open(p)); cur={}; T=[]
    for t in j.get('turns',[]):
        cur=dict(cur); cur.update(t.get('d') or {}); x=dict(cur); rm=(t.get('r') or {}).get('m'); x['msg']=(cur.get('msg') or [])+(['@@']+rm if isinstance(rm,list) else []); T.append(x)
    cache[run]=T; return T
WD='(?:شنبه|یکشنبه|دوشنبه|سه‌شنبه|چهارشنبه|پنجشنبه|جمعه) '
def norm(s): return re.sub(r'\s+',' ',s.replace('\u200c',' ')).strip()
def lines_for(T,sent):
    key='user: '+sent[:60]
    for i,t in enumerate(T):
        M=t.get('msg') or []
        idx=[k for k,m in enumerate(M) if m.startswith('user: ') and norm(m[6:66])==norm(sent[:60])]
        if not idx: continue
        # take a later turn too (page lines may land after the capture)
        out=[]; today=[]
        for t2 in T[i:i+3]:
            M2=t2.get('msg') or []
            k2=[k for k,m in enumerate(M2) if m.startswith('user: ') and norm(m[6:66])==norm(sent[:60])]
            if not k2: continue
            k=k2[-1]; L=[]
            for m in M2[k+1:]:
                if m.startswith('user: ') or m=='@@': break
                if m.startswith('sys: '): L.append(m[5:])
            if len(L)>=len(out): out=L
            today=t2.get('today') or today
        return out,today
    return None,None
def check(e,L,today):
    sh=e.get('expected_shape') or {}; kind=sh.get('kind') or ''; days=[re.sub('^'+WD,'',d['text']) for d in sh.get('days',[]) if d.get('text')]
    pg=' '.join(L); ok=[]
    for k in kind.split('+'):
        if k in('ask','asks','move','ask_again','forecast_due','forecast_dues'): ok.append(all(d in pg for d in days) and bool(re.search('درست است|کدام|موعد',pg)))
        elif k=='book': ok.append(all(d in pg or any(d in r for r in today) for d in days) and bool(re.search('ثبت',pg)) )
        elif k in('which_day',): ok.append('کدام روز' in pg)
        elif k in('which_of','today_or_next','today_or_next_per_act','which_one','forecast_due_which_of'): ok.append(('کدام' in pg or ' یا ' in pg) and all(d in pg for d in days))
        elif k=='past_act_line': ok.append('کارِ گذشته' in pg)
        elif k=='past_day_ask': ok.append('گذشته — کدام روز' in pg)
        elif k=='nothing': ok.append(not re.search('📅 (?!پرسشِ تاریخ بی‌جواب)|📌|⏰',pg))
        elif k=='close': ok.append(bool(re.search('انجام شد|بسته',pg)) or not re.search('📅 (?!پرسشِ تاریخ بی‌جواب)',pg))
        else: ok.append(None)
    if any(o is None for o in ok): return 'unknown'
    return 'held' if all(ok) else 'failed'
res={}
for e in C:
    m=re.match(r'round31([ABCD])/(\S+) ',e.get('src','')+' ')
    if not m or not e.get('sentence') or not e.get('expected_shape'): res[e['id']]='n/a'; continue
    T=load(m.group(1)+'_'+m.group(2))
    if T is None: res[e['id']]='norun'; continue
    L,today=lines_for(T,e['sentence'])
    if L is None: res[e['id']]='notfound'; continue
    res[e['id']]=check(e,L,today)
json.dump(res,open(OUT,'w'),ensure_ascii=False,indent=0)
import collections; print(collections.Counter(res.values()))
