# 🚀 START HERE - Panduan Memulai RetroAmp

## 📝 Langkah-Langkah untuk Menjalankan Aplikasi

### **STEP 1: Persiapan** ✅

1. **Pastikan Anda sudah di folder project**
   ```bash
   cd c:\ai\Project\musikplayer
   ```

2. **Cek struktur file**
   ```bash
   dir
   ```
   
   Pastikan ada file:
   - ✅ `index.html`
   - ✅ `src/js/*.js` (5 files)
   - ✅ `test-app.html`

---

### **STEP 2: Jalankan Local Server** 🌐

Pilih salah satu metode:

#### **Opsi A: Python (Recommended)**
```powershell
# Python 3
python -m http.server 8080

# Python 2
python -m SimpleHTTPServer 8080
```

#### **Opsi B: Node.js**
```powershell
# Install http-server (sekali saja)
npm install -g http-server

# Jalankan server
http-server -p 8080
```

#### **Opsi C: PHP**
```powershell
php -S localhost:8080
```

#### **Opsi D: Live Server (VS Code)**
1. Install extension "Live Server"
2. Right-click `index.html`
3. Pilih "Open with Live Server"

---

### **STEP 3: Buka Aplikasi di Browser** 🌍

1. **Buka browser** (Chrome, Firefox, Edge, Safari)
2. **Akses URL**:
   ```
   http://localhost:8080
   ```
3. **Buka DevTools Console** (tekan `F12`)

---

### **STEP 4: Test Console (Optional)** 🧪

Untuk testing lengkap:

1. **Buka Test Console**:
   ```
   http://localhost:8080/test-app.html
   ```

2. **Klik "RUN ALL TESTS"**

3. **Lihat hasil testing** di console output

---

### **STEP 5: Load Audio Files** 🎵

Ada 3 cara:

#### **Cara 1: Klik Button EJECT**
1. Klik tombol **⏏ EJECT** di main player
2. Pilih file audio (MP3, WAV, OGG, dll)
3. Klik **Open**

#### **Cara 2: Drag & Drop**
1. Buka file explorer
2. Pilih audio files
3. Drag ke browser window
4. Drop

#### **Cara 3: Keyboard Shortcut**
1. Tekan **O** pada keyboard
2. Pilih files
3. Enter

---

### **STEP 6: Test Fitur Dasar** ✅

Checklist fitur yang harus berfungsi:

#### **Playback Controls**
- [ ] Klik **▶ Play** → Audio plays
- [ ] Klik **❚❚ Pause** → Audio pauses
- [ ] Klik **■ Stop** → Audio stops & resets
- [ ] Klik **▶| Next** → Next track plays
- [ ] Klik **|◀ Previous** → Previous track plays

#### **Display**
- [ ] Time display updates (MM:SS format)
- [ ] Marquee text scrolls
- [ ] Spectrum bars animate
- [ ] Progress bar moves

#### **Volume & Balance**
- [ ] Volume slider works
- [ ] Balance slider works
- [ ] Changes affect audio

#### **Keyboard Shortcuts**
- [ ] `Space` → Play/Pause toggle
- [ ] `→` → Seek forward
- [ ] `←` → Seek backward
- [ ] `↑` → Volume up
- [ ] `↓` → Volume down
- [ ] `O` → Open files

---

### **STEP 7: Test Equalizer** 🎚️

1. **Klik button "EQ"** di main player
2. **Jendela Equalizer** akan muncul
3. **Klik "ON"** untuk enable EQ
4. **Geser slider** (60Hz, 170Hz, etc.)
5. **Dengarkan perubahan** suara
6. **Test preset**: Klik "PRESETS" → Pilih "Rock"

Expected:
- ✅ Sliders bergerak smooth
- ✅ Sound berubah sesuai adjustment
- ✅ Preset langsung apply

---

### **STEP 8: Test Playlist** 📋

1. **Klik button "PL"** di main player
2. **Jendela Playlist** akan muncul
3. **Klik track** di playlist → Jump to track
4. **Klik "ADD"** → Add more files
5. **Klik "REM"** → Remove selected track

Expected:
- ✅ Playlist shows semua tracks
- ✅ Current track ter-highlight
- ✅ Click track untuk play
- ✅ Duration display correct

---

### **STEP 9: Test Window Management** 🪟

1. **Double-click titlebar** → Window collapse (shade mode)
2. **Double-click shade bar** → Window restore
3. **Klik button "×"** → Window hide
4. **Klik button "EQ"/"PL"** → Window show/hide toggle

Expected:
- ✅ Shade mode works
- ✅ Mini controls visible in shade
- ✅ Window visibility toggles

