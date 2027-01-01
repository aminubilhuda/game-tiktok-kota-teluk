# Arsitektur, Standar Visual 3D, & Kontrak Test Kota Teluk

## 1. Peta Modul Utama

| Area | File | Peran |
| :--- | :--- | :--- |
| Server LIVE & Antrean | `server.mjs` | HTTP + SSE (`/events`), WebSocket TikFinity (`21213`), antrean (maks 150), `jobs` & `aliases`, gift/follow/spam cooldown. |
| AI Wali Kota & Filter | `mayor.mjs`, `conversation.mjs`, `gemini-store.mjs` | Multi-project Gemini key rotation, filter `rude`/`contact`, `unusual`, `infer`, `fallback`, penyimpanan key (DPAPI Windows / Keychain macOS). |
| Suara & Audio | `andika.mjs`, `tts.mjs`, `speech.js`, `story-sound.mjs` | Offline TTS (Windows Andika / macOS `say` Damayanti), cloud TTS + `.tts-cache`, playback browser, foley & procedural score (`mixScore`). |
| Grafis 3D & Bundle | `build.mjs`, `scene.js`, `districts.js`, `becak.js`, `motion.js`, `overlay.js`, `flat.js` -> `draw.js` | `node build.mjs` menggabungkan seluruh modul 3D + 2D fallback ke `draw.js`. |
| Studio Cerita | `story.mjs`, `story.html`, `story.js`, `story-action.js`, `director.mjs`, `episodes.mjs`, `screenplay.mjs`, `popular.mjs`, `atlas.mjs`, `highlights.mjs`, `render-batch.mjs` | Arsip JSONL LIVE, peringkat tema, koreografi 3D & AI Director, HUD video, ekspor MP4 24fps, batch CLI renderer. |
| Dashboard & Kontrol | `panel.html`, `world.html`, `hp.html`, `remote.mjs` | Dashboard zero-scroll berbasis modal (`/`), Jelajah kota (`/world`), remote HP HTTPS LAN (`/hp`). |

---

## 2. Standar Skala 3D & Pencahayaan

### Proporsi Dunia (`1 unit ≈ 1 meter` di `districts.js`)
- **Pemain Jelajah Kota (`visitor`)**: skala `0.72` (~`1.69 m`).
- **Wali Kota saat Jelajah (`walk`)**: skala `0.74` (~`1.74 m`).
- **Wali Kota & Antrean LIVE (`/game`)**: `0.84` di depan meja (meja & stempel skala `0.86`), mengecil mulus ke `0.70` di belakang antrean.
- **NPC Pejalan Kaki (`walkers`)**: ~`1.74 m` (setara 1:1 dengan pemain & warga).
- **Mobil Tepi Dermaga (`traffic`)**: `1.38 × 1.62 × 3.05 m` (`street` batch capacity `320`).
- **Mobil Boulevard Kota (`districts.js`)**: skala `(1.36, 1.32, 1.38)` → `1.88 × 2.14 × 4.21 m`.
- **Truk Parkir (`truck` di `districts.js`)**: ~`5.2 × 2.7 × 2.3 m` (pintu garasi `3.8 m`).
- **Studio Cerita (`motion.js` / `becak.js` / `story-action.js`)**: dewasa `scale = 1` (`2.35 m`), anak `who = 2` (`scale = 0.67`), jarak horizontal minimum `0.76 * (prev.scale + next.scale)`.

### Lighting & Atmosfer (`scene.js` + `overlay.js`)
- `renderer.toneMapping = T.ACESFilmicToneMapping`, `toneMappingExposure = 1.08`, `outputColorSpace = T.SRGBColorSpace`.
- Material default: `MeshLambertMaterial({ side: T.FrontSide })` (back-face culling ketat + ringan di GPU), dengan `quadTop`/`quad2d` (`PlaneGeometry` 2 segitiga) untuk permukaan datar, jendela 1-sisi, gunung/awan, rumah latar teluk, serta kartu siluet 2D LOD distrik jauh, dan `box5` (5 sisi tanpa sisi bawah) untuk bangunan menapak tanah.
- View-Frustum Culling ketat (`syncFrustum` / `inFrame`): `town` dipecah 5 zona spasial (`pier`, `left`, `right`, `harbor`, `backdrop`), pulau dipecah 4 kuadran + 16 distrik berbatas `Box3` (Arvo exact AABB), serta culling objek dinamis, papan nama, dan warga di luar frame. Mode default **Balok 2D Ringan** (`flat2DMode = true`, toggle `B` di `/world` atau tombol `🧱 2D` di Dashboard).
- Shadow map matahari: `2048 × 2048` + `HemisphereLight` + `rim` `DirectionalLight` dari belakang-kanan `(11, 8, -10)`.
- Preset `setSkyMood(name, rain)`:
  - `day`: langit biru gradien tropis (`#3da4e8 → #87dbfb → #e2f6ff`) + varian hujan (`day_rain`).
  - `sunset`: senja keemasan untuk `pantai`, `marina`, `kafe` + varian hujan (`sunset_rain`).
  - `twilight`: malam kebiruan + rim kuning hangat + sinar mercusuar berputar + varian hujan (`twilight_rain`).
