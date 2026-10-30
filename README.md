# 🎵 RetroAmp - Retro Music Player

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

Pemutar musik bergaya retro yang terinspirasi dari Winamp klasik era 90-an. Dibangun dengan teknologi web modern (HTML5, CSS3, JavaScript) dengan antarmuka yang nostalgik namun tetap fungsional.

![RetroAmp Screenshot](stitch_retro_music_player/screen.png)

## ✨ Fitur Utama

### 🎼 Pemutar Audio
- ✅ Pemutaran audio lokal (MP3, WAV, OGG, AAC, FLAC)
- ✅ Kontrol transport lengkap: Play, Pause, Stop, Previous, Next
- ✅ Seek bar untuk navigasi cepat
- ✅ Display waktu real-time dengan font LCD hijau
- ✅ Volume dan Balance control
- ✅ Shuffle dan Repeat mode (Off/All/One)

### 📊 Spectrum Analyzer
- ✅ Visualisasi spektrum 14-band real-time
- ✅ Peak indicators dengan hold dan fall animation
- ✅ Gradient warna (Hijau → Kuning → Merah)
- ✅ Smoothing untuk animasi yang halus

### 🎚️ Equalizer 10-Band
- ✅ 10 frekuensi band: 60Hz, 170Hz, 310Hz, 600Hz, 1KHz, 3KHz, 6KHz, 12KHz, 14KHz, 16KHz
- ✅ Preamp control
- ✅ Range ±12 dB per band
- ✅ Preset bawaan: Rock, Pop, Jazz, Classical, Bass Boost, Treble Boost, Vocal, Electronic, Latin
- ✅ Save custom preset
- ✅ Frequency response curve visualization
- ✅ Toggle ON/OFF dan Auto mode

### 📋 Playlist
- ✅ Daftar track dengan nomor, judul, dan durasi
- ✅ Highlight track yang sedang diputar
- ✅ Click untuk jump ke track tertentu
- ✅ Drag & drop file audio
- ✅ Multi-select file upload
- ✅ Display total track dan durasi playlist

### 🪟 Window Management
- ✅ 3 jendela modular: Main Player, Playlist, Equalizer
- ✅ Shade mode (minimize menjadi bar horizontal)
- ✅ Show/hide individual window
- ✅ Bevel raised/inset styling klasik Windows 98/Winamp
- ✅ Gradient titlebar biru-ungu

### ⌨️ Keyboard Shortcuts
- `Space` / `K` - Play/Pause
- `→` - Seek forward 5 detik
- `←` - Seek backward 5 detik
- `Shift + →` - Next track
- `Shift + ←` - Previous track
- `↑` - Volume up
- `↓` - Volume down
- `S` - Toggle shuffle
- `R` - Toggle repeat
- `O` - Open file dialog

### 💾 Local Storage
- ✅ Menyimpan pengaturan volume dan balance
- ✅ Menyimpan status shuffle dan repeat
- ✅ Menyimpan pengaturan equalizer (band gains, preset)
- ✅ Menyimpan visibilitas window

## 🚀 Cara Menggunakan

### 1. Quick Start (Tanpa Instalasi)

Cukup buka file `index.html` di browser modern:

```bash
# Windows
start index.html

# macOS
open index.html

# Linux
xdg-open index.html
```

### 2. Local Development Server (Recommended)

Untuk development atau testing dengan file lokal:

**Menggunakan Python:**
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

**Menggunakan Node.js (http-server):**
```bash
npx http-server -p 8000
```

**Menggunakan PHP:**
```bash
php -S localhost:8000
```

Kemudian buka browser dan akses:
```
http://localhost:8000
```

### 3. Memuat File Audio

**Cara 1: Klik tombol EJECT**
- Klik tombol "⏏ EJECT" pada main player
- Pilih file audio dari komputer Anda
- Mendukung multiple selection

**Cara 2: Drag & Drop**
- Drag file audio dari file explorer
- Drop ke area browser
- File akan otomatis ditambahkan ke playlist

**Cara 3: Keyboard Shortcut**
- Tekan `O` untuk membuka file dialog

## 🏗️ Struktur Project

```
musikplayer/
├── index.html                    # Main HTML file
├── README.md                     # Documentation
├── prd.md                        # Product Requirements Document
├── src/
│   ├── js/
│   │   ├── audio-player.js      # Core audio playback engine
│   │   ├── equalizer.js         # 10-band EQ with Web Audio API
│   │   ├── spectrum-visualizer.js # Spectrum analyzer
│   │   ├── ui-controller.js     # UI event handlers
│   │   └── app.js               # Main app initialization
│   └── css/
│       └── (custom styles are inline in index.html)
├── assets/
│   └── audio/                    # Sample audio files (optional)
└── stitch_retro_music_player/
    ├── code.html                 # Original reference design
    └── screen.png                # Design screenshot
```

