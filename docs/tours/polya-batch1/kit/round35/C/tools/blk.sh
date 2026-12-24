#!/bin/bash
# blk.sh sid -> last AI block of last.txt (diff + r24 answer), compact
cd /tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round35C
awk '/^### AI p/{buf=""} {buf=buf"\n"$0} END{print buf}' $1/last.txt | grep -v -E "^    - زمینه \(نه پرسشِ دوم\)( — شیوه|: (سکوت|ادعای محل|شکل|به تعریف|ضمیرِ))" | cut -c1-${W:-700}
