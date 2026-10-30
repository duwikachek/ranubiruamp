# 🚀 Quick Start Guide - RetroAmp

Panduan cepat untuk memulai menggunakan RetroAmp dalam 5 menit!

## 📦 Step 1: Download Project

```bash
# Clone repository
git clone https://github.com/yourusername/retroamp.git
cd retroamp
```

Atau download ZIP dan extract.

## 🌐 Step 2: Buka di Browser

### Opsi A: Double Click (Paling Mudah)
```bash
# Windows
start index.html

# macOS
open index.html

# Linux
xdg-open index.html
```

### Opsi B: Local Server (Recommended)

**Python:**
```bash
python -m http.server 8000
```

**Node.js:**
```bash
npx http-server -p 8000
```

**PHP:**
```bash
php -S localhost:8000
```

Buka browser: `http://localhost:8000`

## 🎵 Step 3: Load Audio Files

### Cara 1: Klik Tombol EJECT
1. Klik tombol **⏏ EJECT** di main player
2. Pilih file audio (MP3, WAV, OGG, dll)
3. Bisa pilih multiple files (Ctrl+Click atau Shift+Click)
4. Klik Open

### Cara 2: Drag & Drop
1. Buka file explorer
2. Pilih audio files
3. Drag ke browser window
4. Drop

### Cara 3: Keyboard Shortcut
1. Tekan `O`
2. Pilih files
3. Enter

## 🎮 Step 4: Kontrol Musik

### Transport Controls
- **▶ Play**: Mulai pemutaran
- **❚❚ Pause**: Jeda
- **■ Stop**: Stop dan reset
- **|◀ Previous**: Track sebelumnya
- **▶| Next**: Track berikutnya

### Keyboard Shortcuts
```
Space/K     → Play/Pause
→           → Seek +5 detik
←           → Seek -5 detik
Shift+→     → Next track
Shift+←     → Previous track
↑           → Volume +10%
↓           → Volume -10%
S           → Toggle Shuffle
R           → Cycle Repeat (Off/All/One)
O           → Open files
```

## 🎚️ Step 5: Atur Equalizer

1. **Klik tombol "EQ"** di main player
2. Jendela Equalizer akan muncul
3. **Toggle ON** untuk mengaktifkan
4. Geser slider untuk adjust frekuensi:
   - Atas = +12 dB (boost)
   - Tengah = 0 dB (flat)
   - Bawah = -12 dB (cut)
5. **Klik PRESETS** untuk preset cepat:
   - Rock
   - Pop
   - Jazz
   - Bass Boost
   - dll.

### Tips EQ:
- **Bass Boost**: Naikkan 60Hz, 170Hz, 310Hz
- **Treble Boost**: Naikkan 6KHz, 12KHz, 14KHz, 16KHz
- **Vocal Enhancement**: Boost 1KHz-3KHz range
- **PREAMP**: Master gain untuk semua frekuensi

## 📋 Step 6: Kelola Playlist

1. **Klik tombol "PL"** di main player
2. Jendela Playlist akan muncul
3. **Click track** untuk jump ke track tersebut
4. **Buttons**:
   - **ADD**: Tambah file/folder
   - **REM**: Remove selected
   - **SEL**: Select all/none
   - **MISC**: More options

## 🪟 Window Management

### Shade Mode (Minimize)
- **Double-click titlebar** atau
- **Klik button "_"** di titlebar
- Window akan collapse jadi bar horizontal

### Hide/Show Windows
- **EQ button**: Toggle equalizer window
- **PL button**: Toggle playlist window
- **× button**: Hide window

## 🎨 Customize Settings

### Volume & Balance
- **VOL slider**: Adjust volume (0-100%)
- **BAL slider**: Pan L↔R
  - Left = full left speaker
  - Center = both speakers equal
  - Right = full right speaker

### Shuffle & Repeat
- **SHUFFLE button**: 
  - ON (green LED) = Random order
  - OFF (gray LED) = Sequential
  
- **🔁 REPEAT button**:
  - Click to cycle:
    - OFF = Stop at end
    - ALL = Loop playlist
    - ONE = Repeat current track

## 💡 Tips & Tricks

### 1. Best Audio Quality
- Use lossless formats (FLAC, WAV)
- Keep sample rate ≥ 44.1 kHz
- Bitrate ≥ 192 kbps untuk MP3

### 2. Organize Playlist
- Name files logically: `001 - Artist - Title.mp3`
- Keep files in same folder
- Use consistent naming

### 3. EQ Tips
- Start with preset
- Make small adjustments (±3 dB)
- Use headphones untuk precision
- A/B test (ON vs OFF)

### 4. Keyboard Power User
```bash
# Quick navigation
O          # Open files
Space      # Play/Pause
→→→        # Skip forward 15s
S          # Enable shuffle
R R        # Repeat All mode
```

### 5. Performance
- Close unused windows (EQ, Playlist)
- Use Shade mode untuk minimize CPU
- Disable visualizer jika lag (future feature)

## 🔧 Troubleshooting

### Audio tidak play?
1. Cek format file (harus audio)
2. Cek volume (tidak mute)
3. Cek browser compatibility
4. Buka Console (F12) untuk errors

### File tidak bisa load?
1. Pastikan format didukung
2. Cek file tidak corrupt
3. Try different browser
4. Check file permissions

### Visualizer tidak muncul?
1. Klik Play (visualizer butuh audio playing)
2. Refresh page
3. Check browser support Web Audio API

### Settings tidak tersimpan?
1. Check LocalStorage enabled
2. Not in Incognito/Private mode
3. Clear cache dan reload

## 📚 Learn More

- **README.md**: Complete documentation
- **CONTRIBUTING.md**: Developer guide
- **prd.md**: Product requirements
- **CHANGELOG.md**: Version history

## 🆘 Need Help?

- Open issue di GitHub
- Email: support@retroamp.example
- Discord: [Coming Soon]

## 🎉 You're Ready!

Selamat! Anda sudah siap menggunakan RetroAmp. Enjoy your music! 🎵

---

**Next Steps:**
1. ⭐ Star repo jika suka
2. 🐛 Report bugs
3. 💡 Suggest features
4. 🤝 Contribute code

Happy Listening! 🎧
