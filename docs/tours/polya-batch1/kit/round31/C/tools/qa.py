# qa.py sid n "reply" [actions-json] -> write rN (minimal fields), drive, print compact digest
import sys,json,subprocess
R='/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round31C'
sid,n,rep=sys.argv[1],sys.argv[2],sys.argv[3]
acts=json.loads(sys.argv[4]) if len(sys.argv)>4 else []
d={"reply":rep,"status":"related","next":False,"outside":"","know":[],"steps":[],"actions":acts}
open(f'{R}/{sid}/ai/r{n}.txt','w').write(json.dumps(d,ensure_ascii=False))
out=subprocess.run(['timeout','560','python3',R+'/tools/run.py',sid],capture_output=True,text=True).stdout
L=out.split('\n')
keep=[l for l in L if not l.startswith(('[مخاطب]','[امروز]','    - اگر کاربر برای موعد','    ساعتِ یادآورها','    - زمینه (نه پرسشِ دوم): حسابی را'))]
print('\n'.join(keep)[-3500:])
