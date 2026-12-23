#!/bin/bash
R=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round34A; N=$(ls $R/$1/ai | grep -c '^p')
python3 -c "
import json,re;u=json.load(open('$R/$1/ai/p$N.json'))['user'];i=u.find('# امروز');print(u[i+8:i+40].replace(chr(10),' '));print(re.findall(r'(pl\d+): «([^»]{0,45})',u)[:8])"
