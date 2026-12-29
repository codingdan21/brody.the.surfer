#!/bin/bash
# The sound tools (Daniel, 29 Dec 2026). Run once in a new workspace: bash tools/ears.sh ; afterwards: export PATH=/home/claude/ears/bin:$PATH
#   earshot   makes sounds from words, learned from public-domain recordings (MIT): earshot make "teeth chattering" -o sounds/ears/teeth.wav ; earshot sounds --search ice
#             earshot measure FILM.mp4 measures; describe / match / critique (its "ears") need two models from huggingface.co (1.1 GB)
#   real-sfx  the rules and scripts for putting real recordings on the exact frame (Clipwing, scripts MIT): /home/claude/clipwing/skills/skills/real-sfx/SKILL.md
#   openverse python3 tools/openverse.py "splash"  (needs api.openverse.org)
# Pinned: these two versions were read before they were used. A newer one is read first, then the number here is changed.
set -e
E=613c86743cc912c1dbbbf7a8c54ac472184b5b05; C=edbefcbc3474869e6cc1e8a7ca583b0efd0dab7e
get() { [ -d "$2/.git" ] || GIT_LFS_SKIP_SMUDGE=1 git clone -q "$1" "$2"; git -C "$2" checkout -q "$3"; }
get https://github.com/Leonxlnx/earshot /home/claude/leonxlnx/earshot $E
get https://github.com/Clipwing/skills /home/claude/clipwing/skills $C
[ -x /home/claude/ears/bin/earshot ] || { python3 -m venv --system-site-packages /home/claude/ears; /home/claude/ears/bin/pip install -q -e "/home/claude/leonxlnx/earshot[measure,images]"; }
/home/claude/ears/bin/earshot make "a small splash" -o /tmp/ears-test.wav
