# 🧪 Testing Guide - RetroAmp

Panduan lengkap untuk testing RetroAmp Music Player.

## 📋 Pre-Testing Checklist

- [ ] Browser modern terinstal (Chrome 90+, Firefox 88+, Safari 14+)
- [ ] Ada sample audio files (MP3, WAV, OGG, dll)
- [ ] JavaScript enabled di browser
- [ ] LocalStorage enabled (not in private/incognito mode)

## 🎯 Test Scenarios

### 1. Initial Load Test

**Objective**: Verify app loads correctly

**Steps**:
1. Open `index.html` in browser
2. Check browser console (F12) for errors
3. Verify all 3 windows visible (Main, Playlist, Equalizer hidden)
4. Check UI elements render correctly

**Expected Results**:
- ✅ No console errors
- ✅ Main player visible
- ✅ All buttons clickable
- ✅ Time display shows "00:00"
- ✅ Spectrum analyzer shows demo animation

---

### 2. File Loading Test

#### Test 2A: Single File Upload

**Steps**:
1. Click **⏏ EJECT** button
2. Select one MP3 file
3. Click Open

**Expected Results**:
- ✅ File loads successfully
- ✅ Playlist shows the file
- ✅ Track info displays in marquee
- ✅ Audio auto-plays

#### Test 2B: Multiple Files Upload

**Steps**:
1. Click **⏏ EJECT** button
2. Select multiple audio files (Ctrl+Click)
3. Click Open

**Expected Results**:
- ✅ All files added to playlist
- ✅ First track auto-plays
- ✅ Playlist shows all tracks with numbers and durations

#### Test 2C: Drag & Drop

**Steps**:
1. Open file explorer
2. Select audio files
3. Drag to browser window
4. Drop

**Expected Results**:
- ✅ Files added to playlist
- ✅ If playlist was empty, first track plays
- ✅ If playlist had tracks, new tracks appended

---

### 3. Playback Controls Test

#### Test 3A: Play/Pause

**Steps**:
1. Load audio file
2. Click **▶ Play** button
3. Wait 3 seconds
4. Click **❚❚ Pause** button
5. Click **▶ Play** again

**Expected Results**:
- ✅ Audio starts playing
- ✅ Time display updates
- ✅ Spectrum bars animate
- ✅ Audio pauses at current position
- ✅ Resume from paused position

#### Test 3B: Stop

**Steps**:
1. Play audio
2. Wait 5 seconds
3. Click **■ Stop** button
4. Click **▶ Play** button

**Expected Results**:
- ✅ Audio stops
- ✅ Time resets to 00:00
- ✅ Spectrum stops
- ✅ Audio starts from beginning

#### Test 3C: Next/Previous

**Steps**:
1. Load multiple tracks
2. Play first track
3. Click **▶| Next** button
4. Wait 2 seconds
5. Click **|◀ Previous** button

**Expected Results**:
- ✅ Jumps to next track
- ✅ Next track plays automatically
- ✅ Returns to previous track
- ✅ Track info updates in UI

---

### 4. Seek Functionality Test

**Steps**:
1. Play audio track
2. Click on seek bar at 50% position
3. Drag seek thumb to 75%
4. Click at 25% position

**Expected Results**:
- ✅ Audio jumps to clicked position
- ✅ Time display updates
- ✅ Drag adjusts position smoothly
- ✅ Audio continues playing from new position

---

### 5. Volume Control Test

**Steps**:
1. Play audio
2. Drag volume slider to 0% (mute)
3. Drag volume slider to 50%
4. Drag volume slider to 100%

**Expected Results**:
- ✅ Audio mutes at 0%
- ✅ Medium volume at 50%
- ✅ Full volume at 100%
- ✅ Volume bar reflects position
- ✅ Volume persists after reload

---

### 6. Balance Control Test

**Steps**:
1. Play audio (stereo track recommended)
2. Drag balance slider to left (0%)
3. Drag balance slider to center (50%)
4. Drag balance slider to right (100%)

**Expected Results**:
- ✅ Audio from left speaker only
- ✅ Audio from both speakers equally
- ✅ Audio from right speaker only
- ✅ Balance bar reflects position

---

### 7. Shuffle Mode Test

**Steps**:
1. Load 5+ tracks
2. Click **SHUFFLE** button (LED turns green)
3. Click **▶| Next** 5 times
4. Note track order

**Expected Results**:
- ✅ LED indicator turns green
- ✅ Tracks play in random order
- ✅ No immediate repeats
- ✅ Different from sequential order

---

### 8. Repeat Mode Test

#### Test 8A: Repeat Off

