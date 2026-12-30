#!/bin/zsh
cd -- "${0:A:h}" || exit 1
export PORT=3214
export LOCALAPPDATA="${LOCALAPPDATA:-$HOME/Library/Application Support}"
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"

# Finder bisa memakai PATH yang berbeda dari Terminal.
for runtime in "${commands[node]}" "$HOME/Library/FlyEnv/env/node/bin/node" /opt/homebrew/bin/node /usr/local/bin/node; do
  [[ -x "$runtime" ]] || continue
  "$runtime" -e 'const [major, minor] = process.versions.node.split(".").map(Number)
    process.exit(major > 24 || (major === 24 && minor >= 18) ? 0 : 1)' || continue

  url="http://127.0.0.1:$PORT/"
  echo "Panel Kota Teluk di $url"
  echo "Biarkan Terminal terbuka. Tekan Ctrl+C untuk berhenti."
  # Server mencetak alamat setelah panel siap atau sesi aktif ditemukan.
  "$runtime" server.mjs | while IFS= read -r line; do
    if [[ "$line" == "http://localtest.me:$PORT" ]]; then
      open "$url" || echo "Buka $url di browser."
    else
      print -r -- "$line"
    fi
  done
  exit ${pipestatus[1]}

done

echo "Kota Teluk memerlukan Node.js 24.18 atau lebih baru. Unduh di https://nodejs.org/"
exit 1
