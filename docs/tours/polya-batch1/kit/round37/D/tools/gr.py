import json,glob,re,sys
# gr.py R sid pattern  — grep sys/ai lines and final.json for pattern (regex)
R,s,pat=sys.argv[1],sys.argv[2],sys.argv[3]; B='/tmp/claude-0/s/967059300564/scratchpad/tour1_polya'
for f in sorted(glob.glob(f'{B}/{R}/{s}/out/s*.json'),key=lambda x:int(re.findall(r's(\d+)\.json',x)[0])):
    d=json.load(open(f))
    for m in d.get('newMsgs',[]):
        if re.search(pat,m): print(f"s{d['step']}:",m[:400])
    r=d.get('r') or ''
    if isinstance(r,str) and re.search(pat,r): 
        for mm in re.finditer(pat,r): print(f"s{d['step']} EVAL:",r[max(0,mm.start()-150):mm.start()+250].replace('\n',' / '))
try:
    F=open(f'{B}/{R}/{s}/out/final.json').read()
    for mm in re.finditer(pat,F): print('FINAL:',F[max(0,mm.start()-200):mm.start()+250].replace('\\n',' / '))
except Exception as e: print('nofinal',e)
