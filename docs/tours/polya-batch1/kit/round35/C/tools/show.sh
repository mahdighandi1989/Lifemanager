#!/bin/bash
# show.sh sid -> last pending AI digest from last.txt + scan of that prompt
cd /tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round35C
awk '/^### AI p/{buf=""} {buf=buf"\n"$0} END{print buf}' $1/last.txt | cut -c1-${W:-450} | grep -v "AUTO"
