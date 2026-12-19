import json,glob,os,re,sys
T='/tmp/claude-0/s/967059300564/scratchpad/tour1_polya'
OUT='/tmp/claude-0/s/967059300564/scratchpad/oracle31/work/turns31.json'
DATE=re.compile(r'امروز\s*\n?\s*([۰-۹]+ \S+ [۰-۹]{4}) \((\d{4}-\d\d-\d\d)\)')
def new_turn(u):
    i=u.find('# نوبتِ تازه')
    if i<0: return None
    s=u[i+len('# نوبتِ تازه'):].strip()
    j=s.find('\n# ')
    if j>=0: s=s[:j].strip()
    return s
def hist(u):
    i=u.find('# گفت‌وگو تا این لحظه'); j=u.find('# نوبتِ تازه')
    if i<0 or j<0: return []
    lines=u[i:j].split('\n')[1:]
    out=[]
    for L in lines:
        m=re.match(r'^(کاربر|دستیار|سامانه): ?(.*)$',L)
        if m: out.append([m.group(1),m.group(2)])
        elif out: out[-1][1]+='\n'+L
    return out
runs=[]
for rd in sorted(glob.glob(T+'/round31?/*/ai')):
    rel=rd[len(T)+1:-3]
    ps=sorted(glob.glob(rd+'/p*.json'), key=lambda x:int(re.search(r'p(\d+)\.json',x).group(1)))
    turns=[]
    H=[]
    for p in ps:
        n=int(re.search(r'p(\d+)\.json',p).group(1))
        try: d=json.load(open(p))
        except Exception as e: continue
        u=d.get('user','')
        m=DATE.search(u)
        rpath=rd+f'/r{n}.txt'
        reply=open(rpath).read() if os.path.exists(rpath) else None
        turns.append(dict(p=n,task=d.get('task'),today=(m.group(1) if m else None),iso=(m.group(2) if m else None),say=new_turn(u),reply=reply,hist=hist(u)))
    # page lines after each turn: in next prompt's hist, lines after the say
    for k,t in enumerate(turns):
        t['page_after']=[]
        if k+1<len(turns) and t['say']:
            h=turns[k+1]['hist']
            idx=None
            for q in range(len(h)-1,-1,-1):
                if h[q][0]=='کاربر' and h[q][1].strip()==t['say'].strip(): idx=q;break
            if idx is not None:
                for q in range(idx+1,len(h)):
                    if h[q][0]=='کاربر': break
                    if h[q][0]=='سامانه': t['page_after'].append(h[q][1])
    for t in turns: t.pop('hist')
    runs.append(dict(run=rel,turns=turns,clock0=(open(T+'/'+rel+'/clock0').read().strip() if os.path.exists(T+'/'+rel+'/clock0') else None)))
json.dump(runs,open(OUT,'w'),ensure_ascii=False,indent=0)
print(len(runs), sum(len(r['turns']) for r in runs), sum(1 for r in runs for t in r['turns'] if t['say']), sum(1 for r in runs for t in r['turns'] if t['iso']))
