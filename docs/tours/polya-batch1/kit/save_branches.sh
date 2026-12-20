#!/bin/bash
# Save every local-only tour branch (fixer worktree branches + the coordinator merge branch) as git bundles inside the repo,
# so a stopped session resumes from GitHub with zero steps back (owner 2026-12-18 «zero-backtrack stop»).
# Each bundle holds only the commits the work branch does not already have (prerequisite = work-branch HEAD).
# Usage (from the repo root, on the work branch): bash docs/tours/polya-batch1/kit/save_branches.sh <round> <branch>...
# Restore:  git fetch docs/tours/polya-batch1/branches/round<N>/<branch>.bundle <branch>:<branch>
#           (then `git worktree add <dir> <branch>` to continue in it)
set -e
R=${1:?round}; shift
D=docs/tours/polya-batch1/branches/round$R; mkdir -p "$D"
: > "$D/HEADS.txt"
for b in "$@"; do
  h=$(git rev-parse --short "$b")
  if git merge-base --is-ancestor "$b" HEAD; then echo "$b $h already-in-work-branch" >> "$D/HEADS.txt"; rm -f "$D/$b.bundle"; continue; fi
  git bundle create "$D/$b.bundle" "$b" ^HEAD >/dev/null 2>&1
  git bundle verify "$D/$b.bundle" >/dev/null 2>&1 && echo "$b $h bundled" >> "$D/HEADS.txt" || { echo "$b $h BUNDLE-VERIFY-FAILED" >> "$D/HEADS.txt"; }
done
cat "$D/HEADS.txt"; du -sh "$D"
