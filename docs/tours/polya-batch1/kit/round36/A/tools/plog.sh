#!/bin/bash
# plog.sh SID OK(true|false) PCT 'what' 'reply' : practice_log with her full current message as quote
R=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round36A; S=$1
N=$(ls $R/$S/ai | grep -c '^p')
PRC=$(python3 -c "
import json,re;u=json.load(open('$R/$S/ai/p$N.json'))['user'];print(sorted(set(re.findall(r'prc_[a-z0-9]+',u)))[0])")
Q=$(python3 -c "
import json;u=json.load(open('$R/$S/ai/p$N.json'))['user'];i=u.find('# نوبتِ تازه');t=u[i+13:].strip().split('\n')[0];print(json.dumps(t,ensure_ascii=False))")
ACT="[{\"do\":\"practice_log\",\"prc\":\"$PRC\",\"what\":$(python3 -c "import json,sys;print(json.dumps(sys.argv[1],ensure_ascii=False))" "$4"),\"ok\":$2$( [ -n "$3" ] && echo ",\"pct\":$3"),\"quote\":$Q}]"
timeout 1100 bash $R/tools/R $S "$5" '{"said":[],"ph":"b","nat":"objective"}' "$ACT" '{}' ''
