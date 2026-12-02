#!/bin/bash

set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd -P)"

cd "$ROOT"

RELEASE_DIR="$ROOT/release"

STAMP="$(date '+%Y%m%d-%H%M%S')"

ARCHIVE="$RELEASE_DIR/For my baby-$STAMP.zip"

if ! command -v ditto >/dev/null 2>&1; then
  printf 'This packaging script requires macOS ditto.\n'
  exit 1
fi

printf '\n'
printf 'Building the birthday application...\n'
printf '\n'

npm run build

if [ ! -f "$ROOT/dist/index.html" ]; then
  printf 'The production build is missing.\n'
  exit 1
fi

mkdir -p "$RELEASE_DIR"

TEMP_DIR="$(mktemp -d "$RELEASE_DIR/.birthday.XXXXXX")"

cleanup() {
  rm -rf "$TEMP_DIR"
}

trap cleanup EXIT

BUNDLE="$TEMP_DIR/For my baby"

mkdir -p "$BUNDLE/application"

printf '\n'
printf 'Preparing the delivery folder...\n'
printf '\n'

ditto \
  "$ROOT/dist" \
  "$BUNDLE/application/dist"

cp \
  "$ROOT/scripts/serve-birthday.mjs" \
  "$BUNDLE/application/serve-birthday.mjs"

cp \
  "$ROOT/scripts/Open Me.command" \
  "$BUNDLE/Open Me.command"

chmod 755 "$BUNDLE/Open Me.command"

cat > "$BUNDLE/Read Me.txt" <<'EOF'
For my baby
2 December 2026

Happy Birthday, baby.

HOW TO OPEN YOUR SURPRISE

1. Extract the entire birthday folder.
2. Double-click Open Me.command.
3. Your browser will open automatically.

Keep the little Terminal window open while you
go through your birthday surprise.

You can adjust the music and sounds using the
audio controls in the top-right corner.

Please don't refresh the browser while you're
going through the surprise. It will start again
from the beginning.

At the end, you'll be able to keep all your gifts
and download your answers to send to me.

Everything runs locally on your MacBook.

If the launcher says Node.js is missing, install
the current LTS version from https://nodejs.org/
and then open the launcher again.

If macOS displays a security prompt, review it
before continuing. Only open the launcher if
you trust the person who sent it to you.

If your browser doesn't open automatically,
visit http://127.0.0.1:4173.

I love you.
EOF

if [ -e "$ARCHIVE" ]; then
  printf 'A release with this timestamp already exists.\n'
  exit 1
fi

printf '\n'
printf 'Creating the birthday ZIP archive...\n'
printf '\n'

ditto \
  -c \
  -k \
  --keepParent \
  "$BUNDLE" \
  "$TEMP_DIR/birthday.zip"

mv \
  "$TEMP_DIR/birthday.zip" \
  "$ARCHIVE"

printf '\n'
printf 'Birthday package created successfully.\n'
printf '\n'
printf '%s\n' "$ARCHIVE"
printf '\n'

open "$RELEASE_DIR"
