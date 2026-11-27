#!/usr/bin/env bash
# Build the extension file for Firefox and LibreWolf: librehost-yt-links-<version>.xpi
set -euo pipefail
cd "$(dirname "$0")"
V=$(node -p "require('./extension/manifest.json').version")
node --check extension/background.js && node --check extension/options.js
node --test tests/*.test.js >/dev/null || { echo "Tests failed; nothing built." >&2; exit 1; }
OUT=librehost-yt-links-$V.xpi
rm -f "$OUT"
(cd extension && zip -q -X -r - manifest.json background.js redirect.js options.html options.js icon.svg) > "$OUT"
echo "Built $OUT"
