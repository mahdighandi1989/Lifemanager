#!/bin/bash
# sync.sh "msg" : copy tools, per-scenario records and frames into the worktree; rebuild run6.md from res/*.md; commit + push ml2fc-run6
R=/tmp/claude-0/s/967059300564/scratchpad/ml2fc_run6; W=/tmp/claude-0/s/967059300564/scratchpad/wt_ml2fc_run6; K=$W/docs/tours/polya-batch1/kit/ml2fc/run6; P=$W/docs/tours/polya-batch1/reports/ml2fc
mkdir -p $K/tools $P; cp $R/tools/*.{sh,py,js} $K/tools/ 2>/dev/null
for d in $R/*/; do s=$(basename $d); [ -f $d/transcript.json ] || continue; case $s in *_try*|tools|labels|res|node_modules) continue;; esac
  mkdir -p $K/$s; cp $d/transcript.json $K/$s/; [ -f $d/sealed_end.json ] && cp $d/sealed_end.json $K/$s/; rm -rf $K/$s/ml2rec; cp -r $d/ml2rec $K/$s/; cp $d/out/F_*.png $K/$s/ 2>/dev/null; cp $d/gem_usage.jsonl $K/$s/ 2>/dev/null
  [ -f $d/fc_end.json ] && cp $d/fc_end.json $K/$s/; [ -f $d/qlog.json ] && cp $d/qlog.json $K/$s/
  mkdir -p $K/$s/ai_replies; cp $d/ai/r*.txt $K/$s/ai_replies/ 2>/dev/null; [ -f $d/new_replies.md ] && cp $d/new_replies.md $K/$s/; done
mkdir -p $K/blind $K/_tries; cp /tmp/claude-0/s/967059300564/scratchpad/ml2fc6/blind/*.json $K/blind/ 2>/dev/null
for d in $R/*_try*/; do [ -f $d/gem_usage.jsonl ] && cp $d/gem_usage.jsonl $K/_tries/$(basename $d).jsonl; [ -f $d/new_replies.md ] && cp $d/new_replies.md $K/_tries/$(basename $d)_new_replies.md; done
[ -f $R/res/_head.md ] && cat $R/res/_head.md $R/res/_summary.md $(ls $R/res/[a-z]*.md 2>/dev/null) > $P/run6.md 2>/dev/null
cp $R/res/run6_card.md $P/run6_card.md; cp $R/res/run6_card.md $K/RESUME.md
# no secrets: refuse to commit anything that looks like a key or an e-mail address
if grep -rIlE 'AIza[0-9A-Za-z_-]{20,}|[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[a-z]{2,}' $K $P/run6*.md | grep -v noreply; then echo "SECRET/EMAIL FOUND — not committing"; exit 1; fi
cd $W && git add docs/tours/polya-batch1/kit/ml2fc/run6 docs/tours/polya-batch1/reports/ml2fc/run6_card.md && { [ -f $P/run6.md ] && git add $P/run6.md; true; } && git commit -q -m "$1" && git push -q origin ml2fc-run6 2>&1 | tail -2; git log --oneline -1
