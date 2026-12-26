# hand.py SID P 'reply' ['why'] : a fresh coach reply (coach's role) for pending prompt P; actions: none (the store decides FC); logged in new_replies.md
import json,sys,os,re
R='/tmp/claude-0/s/967059300564/scratchpad/ml2fc_run5'; sid,p,rep=sys.argv[1],int(sys.argv[2]),sys.argv[3]; why=sys.argv[4] if len(sys.argv)>4 else ''
D=f'{R}/{sid}'; assert not os.path.exists(f'{D}/ai/r{p}.txt'); assert os.path.exists(f'{D}/ai/p{p}.json')
q=rep.count('؟')+rep.count('?'); assert q<=1,'more than one question'
o={"reply":rep,"memory":("دستیار: "+rep)[:140],"status":"related","next":False,"outside":"","know":[],"actions":[]}
open(f'{D}/ai/r{p}.txt','w').write(json.dumps(o,ensure_ascii=False))
open(f'{D}/new_replies.md','a').write('- p%d: FRESH coach reply (%s): «%s»\n'%(p,why,rep))
print('wrote r%d'%p)
