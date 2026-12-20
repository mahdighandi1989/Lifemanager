#!/bin/bash
# usage: dumpall.sh HTML OUTDIR  — one browser per run; skips runs already dumped; retries an INVALID run twice
H=$1; O=$2; MY=/home/user/Lifemanager/.claude/worktrees/agent-acea12b889bc6b1ac/apps/learning-architecture
mkdir -p $O; cd $MY
for r in $(node -e "console.log(JSON.parse(require('fs').readFileSync('tests/fixtures/r31_tour/INDEX.json','utf8')).list.map(x=>x.name).reverse().join(' '))"); do
  for try in 1 2 3; do
    if [ -s $O/$r.dump.json ] && ! grep -q '"invalid"' $O/$r.dump.json 2>/dev/null; then break; fi
    LLA_BROWSER_JOBS=1 LLA_FILE=$H node tests/tour1_r31_fullreplay.js dump --out $O --jobs 1 --only $r 2>&1 | grep -v 'lla guard' | tail -1
    grep -q "^" $O/$r.dump.json 2>/dev/null && python3 -c "import json,sys;d=json.load(open('$O/$r.dump.json'));sys.exit(0 if d.get('turns') else 1)" && break
  done
done
echo ALLDONE
