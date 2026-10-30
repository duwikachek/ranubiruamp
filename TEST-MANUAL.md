# 🔍 Manual Test - Debugging

## Test di Console Browser

Buka Console (F12), lalu ketik satu per satu:

---

## 1️⃣ Test: Cari Playlist Container

```javascript
// Test 1: By ID
const module = document.getElementById('module-playlist');
console.log('Module found:', module);

// Test 2: Cari container tracks
const container = module.querySelector('.overflow-y-auto');
console.log('Container found:', container);

// Test 3: Cari space-y div
const spacey = container.querySelector('div[class*="space-y"]');
console.log('Space-y found:', spacey);

// Test 4: Lihat semua child
console.log('Children:', spacey.children);
```

**Harapan:** Semua return element (bukan null)

---

## 2️⃣ Test: Clear Playlist Manual

```javascript
// Manual clear
const module = document.getElementById('module-playlist');
const container = module.querySelector('.overflow-y-auto');
const spacey = container.querySelector('div[class*="space-y"]');

// Hapus semua isi
spacey.innerHTML = '<div class="text-neonGreen text-sm p-4 text-center">TEST BERHASIL!</div>';
```

**Harapan:** Playlist kosong dan muncul "TEST BERHASIL!"

---

## 3️⃣ Test: Clear via AudioPlayer

```javascript
// Clear data player
window.retroAmp.audioPlayer.clearPlaylist();
console.log('Playlist length:', window.retroAmp.audioPlayer.playlist.length);
```

**Harapan:** `playlist.length` = 0

---

## 4️⃣ Test: Open File Picker

```javascript
// Test 1: Via UI Controller
window.retroAmp.uiController.openFileDialog();
```

**Harapan:** File picker terbuka

```javascript
// Test 2: Direct file input
const input = document.querySelector('input[type="file"]');
if (input) {
  input.click();
} else {
  console.log('File input not found!');
}
```

**Harapan:** File picker terbuka

```javascript
// Test 3: Create new
const newInput = document.createElement('input');
newInput.type = 'file';
newInput.accept = 'audio/*';
newInput.multiple = true;
newInput.click();
```

**Harapan:** File picker terbuka

---

## 5️⃣ Test: Find ADD Button

```javascript
// Cari semua button
const buttons = document.querySelectorAll('button');
let addButtons = [];

buttons.forEach((btn, i) => {
  if (btn.textContent.trim() === 'ADD') {
    addButtons.push({index: i, button: btn});
  }
});

console.log('ADD buttons found:', addButtons.length);
console.log('ADD buttons:', addButtons);
```

**Harapan:** Minimal 1 ADD button ditemukan

---

## 6️⃣ Test: Bind ADD Button Manual

```javascript
// Find ADD button
const buttons = document.querySelectorAll('button');
buttons.forEach(btn => {
  if (btn.textContent.trim() === 'ADD') {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      alert('ADD CLICKED!');
      
      // Try to open file dialog
      if (window.retroAmp.uiController.openFileDialog) {
        window.retroAmp.uiController.openFileDialog();
      }
    });
    console.log('ADD button bound manually!');
  }
});
```

**Harapan:** Setelah klik ADD → alert muncul → file picker terbuka

---

## 7️⃣ Test: Add Track Manual

```javascript
// Simulate adding a track
const dummyTrack = {
  title: 'Test Song',
  artist: 'Test Artist',
  url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
  duration: 0
};

window.retroAmp.audioPlayer.addToPlaylist(dummyTrack);
console.log('Playlist:', window.retroAmp.audioPlayer.playlist);

// Update UI
if (window.retroAmp.uiController.updatePlaylistUI) {
  window.retroAmp.uiController.updatePlaylistUI(window.retroAmp.audioPlayer.playlist);
}
```

**Harapan:** Track masuk ke playlist

---

## 📊 Report Format

Setelah test semua di atas, screenshot:

1. **Console output** (semua log)
2. **Playlist UI** (sebelum & sesudah clear)
3. **File picker** (terbuka atau tidak?)

---

## 🎯 Hasil yang Diharapkan

Kalau semua test berhasil:
- ✅ Playlist container ditemukan
- ✅ Manual clear berhasil
- ✅ AudioPlayer clear berhasil
- ✅ File picker terbuka
- ✅ ADD button ditemukan
- ✅ ADD button bisa di-bind
- ✅ Track bisa ditambahkan

Kalau ada yang gagal, kita tahu persis di bagian mana yang bermasalah! 🔍
