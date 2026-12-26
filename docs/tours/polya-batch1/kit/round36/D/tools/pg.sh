#!/bin/bash
# pg.sh sid n — print «# صفحهٔ فعلی» fields of prompt n
R=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round36D
python3 -c "
import json,sys;u=json.load(open('$R/$1/ai/p$2.json'))['user'];i=u.find('# صفحهٔ فعلی');j=u.find('متنِ صفحه',i);print(u[i:j][:2500])"
