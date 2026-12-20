import json,sys,os,re,collections
B,N=sys.argv[1],sys.argv[2]
def final(path):
    d=json.load(open(path)); st={}; firsts={}
    for t in d['turns']:
        for k,v in (t.get('d') or {}).items(): st[k]=v
    return st
def norm(x): 
    x=re.sub(r'\d{4}-\d\d-\d\dT[\d:.]+Z','ISO',x); x=re.sub(r'pb_l_[a-z0-9]+','PID',x); x=re.sub(r'\b[a-z]{1,6}_m[a-z0-9]{9,}\b','RID',x); return x
def sysl(st): return [norm(m.split(' ⟦')[0]) for m in st.get('msg',[]) if m.startswith('sys: ')]
tot=collections.Counter(); out=[]
for f in sorted(os.listdir(N)):
    if not f.endswith('.dump.json') or not os.path.exists(os.path.join(B,f)): continue
    b=final(os.path.join(B,f)); n=final(os.path.join(N,f)); run=f[:-10]
    cb=collections.Counter(sysl(b)); cn=collections.Counter(sysl(n))
    add=list((cn-cb).elements()); rem=list((cb-cn).elements())
    fb=collections.Counter(norm(x) for x in b.get('fcast',[])); fn=collections.Counter(norm(x) for x in n.get('fcast',[]))
    fa=list((fn-fb).elements()); fr=list((fb-fn).elements())
    lb=collections.Counter(norm(x) for L in (b.get('log') or {}).values() for x in L); ln=collections.Counter(norm(x) for L in (n.get('log') or {}).values() for x in L)
    la=[x for x in (ln-lb).elements()]; lr=[x for x in (lb-ln).elements()]
    tb=collections.Counter(norm(x) for x in b.get('today',[])); tn=collections.Counter(norm(x) for x in n.get('today',[]))
    ta=list((tn-tb).elements()); tr=list((tb-tn).elements())
    if add or rem or fa or fr or la or lr or ta or tr:
        out.append('## '+run)
        for k,L in (('+sys',add),('-sys',rem),('+fc',fa),('-fc',fr),('+📜',la),('-📜',lr),('+today',ta),('-today',tr)):
            for x in L: out.append('  %s %s'%(k,x[:300])); tot[k]+=1
print('\n'.join(out)); print('TOTAL',dict(tot))
