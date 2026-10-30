# Changelog

All notable changes to RetroAmp will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-10-19

### Added
- 🎵 **Core Audio Player**
  - HTML5 Audio API playback
  - Play, Pause, Stop, Next, Previous controls
  - Seek functionality with progress bar
  - Volume control (0-100%)
  - Balance control (L-R)
  - Shuffle mode
  - Repeat modes (Off, All, One)
  - Time display with MM:SS format
  
- 📊 **Spectrum Visualizer**
  - Real-time 14-band frequency analyzer
  - Peak hold indicators
  - Smooth animation with fall effect
  - Color gradient (Green → Yellow → Red)
  - Demo mode when no audio playing
  
- 🎚️ **10-Band Graphic Equalizer**
  - Frequencies: 60, 170, 310, 600, 1K, 3K, 6K, 12K, 14K, 16K Hz
  - ±12 dB range per band
  - Preamp control
  - Web Audio API BiquadFilter implementation
  - Frequency response curve visualization
  - Built-in presets:
    - Flat
    - Rock
    - Pop
    - Jazz
    - Classical
    - Bass Boost
    - Treble Boost
    - Vocal
    - Electronic
    - Latin
  - Custom preset save/load
  - Toggle ON/OFF
  - Auto EQ mode
  
- 📋 **Playlist Management**
  - Add/remove tracks
  - Jump to specific track
  - Display track number, title, duration
  - Highlight currently playing track
  - Total playlist duration
  - Playlist item click to play
  
- 🪟 **Window Management**
  - Three modular windows: Main Player, Playlist, Equalizer
  - Shade mode (minimize to horizontal bar)
  - Show/hide individual windows
  - Window state persistence
  - Classic bevel styling
  - Gradient titlebars
  
- ⌨️ **Keyboard Shortcuts**
  - Space/K: Play/Pause
  - →: Seek forward 5s
  - ←: Seek backward 5s
  - Shift+→: Next track
  - Shift+←: Previous track
  - ↑: Volume up
  - ↓: Volume down
  - S: Toggle shuffle
  - R: Toggle repeat
  - O: Open file dialog
  
- 💾 **Settings Persistence**
  - LocalStorage integration
  - Save/restore volume
  - Save/restore balance
  - Save/restore shuffle state
  - Save/restore repeat mode
  - Save/restore EQ settings
  - Save/restore window visibility
  
- 🎨 **UI/UX Features**
  - Retro Winamp-inspired design
  - LCD green glow text effect
  - Marquee scrolling track info
  - Bevel raised/inset styling
  - Custom scrollbar styling
  - Responsive layout (mobile-friendly)
  - Dark theme with neon accents
  
- 📁 **File Loading**
  - File dialog (single/multiple files)
  - Drag & drop support
  - Format support: MP3, WAV, OGG, AAC, FLAC
  
- 🔧 **Developer Features**
  - Modular JavaScript architecture
  - Event-driven design
  - Custom event system
  - No external dependencies (except Tailwind CSS CDN)
  - Clean, documented code
  - Easy to extend

### Technical Details
- Pure Vanilla JavaScript (ES6+)
- HTML5 Audio API
- Web Audio API for EQ and spectrum
- Tailwind CSS 3.x
- No build process required
- Works offline
- Browser-based, no server needed

### Browser Support
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Opera 76+

### Known Limitations
- FLAC support varies by browser
- No M3U/PLS playlist import/export yet
- No gapless playback yet
- No cover art display yet
- Single instance only (no multiple tabs sync)

## [Unreleased]

### Planned for v1.1
- [ ] M3U/M3U8 playlist import/export
- [ ] PLS playlist support
- [ ] Playlist search/filter
- [ ] Playlist sorting (by name, duration, date)
- [ ] Cover art display from ID3 tags
- [ ] Mini player mode
- [ ] Keyboard media keys support
- [ ] Volume fade in/out

### Planned for v1.2
- [ ] Gapless playback
- [ ] Crossfade transitions
- [ ] ID3 tag editor
- [ ] Multiple skin support
- [ ] Theme customization
- [ ] Context menu (right-click)
- [ ] Playlist folders/categories

### Future Ideas
- [ ] Backend API integration
- [ ] Cloud sync
- [ ] User accounts
- [ ] Streaming radio (Shoutcast/Icecast)
- [ ] Lyrics display
- [ ] Desktop app (Electron)
- [ ] Mobile app (React Native/Flutter)
- [ ] Plugin system
- [ ] Visualizer plugins
- [ ] Audio effects (reverb, echo, etc.)
- [ ] Last.fm scrobbling
- [ ] Discord Rich Presence

---

## Version History

- **v1.0.0** (2026-10-19) - Initial Release ✨
