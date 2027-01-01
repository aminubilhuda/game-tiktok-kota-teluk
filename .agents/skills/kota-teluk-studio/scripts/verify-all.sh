#!/usr/bin/env bash
set -euo pipefail

echo "==> 1/2 Build draw.js"
node build.mjs

echo "==> 2/2 Jalankan seluruh suite test Kota Teluk"
for t in \
  test.mjs \
  test-chat.mjs \
  test-spam.mjs \
  test-names.mjs \
  test-events.mjs \
  test-startup.mjs \
  test-andika.mjs \
  test-tts.mjs \
  test-gemini.mjs \
  test-storage.mjs \
  test-popular.mjs \
  test-director.mjs \
  test-motion.mjs \
  test-world.mjs \
  test3d.mjs \
  test-layout.mjs \
  test-story.mjs \
  test-residents.mjs \
  test-gifts.mjs \
  test-follow.mjs \
  test-hp.mjs \
  test-audio.mjs \
  test-upgrades.mjs \
  test-live-features.mjs
do
  echo "  -> $t"
  node "$t"
done

echo "==> Semua verifikasi Kota Teluk LOLOS!"