**Steps**:
1. Load 2 tracks
2. Ensure Repeat button LED is OFF (gray)
3. Play until end of playlist

**Expected Results**:
- ✅ Plays track 1
- ✅ Plays track 2
- ✅ Stops at end

#### Test 8B: Repeat All

**Steps**:
1. Click **🔁 REPEAT** button once (LED green)
2. Play until end of playlist

**Expected Results**:
- ✅ Plays all tracks
- ✅ Loops back to first track
- ✅ Continues indefinitely

#### Test 8C: Repeat One

**Steps**:
1. Click **🔁 REPEAT** button twice
2. Let track play to end

**Expected Results**:
- ✅ Same track repeats
- ✅ Never advances to next track

---

### 9. Equalizer Test

#### Test 9A: EQ Window Open/Close

**Steps**:
1. Click **EQ** button on main player
2. Verify EQ window appears
3. Click **×** button on EQ window

**Expected Results**:
- ✅ EQ window shows
- ✅ Shows 10 band sliders + preamp
- ✅ Window hides on close
- ✅ EQ button toggles visibility

#### Test 9B: Band Adjustment

**Steps**:
1. Open EQ window
2. Click **ON** button
3. Move 60Hz slider to +12 dB (top)
4. Move 16KHz slider to +12 dB (top)
5. Play bass-heavy track

**Expected Results**:
- ✅ ON LED turns green
- ✅ Sliders move smoothly
- ✅ Bass frequencies boosted (deeper sound)
- ✅ Treble frequencies boosted (brighter sound)
- ✅ Frequency curve updates

#### Test 9C: Presets

**Steps**:
1. Open EQ
2. Click **PRESETS** button
3. Select "Rock" preset
4. Select "Classical" preset
5. Select "Bass Boost" preset

**Expected Results**:
- ✅ Preset list appears
- ✅ All sliders adjust automatically
- ✅ Sound changes immediately
- ✅ Frequency curve reflects preset
- ✅ Settings persist after reload

#### Test 9D: Preamp

**Steps**:
1. Set all bands to 0 dB
2. Move PREAMP slider to +12 dB
3. Move PREAMP slider to -12 dB

**Expected Results**:
- ✅ Overall volume increases
- ✅ Overall volume decreases
- ✅ Relative frequency balance maintained

---

### 10. Playlist Test

#### Test 10A: Open/Close

**Steps**:
1. Click **PL** button
2. Verify playlist window appears
3. Click **×** button

**Expected Results**:
- ✅ Playlist window shows
- ✅ Shows track list
- ✅ Window hides on close

#### Test 10B: Track Selection

**Steps**:
1. Load 5 tracks
2. Open playlist
3. Click track #3
4. Click track #1

**Expected Results**:
- ✅ Jumps to track #3
- ✅ Track #3 highlighted
- ✅ Jumps to track #1
- ✅ Track #1 highlighted

#### Test 10C: Add Files

**Steps**:
1. Open playlist
2. Click **ADD** button
3. Select new files

**Expected Results**:
- ✅ File dialog opens
- ✅ New tracks added to list
- ✅ Total duration updates

#### Test 10D: Remove Track

**Steps**:
1. Select track in playlist
2. Click **REM** button

**Expected Results**:
- ✅ Track removed from list
- ✅ Other tracks renumber
- ✅ Total duration updates

---

### 11. Window Management Test

#### Test 11A: Shade Mode - Main Player

**Steps**:
1. Double-click main player titlebar
2. Observe window collapse
3. Double-click shade bar

**Expected Results**:
- ✅ Window collapses to horizontal bar
- ✅ Shows mini controls
- ✅ Shows mini time display
- ✅ Shows mini seek bar
- ✅ Restores to full window

#### Test 11B: Shade Mode - Playlist

**Steps**:
1. Open playlist
2. Click **_** button in titlebar
3. Verify shade bar appears
4. Click **▲** button to restore

**Expected Results**:
- ✅ Collapses to shade bar
- ✅ Shows track info
- ✅ Shows total tracks/duration
- ✅ Restores full window

#### Test 11C: Shade Mode - Equalizer

**Steps**:
1. Open EQ
2. Toggle shade mode
3. Verify mini frequency curve shows

**Expected Results**:
- ✅ Collapses to shade bar
- ✅ Shows ON/AUTO buttons
- ✅ Shows mini frequency curve
- ✅ Restores full window

---

### 12. Spectrum Visualizer Test

**Steps**:
1. Play music (varied frequency content)
2. Observe spectrum bars
3. Watch peak indicators
4. Pause music
5. Stop music

