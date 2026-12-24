#!/usr/bin/env python3
# drv.py SID : feed src ctl (SID/src/cK.json, pointer SID/pos) into live ctl until an AI prompt is pending or src ends.
# Also: drv.py SID say "text" | drv.py SID ctl '<json>'  (insert a rebuilt step now, then continue nothing)
import sys,os,json,time,re,subprocess
R='/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round35A'
sid=sys.argv[1]; D=f'{R}/{sid}'; AI=D+'/ai'; CTL=D+'/ctl'; OUT=D+'/out'
def nums(d,pat): return sorted(int(m.group(1)) for f in os.listdir(d) for m in [re.match(pat,f)] if m)
def pending():
    for n in nums(AI,r'^p(\d+)\.json$'):
        if not os.path.exists(f'{AI}/r{n}.txt'): return n
def lastctl():
    c=nums(CTL,r'^c(\d+)\.json$'); return c[-1] if c else 0
def outsum(n):
    try: o=json.load(open(f'{OUT}/s{n}.json'))
    except Exception: return
    if o.get('exit'): print('EXIT done'); return
    for k in ('error','eval0','eval','clock','stateError'):
        if o.get(k): print(f'  {k.upper()}:',(o[k] if isinstance(o[k],str) else json.dumps(o[k],ensure_ascii=False))[:int(os.environ.get('EW','700'))])
    if o.get('log'): print('  LOG:',json.dumps(o['log'],ensure_ascii=False)[:300])
    s=o.get('state') or {}
    if os.environ.get('MSG'):
        for m in (s.get('msgs') or [])[-int(os.environ.get('MSG')):]: print('  MSG',m[:int(os.environ.get('MW','900'))])
def waitfor(n,timeout=900):
    t0=time.time()
    while time.time()-t0<timeout:
        if pending(): return 'ai'
        if os.path.exists(f'{OUT}/s{n}.json'): time.sleep(0.3); return 'out'
        time.sleep(0.7)
    return 'timeout'
def idsub(data):
    old=sorted(set(re.findall(r'pb_l_[a-z0-9]{8,}', ''.join(open(f'{D}/src/'+x).read() for x in os.listdir(D+'/src') if x.endswith('.json')))))
    rk={o:i for i,o in enumerate(old)}
    data=re.sub(r'\\"eprog_(pb_l_[a-z0-9]{8,})\\"', lambda m: ('\\\\"eprog_\\\\"+__ID(%d)'%rk[m.group(1)] if m.group(1) in rk else m.group(0)), data)
    data=re.sub(r'\\"(pb_l_[a-z0-9]{8,})\\"', lambda m: ('__ID(%d)'%rk[m.group(1)] if m.group(1) in rk else m.group(0)), data)
    data=re.sub(r"'(pb_l_[a-z0-9]{8,})'", lambda m: ('__ID(%d)'%rk[m.group(1)] if m.group(1) in rk else m.group(0)), data)
    data=re.sub(r"'eprog_(pb_l_[a-z0-9]{8,})'", lambda m: ("'eprog_'+__ID(%d)"%rk[m.group(1)] if m.group(1) in rk else m.group(0)), data)
    return data
def put(data):
    if 'pb_l_' in data: data=idsub(data)
    n=lastctl()+1; open(f'{CTL}/c{n}.json','w').write(data); return n
def vv():
    n=pending()
    if False:
        open(f'{AI}/r{n}.txt','w').write(open(f'{D}/keep/r{n}.txt').read()); print(f'  (kept answer r{n})'); time.sleep(2); return 'again'
    subprocess.run(['python3',R+'/tools/vv.py',sid])
mode=sys.argv[2] if len(sys.argv)>2 else 'run'
if mode in ('say','ctl'):
    data=json.dumps({'say':sys.argv[3]},ensure_ascii=False) if mode=='say' else sys.argv[3]
    json.loads(data); n=put(data); print(f'live c{n} (rebuilt): {data[:200]}')
    with open(D+'/rebuilt.log','a') as f: f.write(f'c{n}\t{data}\n')
    w=waitfor(n); print(w)
    if w=='out': outsum(n)
    if w=='ai': vv()
    sys.exit()
# run
while pending():
    if vv()!='again': sys.exit()
src=nums(D+'/src',r'^c(\d+)\.json$'); stop=int(os.environ.get('UNTIL','0') or 0)
while True:
    lc=lastctl()
    if lc and not os.path.exists(f'{OUT}/s{lc}.json'):
        w=waitfor(lc)
        if w=='ai':
            if vv()=='again': continue
            break
        if w=='timeout': print('TIMEOUT on c',lc); break
        outsum(lc)
    pos=int(open(D+'/pos').read()) if os.path.exists(D+'/pos') else 0
    if pos>=len(src): print('SRC END pos',pos); break
    k=src[pos]
    if stop and k>=stop: print('UNTIL reached src c',k); break
    data=open(f'{D}/src/c{k}.json').read()
    hold=set(open(D+'/hold').read().split()) if os.path.exists(D+'/hold') else set()
    if str(k) in hold and os.environ.get('RELEASE')!=str(k) and '"exit"' not in data: print(f'HOLD at src c{k} (pos {pos}): {data[:300]}'); break
    if '"exit"' in data and not os.environ.get('EXITOK'): print('KIT EXIT reached (not sent) at src c',k); break
    n=put(data); open(D+'/pos','w').write(str(pos+1))
    with open(D+'/map.log','a') as f: f.write(f'src c{k} -> live c{n}\n')
    print(f'src c{k} -> c{n}: {data[:int(os.environ.get("CW","220"))]}')
    w=waitfor(n)
    while w=='ai':
        if vv()!='again': break
        w=waitfor(n)
    if w=='ai': break
    if w=='timeout': print('TIMEOUT'); break
    outsum(n)
    if '"exit"' in data: print('EXIT step'); break
