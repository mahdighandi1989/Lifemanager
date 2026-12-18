#!/usr/bin/env python3
# cs.py sid n "reply" [ph] [said,csv] [extra-actions-json] — coach reply with coach_state
import sys,json,subprocess
s,n,reply=sys.argv[1],sys.argv[2],sys.argv[3]
ph=sys.argv[4] if len(sys.argv)>4 else 'e'; said=[x for x in (sys.argv[5] if len(sys.argv)>5 else '').split(',') if x]
extra=json.loads(sys.argv[6]) if len(sys.argv)>6 else []
cs={"do":"coach_state","ph":ph,"said":said,"ans":[],"stuck":False,"fail":False,"role":"self","nat":"practical"}
o={"reply":reply,"memory":"روپوش‌ها/کارِ جاری — آخرین نوبت: "+reply[:60],"actions":extra+[cs]}
subprocess.run(['python3','/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round31D/tools/ans.py',s,n],input=json.dumps(o,ensure_ascii=False),text=True)
