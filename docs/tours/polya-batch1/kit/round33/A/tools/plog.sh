#!/bin/bash
# plog SID 'reply' pct ok 'what'  : practice_log for the only open prc, quote = her whole TURN
R=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round33A; S=$1
N=$(ls $R/$S/ai | grep -c '^p')
PRC=$(python3 -c "
import json,re;u=json.load(open('$R/$S/ai/p$N.json'))['user'];m=re.findall(r'(prc_[a-z0-9]+): تکنیکِ',u);print(m[0] if m else '')")
Q=$(python3 -c "
import json;u=json.load(open('$R/$S/ai/p$N.json'))['user'];i=u.find('# نوبتِ تازه');print(json.dumps(u[i+13:].strip(),ensure_ascii=False))")
P=$3; OK=$4
ACT="[{\"do\":\"practice_log\",\"prc\":\"$PRC\",\"what\":\"$5\",${P:+\"pct\":$P,}\"ok\":$OK,\"quote\":$Q}]"
bash $R/tools/a $S $N "$2" '{"ph":"b","said":[],"ans":[]}' "$ACT" 2>/dev/null | grep -E "TURN|^·|sys|KIT" | cut -c1-600
