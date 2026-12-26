#!/bin/bash
# end.sh SID : scenario end — the 🎯 page (reads the store under ML2_FC) as a frame, the 🎯 records + held list, the sealed shadow, the transcript
R=/tmp/claude-0/s/967059300564/scratchpad/ml2fc_run4; D=$R/$1
echo '{"eval":"APP.go(\"fcast\");1","shot":{"name":"F_fcast_end","full":true}}' | bash $R/tools/say.sh $1 - > /dev/null
echo '{"eval":"JSON.stringify({fc:APP.S.all(\"fcast\",r=>1),held:(APP.SH52&&APP.SH52.heldFC?APP.SH52.heldFC():[]),page:document.getElementById(\"main\").innerText.slice(0,4000)})"}' | bash $R/tools/say.sh $1 - > /dev/null
c=$(ls $D/ctl | grep -c '^c[0-9]*\.json$'); python3 -c "
import json;s=json.load(open('$D/out/s$c.json'));json.dump(json.loads(s['eval']),open('$D/fc_end.json','w'),ensure_ascii=False,indent=1)"
echo '{"dumpsh":"end"}' | bash $R/tools/say.sh $1 - > /dev/null
bash $R/tools/tr.sh $1
