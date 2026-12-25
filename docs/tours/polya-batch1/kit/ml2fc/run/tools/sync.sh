#!/bin/bash
# sync.sh "msg" : copy tools, labels, per-scenario records and frames into the worktree; rebuild run.md from res/*.md; commit + push ml2fc-run
R=/tmp/claude-0/s/967059300564/scratchpad/ml2fc_run; W=/tmp/claude-0/s/967059300564/scratchpad/wt_ml2fc_run; K=$W/docs/tours/polya-batch1/kit/ml2fc/run; P=$W/docs/tours/polya-batch1/reports/ml2fc
mkdir -p $K/tools $K/labels $P; cp $R/tools/*.{sh,py,js} $K/tools/ 2>/dev/null; cp $R/labels/*.json $K/labels/
for d in $R/*/; do s=$(basename $d); [ -f $d/transcript.json ] || continue; case $s in *_try*|tools|labels|res) continue;; esac
  mkdir -p $K/$s; cp $d/transcript.json $K/$s/; [ -f $d/sealed_end.json ] && cp $d/sealed_end.json $K/$s/; rm -rf $K/$s/ml2rec; cp -r $d/ml2rec $K/$s/; cp $d/out/F_*.png $K/$s/ 2>/dev/null; cp $d/gem_usage.jsonl $K/$s/ 2>/dev/null
  mkdir -p $K/$s/ai_replies; cp $d/ai/r*.txt $K/$s/ai_replies/ 2>/dev/null; done
cat $R/res/_head.md $R/res/_summary.md $(ls $R/res/[a-z]*.md 2>/dev/null) > $P/run.md 2>/dev/null
cp $R/res/run_card.md $P/run_card.md
# no secrets: refuse to commit anything that looks like a key or an e-mail address
if grep -rIlE 'AIza[0-9A-Za-z_-]{20,}|[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[a-z]{2,}' $K $P | grep -v noreply; then echo "SECRET/EMAIL FOUND — not committing"; exit 1; fi
cd $W && git add docs/tours/polya-batch1/kit/ml2fc/run docs/tours/polya-batch1/reports/ml2fc/run.md docs/tours/polya-batch1/reports/ml2fc/run_card.md && git commit -q -m "$1" && git push -q origin ml2fc-run 2>&1 | tail -2; git log --oneline -1