**Expected Results**:
- ✅ Bars animate in sync with music
- ✅ 14 bands visible
- ✅ Colors: green → yellow → red
- ✅ Peak caps hold and fall
- ✅ Animation continues on pause
- ✅ Demo mode when stopped

---

### 13. Keyboard Shortcuts Test

Test each shortcut:

| Key | Action | Expected Result |
|-----|--------|----------------|
| `Space` | Play/Pause | ✅ Toggles playback |
| `K` | Play/Pause | ✅ Toggles playback |
| `→` | Seek +5s | ✅ Jumps forward |
| `←` | Seek -5s | ✅ Jumps backward |
| `Shift+→` | Next | ✅ Next track |
| `Shift+←` | Previous | ✅ Previous track |
| `↑` | Volume Up | ✅ Increases 10% |
| `↓` | Volume Down | ✅ Decreases 10% |
| `S` | Shuffle | ✅ Toggles shuffle |
| `R` | Repeat | ✅ Cycles repeat |
| `O` | Open Files | ✅ File dialog |

---

### 14. Settings Persistence Test

**Steps**:
1. Set volume to 70%
2. Set balance to 30% right
3. Enable shuffle
4. Set repeat to All
5. Adjust EQ bands
6. Apply preset
7. Close browser
8. Reopen app

**Expected Results**:
- ✅ Volume restored to 70%
- ✅ Balance restored to 30% right
- ✅ Shuffle enabled
- ✅ Repeat All active
- ✅ EQ settings restored
- ✅ Preset applied

---

### 15. Cross-Browser Test

Test in each browser:

**Chrome**:
- [ ] All features work
- [ ] No console errors
- [ ] Smooth performance

**Firefox**:
- [ ] All features work
- [ ] No console errors
- [ ] Smooth performance

**Safari**:
- [ ] All features work
- [ ] No console errors
- [ ] Smooth performance

**Edge**:
- [ ] All features work
- [ ] No console errors
- [ ] Smooth performance

---

### 16. Format Support Test

Test each format:

| Format | Extension | Status |
|--------|-----------|--------|
| MP3 | .mp3 | [ ] ✅ Works |
| WAV | .wav | [ ] ✅ Works |
| OGG | .ogg | [ ] ✅ Works |
| AAC | .m4a | [ ] ✅ Works |
| FLAC | .flac | [ ] ⚠️ Browser dependent |

---

### 17. Error Handling Test

#### Test 17A: Corrupt File

**Steps**:
1. Try loading corrupted audio file
2. Observe behavior

**Expected Results**:
- ✅ Error logged to console
- ✅ Skips to next track (if available)
- ✅ App doesn't crash

#### Test 17B: Empty Playlist Play

**Steps**:
1. Clear playlist
2. Click Play button

**Expected Results**:
- ✅ Warning in console
- ✅ No error thrown
- ✅ Prompts to load files

---

### 18. Performance Test

**Steps**:
1. Load 100+ track playlist
2. Play music
3. Enable visualizer
4. Enable EQ
5. Open DevTools Performance tab
6. Record 30 seconds

**Expected Results**:
- ✅ Playlist scrolls smoothly
- ✅ < 5% CPU usage during playback
- ✅ < 50 MB memory usage
- ✅ 60 FPS animation
- ✅ No memory leaks

---

## 🐛 Bug Reporting Template

If you find a bug:

```markdown
### Bug Description
Brief description of the issue

### Steps to Reproduce
1. Step one
2. Step two
3. Step three

### Expected Behavior
What should happen

### Actual Behavior
What actually happens

### Environment
- Browser: Chrome 120
- OS: Windows 11
- RetroAmp Version: 1.0.0

### Screenshots
(if applicable)

### Console Errors
(paste console output)
```

---

## ✅ Test Summary Checklist

After completing all tests, check:

- [ ] All playback controls work
- [ ] Equalizer affects sound correctly
- [ ] Spectrum visualizer animates
- [ ] Playlist management works
- [ ] Keyboard shortcuts work
- [ ] Window management works
- [ ] Settings persist
- [ ] All formats supported load correctly
- [ ] Performance acceptable
- [ ] No console errors
- [ ] Cross-browser compatibility confirmed

---

## 📊 Test Results Template

```markdown
## Test Results - [Date]

**Tester**: [Name]
**Browser**: [Browser + Version]
**OS**: [Operating System]

### Summary
- Total Tests: 18
- Passed: X
- Failed: X
- Skipped: X

### Failed Tests
1. Test #X: [Brief description]
   - Issue: [What went wrong]
   - Severity: Critical/High/Medium/Low

### Notes
[Any additional observations]
```

---

**Happy Testing! 🧪**
