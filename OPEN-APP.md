# 🚀 Cara Membuka RetroAmp di Localhost

## 📌 Quick Start

### **Metode 1: Double-Click Script** ⭐ TERCEPAT

**Windows:**
```
1. Double-click file: start-server.bat
2. Browser akan otomatis terbuka
3. Aplikasi siap digunakan!
```

**PowerShell:**
```
1. Right-click: start-server.ps1
2. Pilih "Run with PowerShell"
3. Browser akan terbuka otomatis
```

---

### **Metode 2: Command Line (Manual)**

#### **Opsi A: Node.js/NPM** (Recommended)
```powershell
# 1. Buka terminal/PowerShell
# 2. Masuk ke folder project
cd c:\ai\Project\musikplayer

# 3. Jalankan server
npx http-server -p 8080

# 4. Buka browser dan akses:
# http://localhost:8080
```

#### **Opsi B: Python** (Jika Python terinstall)
```powershell
# Python 3
python -m http.server 8080

# Python 2
python -m SimpleHTTPServer 8080

# Buka: http://localhost:8080
```

#### **Opsi C: PHP** (Jika PHP terinstall)
```powershell
php -S localhost:8080

# Buka: http://localhost:8080
```

---

### **Metode 3: VS Code Live Server**

Jika menggunakan VS Code:

1. Install extension **"Live Server"**
2. Right-click file `index.html`
3. Pilih **"Open with Live Server"**
4. Browser otomatis terbuka

---

## 🌐 Akses Aplikasi

Setelah server berjalan, buka browser dan akses:

```
http://localhost:8080
```

atau

```
http://127.0.0.1:8080
```

---

## 🧪 Test Console

Untuk membuka test console:

```
http://localhost:8080/test-app.html
```

---

## 🛑 Cara Menghentikan Server

### **Command Line:**
- Tekan `Ctrl + C` di terminal

### **Batch/PowerShell Script:**
- Tutup window terminal
- Atau tekan `Ctrl + C`

---

## ✅ Verifikasi Server Running

Buka terminal dan cek:

```powershell
# Windows
netstat -ano | findstr :8080

# Output jika server running:
# TCP    0.0.0.0:8080    0.0.0.0:0    LISTENING    [PID]
```

---

## 🐛 Troubleshooting

### **Problem 1: Port 8080 sudah digunakan**

**Error:**
```
Error: listen EADDRINUSE: address already in use :::8080
```

**Solution:**
```powershell
# Gunakan port lain
npx http-server -p 8081

# Atau kill process yang menggunakan port 8080
netstat -ano | findstr :8080
taskkill /PID [PID_NUMBER] /F
```

---

### **Problem 2: npx command not found**

**Solution:**
```powershell
# Install Node.js dari:
https://nodejs.org/

# Atau install http-server globally
npm install -g http-server

# Kemudian jalankan
http-server -p 8080
```

---

### **Problem 3: Browser tidak auto-open**

**Solution:**
```powershell
# Buka browser manual dan akses:
http://localhost:8080

# Atau gunakan flag -o:
npx http-server -p 8080 -o
```

---

## 📱 Akses dari Device Lain

Untuk akses dari smartphone/tablet di jaringan yang sama:

```powershell
# 1. Cari IP address komputer
ipconfig

# Cari IPv4 Address, contoh: 192.168.1.100

# 2. Start server dengan -a 0.0.0.0
npx http-server -p 8080 -a 0.0.0.0

# 3. Di device lain, buka:
http://192.168.1.100:8080
```

---

## 🎯 Status Saat Ini

✅ **Server sudah running di:**
```
http://localhost:8080
```

✅ **Browser sudah dibuka secara otomatis**

✅ **Siap digunakan!**

---

## 📝 Next Steps

1. ✅ Load audio files (drag & drop atau klik EJECT)
2. ✅ Test playback controls
3. ✅ Test equalizer (klik EQ button)
4. ✅ Test playlist (klik PL button)
5. ✅ Try keyboard shortcuts (Space, O, S, R)

---

## 🆘 Need Help?

Jika ada masalah:

1. Cek console di browser (F12)
2. Lihat terminal output untuk errors
3. Baca `START_HERE.md` untuk troubleshooting
4. Gunakan `test-app.html` untuk debugging

---

**Happy Listening!** 🎵🎧
