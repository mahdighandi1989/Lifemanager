#!/bin/bash
# fin.sh sid : after exit — post dossier (if not yet), utf-8 check of findings.md, DONE, delete own profile
R=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round35B; s=$1; D=$R/$s
p=$(cat $D/pid.txt 2>/dev/null); [ -n "$p" ] && kill -0 $p 2>/dev/null && { sleep 3; kill -0 $p 2>/dev/null && kill $p; }
python3 -c "open('$D/findings.md',encoding='utf-8').read(); print('utf8 ok')" || exit 1
grep -q '^RESULT:' $D/findings.md || { echo NO RESULT; exit 1; }
touch $D/DONE; rm -rf $D/profile; sed -i "s/^Done:.*/&, $s/" $R/STATE.md; echo DONE $s
