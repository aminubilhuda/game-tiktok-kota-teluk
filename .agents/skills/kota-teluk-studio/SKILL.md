---
name: kota-teluk-studio
description: >-
  Specialized runbook for developing, upgrading, testing, and batch-rendering
  the Kota Teluk 3D TikTok LIVE game and Studio Cerita video pipeline. Use this
  skill whenever working on Kota Teluk 3D scenes, lighting, character/city
  proportions, LIVE comment parsing/professions, 3D story episodes, Studio
  Cerita HUD/subtitles/audio, the host dashboard, macOS TTS/Keychain/FFmpeg
  compatibility, or batch MP4 rendering into video-siap-posting/.
---

# Kota Teluk 3D — Studio & Development Runbook

Gunakan panduan ini untuk menjaga konsistensi arsitektur, kualitas visual 3D,
kesesuaian adegan dengan komentar asli LIVE, serta keandalan seluruh test dan
pipeline render MP4 di project **Kota Teluk 3D**.

## Peta Referensi & Helper
- Arsitektur, standar skala 3D, HUD video, dan kontrak test: [references/architecture.md](./references/architecture.md)
- Panduan menambah profesi, episode 3D, dan aturan validasi `screenplay.mjs`: [references/episode-authoring.md](./references/episode-authoring.md)
- Audit arsip komentar LIVE & cakupan adegan: [scripts/audit-live.mjs](./scripts/audit-live.mjs)
- Build + jalankan seluruh suite test: [scripts/verify-all.sh](./scripts/verify-all.sh)

---

## Workflow 1: Audit Komentar LIVE & Tambah Adegan Profesi 3D

1. Jalankan audit terhadap arsip komentar LIVE terbaru (`~/Library/Application Support/KotaTeluk/Cerita/*.jsonl`):
   ```bash
   node .agents/skills/kota-teluk-studio/scripts/audit-live.mjs
   ```
2. Periksa daftar komentar yang masih masuk fallback `lost` atau adegan yang tidak sinkron antara teks komentar dan properti/narasi 3D.
3. Ikuti panduan di [references/episode-authoring.md](./references/episode-authoring.md) untuk memperbarui:
   - `server.mjs` (`jobs`, `aliases`, normalisasi komentar)
   - `conversation.mjs` (`rude`, `unusual`, `infer`, `fallback`)
   - `atlas.mjs` (kata kunci lokasi distrik)
   - `popular.mjs` (tema & prioritas regex agar tidak bentrok dengan test)
   - `episodes.mjs` (episode 4 adegan + model 3D kustom + `setback()` saat ditolak)
   - `director.mjs` & `story.html` (opsi manual di dropdown `#plot`)
   - `test-motion.mjs` (tambahkan contoh komentar profesi baru untuk versi diterima & ditolak)
4. Jalankan verifikasi penuh dengan Workflow 4.

---

## Workflow 2: Edit Visual 3D, Proporsi, Lighting, atau UI Video/Dashboard

1. **Perubahan 3D** (`scene.js`, `districts.js`, `becak.js`, `motion.js`, `overlay.js`, `flat.js`):
   - **WAJIB** jalankan `node build.mjs` setelah setiap edit agar `draw.js` terbarui.
   - Selalu jaga guard DOM (`typeof document !== 'undefined'`, `typeof g?.createLinearGradient === 'function'`) dan pastikan animasi `motion.js` 100% deterministik (tanpa mutable timer state).
   - Cek standar skala & kontrak test di [references/architecture.md](./references/architecture.md).
2. **Perubahan Audio Video** (`story-sound.mjs`, `story.mjs`):
   - Jika mengubah struktur audio / `mixScore()`, naikkan nomor versi cache di fungsi `preview()` pada `story.mjs` agar cache lama di `Cerita/Pratinjau` otomatis diregenerasi.
3. **Perubahan Dashboard** (`panel.html`):
   - Pertahankan `<title>Kota Teluk • Panel host</title>` (dicek `server.mjs` saat port bentrok) serta elemen `#monitorAudio` dan `#monitorHint` (dipakai `speech.js`).
   - Pastikan halaman utama tetap *zero-scroll* pada desktop (`1366×768` / `1280×720`) dan pengaturan berada di dalam modal.

---

## Workflow 3: Batch Render Video Siap Posting (`video-siap-posting/`)

1. Uji render 1–2 video dulu sebelum batch penuh:
   ```bash
   node render-batch.mjs --limit 2
   ```
2. Verifikasi stream MP4 dan cek visual frame (pembukaan/hook, tengah/subtitle, stempel keputusan, penutup):
   ```bash
   ffprobe -v error -show_entries stream=codec_name,codec_type,width,height,r_frame_rate -show_entries format=duration -of default=noprint_wrappers=1 video-siap-posting/<file>.mp4
   ffmpeg -y -v error -ss 1.5 -i video-siap-posting/<file>.mp4 -frames:v 1 /tmp/check-hook.jpg
   ```
3. Jika visual & audio sudah sesuai, render semua adegan unik yang cocok (otomatis melewati file yang sudah ada, atau hapus dulu `video-siap-posting/*.mp4` untuk render bersih):
   ```bash
   node render-batch.mjs
   ```
   Opsi tambahan: `--all` (render semua baris cocok termasuk adegan sama), `--out <dir>`, `--session <file.jsonl>`, `--software` (fallback SwiftShader jika GPU Metal bermasalah).
4. Pastikan `video-siap-posting/CAPTIONS.txt` terbuat dan semua MP4 terverifikasi `1080×1920` H.264 + AAC. Folder `video-siap-posting/` sudah ada di `.gitignore`.

---

## Workflow 4: Verifikasi Penuh Sebelum Commit / Push

Selalu jalankan script verifikasi lengkap sebelum menyimpulkan pekerjaan selesai atau melakukan commit:
```bash
bash .agents/skills/kota-teluk-studio/scripts/verify-all.sh
```
Jangan pernah mem-commit `.DS_Store`, `.env`, `.tts-cache/`, atau `video-siap-posting/`.

---

## Workflow 5: Catatan Operasional macOS
- **Suara Offline**: `andika.mjs` otomatis memakai `/usr/bin/say` suara `Damayanti` (`id_ID`) + pemangkasan chunk `FLLR` menjadi WAV 44-byte.
- **Kunci Gemini**: `gemini-store.mjs` otomatis memakai enkripsi AES-256-GCM dengan master key di **macOS Keychain** (`/usr/bin/security -i` via stdin).
- **FFmpeg**: `story.mjs` & `Mulai.command` mendeteksi `/opt/homebrew/bin/ffmpeg` dan `/usr/local/bin/ffmpeg` secara otomatis meski diluncurkan dari Finder.
