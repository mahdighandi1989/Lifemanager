# w.py D c np : wait for a new coach prompt (> np) or out/s{c}.json
import os,sys,time,json,subprocess
D,c,np=sys.argv[1],int(sys.argv[2]),int(sys.argv[3])
t0=time.time()
while True:
    ps=sorted(int(f[1:-5]) for f in os.listdir(D+'/ai') if f.startswith('p') and f.endswith('.json'))
    rs=set(int(f[1:-4]) for f in os.listdir(D+'/ai') if f.startswith('r') and f.endswith('.txt'))
    pend=[x for x in ps if x not in rs]
    if pend:
        time.sleep(0.5); print('=== COACH PROMPT p%d (ctl c%d)'%(pend[0],c)); subprocess.run(['python3',os.path.dirname(__file__)+'/v.py',D,str(pend[0])]); break
    sf=D+'/out/s%d.json'%c
    if os.path.exists(sf):
        time.sleep(0.3); s=json.load(open(sf)); st=s.get('state',{})
        print('=== STEP s%d done'%c, {k:s[k] for k in s if k not in ('state','log')}, 'log:',s.get('log'))
        for m in st.get('msgs',[])[-3:]: print('  >',m[:900])
        print('  main:', (st.get('main') or '')[:600].replace('\n',' | '))
        break
    if time.time()-t0>900: print('TIMEOUT'); break
    time.sleep(1)
