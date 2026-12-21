#!/bin/bash
# v.sh sid -> compact view of the pending turn
cd /tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round32C
awk '/^### AI p/{buf=""} {buf=buf"\n"$0} END{print buf}' $1/last.txt | grep -E "^(### AI|TURN|!!!|R6 ANSWER|MAP|   [-+]|    - \*\*پرسشِ این نوبت)" | grep -v -E "مفهومِ مشخصی|نقشهٔ مسیرم|^   [-+]$|سلیقه و درنگ|ضرب‌المثلِ همین|شیوهٔ همان یک پرسشِ|زمینه \(نه پرسشِ دوم\): (شکل|به تعریف|سکوت|ادعای محل)" | cut -c1-${W:-600}
