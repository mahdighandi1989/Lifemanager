#!/bin/bash
# tr.sh SID : save the page session's full transcript (her / coach / page lines) with the page day of each message
R=/tmp/claude-0/s/967059300564/scratchpad/ml2fc_run5; D=$R/$1
echo '{"eval":"JSON.stringify((APP.ASSIST.cur()||{msgs:[]}).msgs.map(m=>({role:m.role,text:m.text,at:m.at||m.t||\"\"})))"}' | bash $R/tools/say.sh $1 - > /dev/null
c=$(ls $D/ctl | grep -c '^c[0-9]*\.json$'); python3 -c "
import json;s=json.load(open('$D/out/s$c.json'));m=json.loads(s['eval']);json.dump(m,open('$D/transcript.json','w'),ensure_ascii=False,indent=0);print(len(m),'msgs')"
