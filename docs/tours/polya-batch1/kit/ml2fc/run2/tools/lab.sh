#!/bin/bash
# lab.sh SID : print the sealed label (read-only, from origin/ml2fc-label2) — only after the scenario's outputs are saved
cd /home/user/Lifemanager && git show origin/ml2fc-label2:docs/tours/polya-batch1/kit/ml2fc/run2/labels/$1.json | python3 -c "
import json,sys;d=json.load(sys.stdin);print({k:d[k] for k in d if k!='turns'})
for t in d['turns']:
  if t['lab']=='NONE' and not t.get('deep'): continue
  print(t['t'],t['lab'],'q',t.get('q'),'req',t.get('q_req'),'ca',t.get('coach_asks'),json.dumps(t.get('acts'),ensure_ascii=False)[:330],'|',t.get('need','')[:230],'|DEEP',t.get('deep','')[:330])"
