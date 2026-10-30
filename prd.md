PRD – Retro Music Player (Gaya Winamp)
Versi: 1.0 (Draft) · Tanggal: 19 Oktober 2026 · Status: Untuk review
1. Ringkasan Produk
Retro Music Player adalah aplikasi pemutar musik lokal dengan antarmuka bergaya Winamp klasik: jendela-jendela kecil yang modular (Player, Playlist, Equalizer) dengan skin gelap, tampilan LED hijau, dan visualisasi spektrum. Aplikasi fokus pada pemutaran file audio lokal yang cepat, ringan, dan nostalgik, namun tetap berfungsi baik di perangkat modern.
2. Latar Belakang & Masalah
• Pemutar musik modern cenderung berat, bergantung pada streaming, dan minim kontrol manual atas library lokal.
• Pengguna yang memiliki koleksi MP3/FLAC lokal menginginkan pemutar ringan dengan kontrol penuh (playlist, equalizer, shuffle/repeat).
• Ada nostalgia kuat terhadap estetika Winamp era 1998–2005 yang belum banyak dihadirkan dalam aplikasi baru yang aktif dikembangkan.
3. Tujuan & Non-Tujuan
Tujuan
1. Meniru tampilan dan nuansa Winamp klasik (tiga jendela: Player, Playlist, Equalizer) secara konsisten.
2. Memutar format audio lokal populer dengan stabil dan latensi rendah.
3. Menyediakan equalizer 10 band + preamp yang berpengaruh nyata pada suara.
4. Penggunaan sumber daya rendah (RAM < 100 MB saat memutar, start-up < 2 detik).
Non-Tujuan (v1.0)
• Layanan streaming, toko musik, atau fitur sosial.
• Dukungan skin pihak ketiga penuh (.wsz) dan plugin visualisasi eksternal.
• Sinkronisasi cloud.
4. Target Pengguna
Persona
Deskripsi
Kebutuhan Utama
Kolektor musik lokal
Memiliki ribuan file MP3/FLAC
Playlist besar, pencarian cepat, tag rapi
Pengguna nostalgia
Pernah memakai Winamp
Tampilan & perilaku familiar
Audiophile ringan
Peduli kualitas suara
Equalizer, info bitrate/sample rate, gapless
5. Platform & Teknologi (Usulan)
• Platform utama: Desktop (Windows, macOS, Linux). Android sebagai fase lanjutan.
• Opsi teknologi: Electron/Tauri + Web Audio API, atau Qt/C++ dengan library audio (mis. miniaudio / FFmpeg / libVLC). Keputusan final diambil pada fase desain teknis.
• Format audio: MP3, FLAC, WAV, OGG, AAC/M4A.
• Pembacaan tag: ID3v1/v2, Vorbis Comment, MP4 tag.
6. Referensi Desain Antarmuka
Tampilan mengacu pada screenshot Winamp yang dilampirkan: tiga jendela bertumpuk vertikal dengan bingkai bevel logam gelap, judul pada bar biru-ungu gradasi, dan teks LED hijau pada latar hitam.
6.1 Jendela Player (Utama)
• Display waktu: format MM:SS dengan font digital hijau, ikon status Play/Pause/Stop.
• Visualizer spektrum: bar frekuensi kecil di samping waktu, diperbarui real time.
• Marquee judul: teks berjalan berisi nomor track, judul, dan durasi (mis. "4. Track 3 (5:04)").
• Info teknis: bitrate (kbps), sample rate (kHz), indikator mono/stereo.
• Slider volume (hijau) dan slider balance.
• Tombol toggle: EQ dan PL (menampilkan/menyembunyikan jendela Equalizer dan Playlist).
• Seek bar horizontal untuk berpindah posisi lagu.
• Tombol transport: Previous, Play, Pause, Stop, Next, Eject (buka file).
• Toggle Shuffle dan Repeat.
• Bar judul: menu sistem, minimize, shade (ringkas), dan close.
6.2 Jendela Playlist
• Daftar bernomor dengan format "Artis – Judul" dan durasi rata kanan.
• Item yang sedang diputar disorot (warna teks/latar berbeda).
• Scrollbar vertikal bergaya retro.
• Tombol bawah: ADD, REM, SEL, MISC (dan LIST pada sisi kanan).
• Mini display total durasi (mis. "6:00/9:16:47") dan mini kontrol transport.
6.3 Jendela Equalizer
• Tombol ON dan AUTO, serta tombol PRESETS.
• Slider vertikal: Preamp dan 10 band (60, 170, 310, 600, 1K, 3K, 6K, 12K, 14K, 16K Hz).
• Skala +12 dB / 0 dB / −12 dB.
• Kurva respons di bagian atas yang mengikuti posisi slider.
6.4 Perilaku Jendela
• Jendela dapat diseret dan saling snap (menempel) saat berdekatan.
• Posisi, ukuran, dan visibilitas jendela tersimpan antar sesi.
• Opsi "Always on top".
7. Kebutuhan Fungsional
ID
Fitur
Deskripsi
Prioritas
F-01
Pemutaran audio
Play, pause, stop, next, previous, seek
P0
F-02
Dukungan format
MP3, FLAC, WAV, OGG, AAC/M4A
P0
F-03
Buka file/folder
Tombol Eject, ADD file/folder, drag & drop
P0
F-04
Playlist
Tambah, hapus, urutkan ulang (drag), pilih beberapa item, bersihkan
P0
F-05
Shuffle & Repeat
Repeat off/all/one, shuffle acak
P0
F-06
Kontrol volume & balance
Slider dengan nilai tersimpan
P0
F-07
Tampilan info lagu
Marquee judul, bitrate, sample rate, mono/stereo
P0
F-08
Equalizer 10 band
Gain −12 s.d. +12 dB, preamp, toggle ON/OFF
P0
F-09
Preset equalizer
Preset bawaan (Rock, Pop, Jazz, Bass Boost, dll.) dan simpan preset sendiri
P1
F-10
Visualizer spektrum
Bar spektrum real time di jendela Player
P1
F-11
Simpan/muat playlist
Format M3U/M3U8 dan PLS
P1
F-12
Pencarian playlist
Filter cepat berdasarkan artis/judul
P1
F-13
Auto-EQ
Terapkan preset otomatis per lagu/genre (tombol AUTO)
P2
F-14
Mode shade
Jendela Player diringkas menjadi bar mini
P2
F-15
Gapless playback
Transisi tanpa jeda antar-track
P2
F-16
Skin
Penggantian skin (tema warna) bawaan; dukungan .wsz pada fase lanjut
P2
F-17
Global hotkey & media key
Kontrol dari keyboard dan tombol media sistem
P2
F-18
Cover art
Tampilan sampul album opsional
P3
8. Alur Pengguna Utama
1. Memutar lagu: Pengguna membuka aplikasi → klik ADD/Eject atau drag & drop file → lagu masuk ke playlist → klik dua kali item atau tombol Play → audio diputar, display waktu, marquee, dan visualizer aktif.
2. Mengatur suara: Pengguna klik tombol EQ → jendela Equalizer muncul → geser slider band atau pilih preset → perubahan suara terdengar langsung.
3. Mengelola playlist: Pengguna menambah folder → menyeleksi item → REM untuk menghapus, drag untuk mengurutkan → simpan sebagai M3U.
9. Kebutuhan Non-Fungsional
• Performa: start-up < 2 detik; penggunaan CPU < 5% saat memutar dengan visualizer aktif; playlist 10.000 lagu tetap lancar saat scroll.
• Latensi: respons tombol < 100 ms; perubahan EQ terdengar < 50 ms.
• Stabilitas: tidak crash pada file korup; file yang tidak dapat diputar dilewati dengan pesan singkat.
• Ukuran aplikasi: target installer < 50 MB (jika memakai Tauri/Qt) atau < 150 MB (Electron).
• Aksesibilitas: navigasi keyboard penuh, kontras teks memadai, opsi skala UI (100%/150%/200%) untuk layar HiDPI.
• Privasi: semua data tetap lokal; tanpa telemetri secara default.
• Lokalisasi: Bahasa Indonesia dan Inggris.
10. Persyaratan Desain Visual
• Palet warna: latar hitam, teks/LED hijau terang (#00FF00 – #00CC00), aksen kuning/emas pada slider EQ, bingkai abu-abu gelap bevel, bar judul gradasi biru-ungu.
• Tipografi: font piksel/bitmap untuk teks kecil dan font digital untuk display waktu.
• Aset: sprite bitmap resolusi tetap dengan opsi skala integer agar tetap tajam (tanpa anti-aliasing berlebihan).
• Ukuran dasar: lebar jendela sekitar 275 px (skala 1x) dengan tinggi per jendela sesuai referensi.
• Catatan hak cipta: logo, nama, dan aset asli Winamp tidak boleh digunakan; seluruh aset grafis dibuat ulang secara orisinal dengan nama produk sendiri.
11. Metrik Keberhasilan
Metrik
Target (3 bulan setelah rilis)
Pengguna aktif mingguan
5.000
Retensi hari ke-30
≥ 30%
Crash-free sessions
≥ 99%
Rating toko aplikasi/komunitas
≥ 4,3 / 5
Rata-rata durasi pemutaran per sesi
≥ 30 menit
12. Rencana Rilis
Fase
Cakupan
Estimasi
MVP (v0.1)
Player, playlist, format utama, volume, shuffle/repeat (F-01 s.d. F-07)
6–8 minggu
Beta (v0.5)
Equalizer, preset, visualizer, simpan/muat playlist, snap jendela (F-08 s.d. F-12)
+6 minggu
v1.0
Auto-EQ, shade, gapless, skin bawaan, hotkey, lokalisasi
+6 minggu
Pasca-v1.0
Skin .wsz, plugin visualisasi, versi Android, cover art
Menyusul
13. Risiko & Mitigasi
Risiko
Dampak
Mitigasi
Pelanggaran merek/hak cipta Winamp
Tinggi
Gunakan nama dan aset orisinal; hanya terinspirasi gaya
Perbedaan decoding antar format/platform
Sedang
Gunakan library audio matang (FFmpeg/miniaudio) dan uji lintas platform
Performa visualizer pada perangkat lama
Sedang
Batasi frame rate, sediakan opsi menonaktifkan
Tampilan kabur di layar HiDPI
Sedang
Skala integer dan aset 2x/3x
Scope creep pada fitur skin/plugin
Sedang
Tunda ke pasca-v1.0
14. Asumsi & Pertanyaan Terbuka
1. Platform pertama yang dituju: desktop, mobile, atau keduanya?
2. Stack teknologi apa yang dikuasai tim/pengembang?
3. Apakah aplikasi akan gratis, berbayar, atau open source?
4. Apakah perlu dukungan streaming radio internet (Shoutcast/Icecast) pada versi awal?
5. Nama produk dan identitas visual final.
15. Kriteria Penerimaan (MVP)
• Pengguna dapat menambah minimal 1.000 file ke playlist dan memutarnya berurutan tanpa error.
• Semua tombol transport, volume, seek, shuffle, dan repeat berfungsi sesuai spesifikasi.
• Tampilan Player dan Playlist sesuai referensi visual (tata letak, warna, elemen kontrol).
• Status (volume, posisi jendela, playlist terakhir) tersimpan dan dipulihkan saat aplikasi dibuka kembali.