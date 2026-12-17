#!/bin/bash
# film.sh name... : films here and puts the finished film on the shelf in GitHub (saves GitHub minutes)
cd "$(dirname "$0")" || exit 1
for n in "$@"; do
  git pull -q --rebase; [ -f fertig/$n.mp4 ] && { echo "$n already filmed"; continue; }
  python3 make.py --finish $n || { echo "FAILED $n"; continue; }
  git add fertig/$n.* episodes/$n.js && git commit -qm "Filmed $n"
  for i in 1 2 3 4; do git push -q origin HEAD:main && break; git pull -q --rebase; done
done