## 🎨 Arsitektur Kode

### 1. **AudioPlayer** (`audio-player.js`)
- Core playback menggunakan HTML5 Audio API
- Playlist management
- Web Audio API untuk spectrum analysis
- Volume, balance, shuffle, repeat control
- Event system untuk komunikasi dengan UI

### 2. **Equalizer** (`equalizer.js`)
- 10-band graphic equalizer
- Web Audio API BiquadFilterNodes
- Preset management
- Response curve calculation
- Preamp control

### 3. **SpectrumVisualizer** (`spectrum-visualizer.js`)
- Real-time frequency analysis
- Peak hold dan fall animation
- Smoothing algorithm
- Demo mode ketika tidak ada audio

### 4. **UIController** (`ui-controller.js`)
- Bridge antara AudioPlayer dan DOM
- Event listeners untuk semua UI controls
- Keyboard shortcuts
- Playlist UI updates
- Time display formatting

### 5. **App** (`app.js`)
- Application initialization
- Component integration
- Settings persistence (localStorage)
- Window state management

## 🔧 Teknologi yang Digunakan

- **HTML5** - Struktur dan Audio API
- **CSS3** - Styling dan animasi
- **JavaScript (Vanilla)** - Tidak ada framework/library
- **Tailwind CSS** - Utility-first CSS (via CDN)
- **Web Audio API** - Equalizer dan spectrum analysis
- **LocalStorage API** - Menyimpan pengaturan

## 📱 Browser Support

| Browser | Version | Status |
|---------|---------|--------|
| Chrome  | 90+     | ✅ Full Support |
| Firefox | 88+     | ✅ Full Support |
| Safari  | 14+     | ✅ Full Support |
| Edge    | 90+     | ✅ Full Support |
| Opera   | 76+     | ✅ Full Support |

**Requirements:**
- Web Audio API support
- ES6+ JavaScript support
- CSS Grid & Flexbox support

## 🎯 Roadmap

### Version 1.0 (Current - Frontend Complete) ✅
- [x] UI/UX design
- [x] Audio playback
- [x] Playlist management
- [x] Spectrum analyzer
- [x] 10-band equalizer
- [x] Window management (shade mode)
- [x] Keyboard shortcuts
- [x] Settings persistence

### Version 1.1 (Planned)
- [ ] M3U/M3U8 playlist import/export
- [ ] PLS playlist support
- [ ] Playlist search/filter
- [ ] Playlist sorting
- [ ] Cover art display
- [ ] Mini player mode

### Version 1.2 (Planned)
- [ ] Gapless playback
- [ ] Crossfade transitions
- [ ] Metadata editor (ID3 tags)
- [ ] Multiple skin support
- [ ] Theme customization

### Version 2.0 (Future)
- [ ] Backend API (Node.js/Express)
- [ ] User authentication
- [ ] Cloud playlist sync
- [ ] Streaming radio support (Shoutcast/Icecast)
- [ ] Lyrics display
- [ ] Desktop app (Electron)
- [ ] Mobile app (React Native)

## 📝 Format Audio yang Didukung

| Format | Extension | Status | Notes |
|--------|-----------|--------|-------|
| MP3    | .mp3      | ✅ Full | Most common format |
| WAV    | .wav      | ✅ Full | Uncompressed |
| OGG    | .ogg      | ✅ Full | Open format |
| AAC    | .aac, .m4a| ✅ Full | Apple format |
| FLAC   | .flac     | ⚠️ Partial | Browser dependent |
| OPUS   | .opus     | ⚠️ Partial | Modern browsers only |

## 🤝 Contributing

Contributions are welcome! Silakan:

1. Fork repository ini
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📄 License

Project ini menggunakan MIT License - lihat file [LICENSE](LICENSE) untuk detail.

## 🙏 Credits

- Design terinspirasi dari **Winamp** (Nullsoft, 1997-2013)
- Icons: Custom SVG
- Fonts: Courier New (monospace)
- Tailwind CSS team

## 👨‍💻 Author

Created with ❤️ by RetroAmp Team

---

**Note:** Ini adalah project educational yang terinspirasi dari Winamp. Semua aset grafis dan kode dibuat dari nol dan tidak menggunakan material berhak cipta dari Winamp asli.
