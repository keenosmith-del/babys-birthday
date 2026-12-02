#!/bin/bash

set -e

ROOT="$(cd "$(dirname "$0")" && pwd -P)"

export PATH="/opt/homebrew/bin:/usr/local/bin:$HOME/.local/bin:$PATH"

clear

printf '\n'
printf 'For my baby.\n'
printf '\n'
printf 'Getting your birthday surprise ready...\n'
printf '\n'

NODE="$(command -v node || true)"

if [ -z "$NODE" ]; then
  printf 'One little thing first.\n'
  printf '\n'
  printf 'Node.js is required to open your birthday surprise.\n'
  printf 'Please install the current LTS version from:\n'
  printf '\n'
  printf 'https://nodejs.org/\n'
  printf '\n'
  printf 'Then double-click Open Me.command again.\n'
  printf '\n'

  read -r -p "Press Return to close this window." _

  exit 1
fi

if ! "$NODE" -e 'process.exit(Number(process.versions.node.split(".")[0]) >= 18 ? 0 : 1)'; then
  printf '\n'
  printf 'Your installed Node.js version is too old.\n'
  printf 'Please install a current LTS version from nodejs.org.\n'
  printf '\n'

  read -r -p "Press Return to close this window." _

  exit 1
fi

SERVER="$ROOT/application/serve-birthday.mjs"

if [ ! -f "$SERVER" ]; then
  printf '\n'
  printf 'Some of the birthday application files are missing.\n'
  printf 'Please extract the complete birthday folder again.\n'
  printf '\n'

  read -r -p "Press Return to close this window." _

  exit 1
fi

exec "$NODE" "$SERVER"
