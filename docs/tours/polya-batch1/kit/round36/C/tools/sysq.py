# sysq.py sid -> all distinct sys/ai messages in order with step; marks page questions (sys lines with ؟)
import json,glob,sys,re,os
R=os.environ.get('RR','/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round36C'); s=sys.argv[1]; W=int(sys.argv[2]) if len(sys.argv)>2 else 400
seen=set()
fs=sorted(glob.glob(f'{R}/{s}/out/s*.json'),key=lambda x:int(x.split('/s')[-1][:-5]))
for f in fs:
    n=f.split('/s')[-1][:-5]
    try: st=json.load(open(f)).get('state',{})
    except Exception: continue
    for m in st.get('msgs',[]):
        if m in seen: continue
        seen.add(m)
        if m.startswith('sys:'): print(('Q ' if '؟' in m else '  ')+f's{n} '+m[:W].replace('\n',' / '))
        elif m.startswith('ai:') and len(sys.argv)>3: print(f'  s{n} '+m[:W].replace('\n',' / '))
        elif m.startswith('user:') and len(sys.argv)>3: print(f'  s{n} '+m[:200].replace('\n',' / '))
