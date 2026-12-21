# idfix.py sid N M -> rewrite ids in r32 rN (copied from r31 rM) using aligned id lists of r31 pM and r32 pN prompts; exit 3 if an id cannot be mapped
import json,re,sys
T='/tmp/claude-0/s/967059300564/scratchpad/tour1_polya'
s,n,m=sys.argv[1],sys.argv[2],sys.argv[3]
PAT=r'\b(?:pb_l_|pq_|lv_|achat_|sh|kn_|pr_|dl_|pc_|cs_|tp_|g_|st_)[a-z0-9]{6,}\b'
a=json.load(open(f'{T}/round31C/{s}/ai/p{m}.json')); b=json.load(open(f'{T}/round32C/{s}/ai/p{n}.json'))
def ids(t):
    o=[]
    for x in re.findall(PAT,t):
        if x not in o: o.append(x)
    return o
A=ids(a['user']+a['sys']); B=ids(b['user']+b['sys'])
f=f'{T}/round32C/{s}/ai/r{n}.txt'; r=open(f).read()
need=ids(r); mp={}; bad=[]
for x in need:
    if x in B: continue
    if x in A:
        pre=re.match(r'[a-z_]+?_|sh',x).group(0); la=[y for y in A if y.startswith(pre)]; lb=[y for y in B if y.startswith(pre)]
        i=la.index(x)
        if len(la)==len(lb): mp[x]=lb[i]
        else: bad.append(x)
    else: bad.append(x)
for k,v in mp.items(): r=r.replace(k,v)
open(f,'w').write(r)
if mp: print('idfix',mp)
if bad: print('UNMAPPED',bad); sys.exit(3)
