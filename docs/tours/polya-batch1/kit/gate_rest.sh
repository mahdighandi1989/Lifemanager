#!/bin/bash
# full merge gate in the gate worktree: pytest (incl. the 4-job browser pool), frontend build, host e2e. Usage: gate_rest.sh <commit>
S=/tmp/claude-0/s/967059300564/scratchpad; export PATH=$S/venv/bin:$PATH
cd $S/gatewt && git checkout -q -- . && git checkout -q --detach "$1" || { echo CHECKOUT_FAIL; exit 1; }
fail=0
python -m pytest tests/ -q > $S/gate_pytest_full.log 2>&1; pc=$?; tail -1 $S/gate_pytest_full.log; grep '^FAILED' $S/gate_pytest_full.log | head; [ $pc -eq 0 ] || fail=1
(cd frontend && npm run build 2>&1 | tail -1) || fail=1
python apps/learning-architecture/tests/host/run_host_e2e.py 2>&1 | tail -1
echo GATE_REST_DONE fail=$fail