- Kehidupan pelabuhan & pulau: awan bergerak, 3 burung camar, pelampung dermaga, sinar mercusuar (`street` capacity `680`), balon udara, radar bandara, sirene polisi/damkar, skuter listrik 3D (`F` di `/world`), dan kostum profesi otomatis langsung di antrean `/game` (`crowd` capacity `3072`).
- Progresi & Fitur LIVE Interaktif (Zero-Clutter): Level Kota (`Lv.1 Desa Teluk` → `Lv.6 Ibu Kota Teluk`) dengan **landmark 3D tumbuh tiap level** (Lv.2 lampion, Lv.3 kapal pesiar, Lv.4 balon udara, Lv.5+ tugu mahkota emas), **8 efek penolakan 3D** (`ghost`, `kick`, `zap`, `ufo`, `rocket`, `tornado`, `balloon`, `trapdoor`) + reaksi sorak/kaget 3D antrean, **Live Polling (`1`/`2`)** dengan auto-apply pemenang, **Lowongan Prioritas** (`+2` warga & 100% terima), **Pesta Warga**, **Festival Sultan**, **Auto-MC anti-hening + konteks sesi AI**, **SFX LIVE procedural + Soundboard + BGM Auto-Ducking**, serta **Mode HUD Ultra-Bersih & Ticker Auto-Hide**.

---

## 3. Standar HUD Video Studio Cerita (`story.js`, `1080 × 1920`)
- **Progress Bar**: `y = 0..8` (gradien `#49e3c4 → #ffd166`).
- **Top Location Pill**: `y = 76` (selalu di atas papan 3D bangunan; menyertakan judul episode selama 3,5 detik pembuka).
- **Hook Kartu Komentar Penonton**: `y = 130` pada `t < 3.5s` dan saat shot `guest`.
- **Subtitle Karaoke Safe-Zone**: lebar kotak `804px`, tengah di `y = 1470` (aman dari tombol kanan & bar caption bawah TikTok). Kalimat ≤ 3 baris tampil dalam satu kartu utuh dengan sorotan kata aktif warna emas (`#ffd866`).
- **Stempel Keputusan (`action`)**: `y = 320` dengan animasi pegas + 44 partikel konfeti untuk `diterima`.
- **Outro CTA (`end`)**: `KOTA TELUK 3D` (`y = 210`) + `Komen profesi kamu di bawah!` (`y = 294`).
- **Kalibrasi Kamera Kantor**: `guest` (`eyeY = 2.04`, `targetY = 1.28`), `mayor` (`eyeY = 1.96`, `targetY = 1.25`), `action` (`targetY = 1.22`).

---

## 4. Kontrak Test yang Wajib Dijaga
1. `test-startup.mjs` & `server.mjs`: `panel.html` wajib memuat `<title>Kota Teluk • Panel host</title>`.
2. `speech.js`: `panel.html` wajib menjaga ID `#monitorAudio` dan `#monitorHint`.
3. `test-layout.mjs`: `scene.js` wajib menjaga urutan `function fitCamera` sebelum `world.background=`.
4. `test3d.mjs` & `test-world.mjs`: `scene.js` dijalankan di Node tanpa DOM penuh — wajib guard `typeof document !== 'undefined'` dan `typeof g?.createLinearGradient === 'function'`.
5. `test-director.mjs`: komentar ini wajib tetap ke `scripts` klasik saat `choice === 'auto'`:
   - `'pak aku mau jadi satpan'` → `guard`
   - `'mau patroli lalu lintas'` → `police`
   - `'aku mau jadi damkar'` → `fire`
   - `'mau jadi dokter'` → `medic`
   - `'aku mau jadi pilot'` → `pilot`
   - `'jualan di pasar'` → `trade`
   - `'pemain bola'` → `sport`
   - `'jadi penata rambut'` → `lost`
6. `test-popular.mjs`: `themeOf({job:'warga unik', comment:'Aku mau jadi hewan'})` dan `themeOf({comment:'ada berapa warganya sekarang?'})` wajib `undefined`.
7. `test-story.mjs`: urutan shot `demo-guard` wajib `['snatch','pursuit','intercept','arrest','return','arrive','guest','mayor','action','duty']`.
8. `test-motion.mjs`: semua fungsi di `motion.js` dan `episodes.mjs` wajib 100% deterministik dan setiap `free` episode wajib punya judul serta adegan akhir berbeda antara versi diterima dan ditolak.
