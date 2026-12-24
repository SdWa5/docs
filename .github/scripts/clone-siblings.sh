#!/usr/bin/env bash
# Clone the public sibling repositories into this one, where its links and the docs site expect them.
# Usage: bash clone-siblings.sh [DIR…], all six without an argument. A folder that exists stays as it is.
set -euo pipefail

# Anonymous, so neither a runner's credentials nor a local Git configuration take part.
export GIT_CONFIG_NOSYSTEM=1
export GIT_CONFIG_GLOBAL=/dev/null
export GIT_TERMINAL_PROMPT=0

if [[ $# -eq 0 ]]; then
    set -- sdwa5-vps sdwa5-3d sdwa5-dsp sdwa5-xdj-rr sdwa5-banksync sdwa5-pmtools
fi

cd "$(dirname "${BASH_SOURCE[0]}")/../.."

for dir in "$@"; do
    if [[ -e "$dir" ]]; then
        continue
    fi

    repository="${dir#sdwa5-}"
    if [[ "$repository" == pmtools ]]; then
        repository=dolibarr-pmtools
    fi

    git -c credential.helper= -c http.extraheader= clone --quiet --depth 1 --no-tags \
        "https://github.com/SdWa5/$repository.git" "$dir"
done