---

### **STEP 10: Test Settings Persistence** 💾

1. **Set volume** ke 70%
2. **Enable shuffle**
3. **Set repeat** ke "All"
4. **Adjust EQ** bands
5. **Close browser**
6. **Reopen** http://localhost:8080

Expected:
- ✅ Volume restored ke 70%
- ✅ Shuffle still enabled
- ✅ Repeat still "All"
- ✅ EQ settings restored

---

## 🐛 Troubleshooting

### **Problem 1: "AudioContext was not allowed to start"**

**Solution:**
- Klik anywhere di halaman untuk activate audio
- Ini browser security policy
- Normal behavior

**Console message:**
```
🔊 AudioContext suspended. Click anywhere to enable audio.
```

---

### **Problem 2: File tidak bisa di-load**

**Possible causes:**
1. Format tidak didukung → Try MP3
2. File corrupt → Try different file
3. Running dari `file://` → Gunakan local server
4. CORS issue → Pastikan server running

**Solution:**
```powershell
# Pastikan local server running
python -m http.server 8080

# Bukan buka langsung file:///...
```

---

### **Problem 3: Spectrum tidak animasi**

**Check:**
1. Audio sedang playing?
2. Console ada error?
3. Spectrum container ada?

**Debug:**
```javascript
// Di browser console
debugRetroAmp()
```

---

### **Problem 4: EQ tidak affect sound**

**Check:**
1. EQ button "ON" clicked?
2. Audio playing?
3. Sliders digeser?

**Solution:**
1. Stop audio
2. Toggle EQ OFF → ON
3. Play audio lagi
4. Adjust bands

---

### **Problem 5: Keyboard shortcuts tidak work**

**Check:**
1. Focus di window aplikasi?
2. Not typing in input field?
3. DevTools console tidak focused?

**Solution:**
- Click di area app (bukan input)
- Close DevTools atau unfocus dari console
- Try again

---

## 📊 Expected Console Output

Saat app load dengan benar, console harus show:

```
🎵 Initializing RetroAmp...
✓ Audio Player initialized
✓ Equalizer initialized
✓ Equalizer connected to audio chain
✓ UI Controller initialized
✓ RetroAmp ready!
🔧 Loading fixes...
✓ Fixes applied
✓ Spectrum analyzer: 14 bars, 14 peaks
✓ Fixes module loaded. Type debugRetroAmp() to see status.
```

**Jika ada error:**
```
🔴 Global Error: [error message]
```

---

## 🎯 Success Criteria

Aplikasi dianggap **BERFUNGSI DENGAN BAIK** jika:

### ✅ **Basic Requirements (HARUS):**
- [x] App loads tanpa console error
- [x] Bisa load audio files
- [x] Play/Pause/Stop works
- [x] Volume control works
- [x] Time display updates
- [x] Spectrum animates

### ✅ **Full Features (SEMUA):**
- [x] Next/Previous works
- [x] Seek bar works
- [x] Shuffle & Repeat works
- [x] Playlist management works
- [x] EQ affects sound
- [x] EQ presets works
- [x] Window shade mode works
- [x] Keyboard shortcuts works
- [x] Settings persist

---

## 🆘 Need Help?

### **Console Commands:**

```javascript
// Debug info
debugRetroAmp()

// Get app instance
window.retroAmp

// Get audio player
window.retroAmp.audioPlayer

// Get playlist
window.retroAmp.audioPlayer.playlist

// Get current track
window.retroAmp.audioPlayer.getCurrentTrack()

// Force resume audio context
window.retroAmp.audioPlayer.audioContext.resume()

// Check EQ
window.retroAmp.equalizer.enabled
window.retroAmp.equalizer.gains
```

### **Re-initialize App:**

```javascript
// Reload page
location.reload()

// Clear localStorage and reload
localStorage.clear()
location.reload()
```

---

## 📝 Next Steps

Setelah semua berfungsi:

1. ✅ **Test cross-browser** (Chrome, Firefox, Safari, Edge)
2. ✅ **Test dengan berbagai file format** (MP3, WAV, OGG, FLAC)
3. ✅ **Test performance** (load 100+ tracks)
4. ✅ **Document bugs** di TEST.md
5. ✅ **Fix bugs** satu per satu
6. ✅ **Polish UI/UX**
7. ✅ **Deploy** (GitHub Pages, Netlify, Vercel)

---

## 🎉 Selamat!

Jika semua test passed, **aplikasi RetroAmp Anda sudah siap digunakan!** 🎵

**Happy Listening!** 🎧

---

**Last Updated**: 2026-10-19  
**Version**: 1.0.0  
**Status**: Beta Testing
