# reuse2.py sid srcsid : loop: drive; when AI pending and srcsid has rN with same TURN -> copy; else stop
import sys,json,os,subprocess,re
R='/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round35C'
sid,src=sys.argv[1],sys.argv[2]
def turn(f): return json.load(open(f))['user'].split('# نوبتِ تازه')[-1].strip()
while True:
    out=subprocess.run(['timeout','560','python3',R+'/tools/run.py',sid],capture_output=True,text=True).stdout
    m=re.search(r'### AI \S+ p(\d+)',out)
    if not m: print(out[-1500:]); break
    n=m.group(1); pf=f'{R}/{sid}/ai/p{n}.json'
    # find src reply with same turn
    hit=None
    for f in sorted(os.listdir(f'{R}/{src}/ai')):
        if f.startswith('p') and turn(f'{R}/{src}/ai/{f}')==turn(pf):
            r=f'{R}/{src}/ai/r'+f[1:-5]+'.txt'
            if os.path.exists(r): hit=r
    j=json.load(open(pf))
    if hit and not j.get('sys','').startswith('تو مشاورِ'):
        open(f'{R}/{sid}/ai/r{n}.txt','w').write(open(hit).read()); print('reused p'+n,'<-',os.path.basename(hit)); continue
    if hit and j.get('sys','').startswith('تو مشاورِ'):
        open(f'{R}/{sid}/ai/r{n}.txt','w').write(open(hit).read()); print('reused consult p'+n); continue
    print(out[-3000:]); break
