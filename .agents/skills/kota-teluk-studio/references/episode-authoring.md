# Panduan Menambah Profesi & Episode 3D Baru

Gunakan checklist ini setiap kali menambahkan profesi baru atau memperbaiki
ketidakcocokan antara komentar LIVE dan adegan 3D.

## 1. Checklist File yang Diperbarui

1. **`server.mjs`**
   - Tambahkan profesi baru ke `jobs` (balasan singkat komedi ≤ 68 karakter).
   - Tambahkan variasi ejaan/slang penonton ke `aliases` dan normalisasi di `handle('chat', ...)`.
2. **`conversation.mjs`**
   - Tambahkan kata tidak pantas baru ke `rude` jika ditemukan lolos di log LIVE.
   - Tambahkan peran komedi absurd ke `unusual` (memilih `accept`, `ghost`, `kick`, `zap`, `ufo`, atau `rocket`).
   - Tambahkan balasan obrolan umum baru ke `fallback()` (letakkan **setelah** branch `halo` agar tidak mengubah test `test-chat.mjs`).
3. **`atlas.mjs`**
   - Tambahkan kata kunci profesi/benda ke distrik `places` yang paling sesuai (`kantor` tetap kosong sebagai fallback).
4. **`popular.mjs`**
   - Tambahkan atau perbarui entri `[key, label, regex]` di `themes`.
   - **Perhatikan urutan**: tema spesifik (mis. `petani` untuk `sawit`, `voli` untuk `volley`, `londri`, `pos`, `artis`) harus berada **sebelum** tema yang lebih luas (`ceo`, `kebersihan`, `supir`, `penyanyi`).
   - Jangan tangkap komentar kontrak `test-director.mjs` (`satpam`, `dokter`, `pilot`, `damkar`, `pemain bola`, `jualan di pasar`, `penata rambut`) atau `test-popular.mjs` (`hewan`).
5. **`episodes.mjs`**
   - Buat builder 4 adegan menggunakan `film(title, place, models)`.
   - Daftarkan key di `opening` (otomatis masuk `episodeKeys` dan bisa dipilih manual di `stagePlan` + `story.html`).
   - Tambahkan branch gagal khusus di `setback(f, key)` berdasarkan salah satu model unik adegan (wajib mengubah `f.title` dan koreografi adegan terakhir!).
6. **`story.html`**
   - Tambahkan `<option value="<key>">...</option>` di `<select id="plot">` pada `<optgroup>` yang sesuai.
7. **`test-motion.mjs`**
   - Tambahkan kalimat komentar nyata untuk profesi baru ke loop uji agar versi diterima & ditolak sama-sama tervalidasi render 3D-nya.

---

## 2. Aturan Validasi `screenplay.mjs` (`compileFilm`)

Agar episode baru tidak ditolak saat kompilasi:
- **Judul (`title`)**: string 2–58 karakter, tanpa tautan/HTML/`@`.
- **Narasi (`caption`)**: string 2–98 karakter, satu kalimat ringkas enak dibacakan.
- **Jumlah adegan**: `2..8` adegan (standar episode lokal: **4 adegan**).
- **Model kustom (`models`)**:
  - Maksimal 8 model per film; nama 1–38 karakter huruf/angka/spasi/`_`/`-`.
  - **JANGAN** memakai nama preset bawaan: `becak`, `gerobak`, `mangkuk`, `meja`, `bangku`, `paket`, `bunga`, `payung`, `kamera`, `kertas`, `buku`, `sepeda`, `lampu`, `koin`, `piala`, `pot`.
  - Tiap model memiliki `2..24` blok (`block(color, box, shape)`), warna hex `#RRGGBB`, `shape` salah satu dari `box`, `cylinder`, `sphere`, `cone`, `ring`.
  - `box = [x, y, z, w, h, d, rz?, rx?, ry?]`: posisi dalam `[-3, 3]`, ukuran dalam `[0.01, 4]`, rotasi dalam `[-360, 360]`.
  - Wajib minimal **2 box unik** (atau minimal **6 box unik** jika nama model mengandung `mobil|motor|kendaraan|truk|bus|perahu|pesawat|kapal|kereta|helikopter`!).
- **Pemeran & Pegangan (`grip`)**:
  - `who`: `0` (tokoh utama), `1` (warga dewasa), `2` (anak, skala `0.67`), `3`/`4` (tambahan).
  - `grip(t, hand)`: `1`/`-1` = tangan kanan/kiri `who: 0`, `2`/`-2` = `who: 1`, `3`/`-3` = `who: 2`, dst. Pemeran `Math.abs(hand) - 1` **wajib ada** di array `people` adegan tersebut!
  - Letakkan properti besar (`meja`, `gerobak`, `bangku`, `sepeda`, `mobil`, `net`, `jemuran`) di belakang tokoh (`z <= -0.85` hingga `-1.35`) agar tidak menghalangi wajah.
- **Suara (`sound`)**: salah satu dari `sunyi`, `langkah`, `lari`, `angin`, `jatuh`, `peluit`, `serah`, `api`.
- **Emosi (`mood`)**: salah satu dari `santai`, `senang`, `sedih`, `kaget`, `marah`, `jahil`, `tertawa`.
