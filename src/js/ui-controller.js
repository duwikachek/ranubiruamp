/**
 * UIController - Comprehensive UI Interaction Engine
 * Connects AudioPlayer, Equalizer, and SpectrumVisualizer to the DOM
 * Clean Winamp-style skeuomorphic behavior
 */

class UIController {
  constructor(audioPlayer, equalizer) {
    this.audioPlayer = audioPlayer;
    this.equalizer = equalizer;
    this.spectrumVisualizer = null;
    
    // Time display mode: 'elapsed' or 'remaining'
    this.timeMode = 'elapsed';
    
    // Playlist selection tracking
    this.selectedIndices = new Set();
    
    // Active dragging tracking
    this.activeDrag = null;
    
    this.init();
  }
  
  init() {
    this.bindElements();
    this.bindEvents();
    this.setupAudioPlayerEvents();
    this.setupEqualizerEvents();
    this.setupFileInput();
    this.setupDragAndDrop();
    this.setupKeyboardShortcuts();
    this.setupModals();
    
    // Initialize Spectrum Visualizer
    if (this.audioPlayer) {
      this.spectrumVisualizer = new SpectrumVisualizer(this.audioPlayer, 'spectrum-analyzer');
    }
    
    // Initial UI state
    this.updateVolumeUI(this.audioPlayer ? this.audioPlayer.volume : 0.8);
    this.updateBalanceUI(this.audioPlayer ? this.audioPlayer.balance : 0);
    this.updateShuffleUI(this.audioPlayer ? this.audioPlayer.shuffle : false);
    this.updateRepeatUI(this.audioPlayer ? this.audioPlayer.repeat : 'off');
    this.updateEqualizerUI();
    this.updatePlaylistUI(this.audioPlayer ? this.audioPlayer.playlist : []);
    
    // Global mouseup / touchend for dragging
    document.addEventListener('mouseup', () => this.stopDragging());
    document.addEventListener('touchend', () => this.stopDragging());
    document.addEventListener('mousemove', (e) => this.handleDragging(e));
    document.addEventListener('touchmove', (e) => this.handleDragging(e), { passive: false });
    
    // Resume AudioContext on first user interaction
    const resumeAudio = () => {
      if (this.audioPlayer && this.audioPlayer.audioContext && this.audioPlayer.audioContext.state === 'suspended') {
        this.audioPlayer.audioContext.resume();
      }
      document.removeEventListener('click', resumeAudio);
      document.removeEventListener('keydown', resumeAudio);
    };
    document.addEventListener('click', resumeAudio, { once: true });
    document.addEventListener('keydown', resumeAudio, { once: true });
    
    // Offer demo track if playlist is empty
    if (this.audioPlayer && this.audioPlayer.playlist.length === 0) {
      this.loadDemoSynthTrack(false); // Load without auto-playing immediately
    }
  }
  
  /* ========================================================
     DOM Element Binding
     ======================================================== */
  bindElements() {
    // Transport Buttons - Main
    this.btnPlay = document.getElementById('btn-play');
    this.btnPause = document.getElementById('btn-pause');
    this.btnStop = document.getElementById('btn-stop');
    this.btnPrev = document.getElementById('btn-prev');
    this.btnNext = document.getElementById('btn-next');
    this.btnEject = document.getElementById('btn-eject');
    this.btnOpenFile = document.getElementById('btn-open-file');
    
    // Transport Buttons - Shade
    this.shadeBtnPlay = document.getElementById('shade-btn-play');
    this.shadeBtnPause = document.getElementById('shade-btn-pause');
    this.shadeBtnStop = document.getElementById('shade-btn-stop');
    this.shadeBtnPrev = document.getElementById('shade-btn-prev');
    this.shadeBtnNext = document.getElementById('shade-btn-next');
    
    // Modes
    this.btnShuffle = document.getElementById('btn-shuffle');
    this.btnRepeat = document.getElementById('btn-repeat');
    this.ledShuffle = document.getElementById('led-shuffle');
    this.ledRepeat = document.getElementById('led-repeat');
    this.repeatLabel = document.getElementById('repeat-label');
    
    // Time & Status Displays
    this.timeDisplayWrapper = document.getElementById('time-display-wrapper');
    this.timeDisplay = document.getElementById('time-display');
    this.shadeTimeDisplay = document.getElementById('shade-time-display');
    this.statusIcon = document.getElementById('status-icon');
    this.shadeStatusIcon = document.getElementById('shade-status-icon');
    
    // Track Info
    this.marqueeText = document.getElementById('marquee-text');
    this.displayBitrate = document.getElementById('display-bitrate');
    this.displaySampleRate = document.getElementById('display-samplerate');
    this.indicatorMono = document.getElementById('indicator-mono');
    this.indicatorStereo = document.getElementById('indicator-stereo');
    
    // Seek Bars
    this.seekBar = document.getElementById('seek-bar');
    this.seekProgress = document.getElementById('seek-progress');
    this.seekThumb = document.getElementById('seek-thumb');
    
    this.shadeSeekBar = document.getElementById('shade-seek-bar');
    this.shadeSeekProgress = document.getElementById('shade-seek-progress');
    this.shadeSeekThumb = document.getElementById('shade-seek-thumb');
    
    // Volume & Balance Sliders
    this.volumeBar = document.getElementById('volume-bar');
    this.volumeProgress = document.getElementById('volume-progress');
    this.volumeThumb = document.getElementById('volume-thumb');
    
    this.balanceBar = document.getElementById('balance-bar');
    this.balanceThumb = document.getElementById('balance-thumb');
    
    // Window Toggles
    this.btnToggleEq = document.getElementById('btn-toggle-eq');
    this.btnTogglePl = document.getElementById('btn-toggle-pl');
    this.ledEq = document.getElementById('led-eq');
    this.ledPl = document.getElementById('led-pl');
    
    // Playlist Elements
    this.playlistTracks = document.getElementById('playlist-tracks');
    this.playlistInfoTime = document.getElementById('playlist-info-time');
    this.shadePlTime = document.getElementById('shade-pl-time');
    this.plBtnAdd = document.getElementById('pl-btn-add');
    this.plBtnRem = document.getElementById('pl-btn-rem');
    this.plBtnSel = document.getElementById('pl-btn-sel');
    this.plBtnMisc = document.getElementById('pl-btn-misc');
    this.plBtnPlay = document.getElementById('pl-btn-play');
    this.plBtnPause = document.getElementById('pl-btn-pause');
    this.plBtnStop = document.getElementById('pl-btn-stop');
    this.shadePlBtnPlay = document.getElementById('shade-pl-btn-play');
    this.shadePlBtnPause = document.getElementById('shade-pl-btn-pause');
    this.shadePlBtnStop = document.getElementById('shade-pl-btn-stop');
    
    // Equalizer Elements
    this.eqBtnOn = document.getElementById('eq-btn-on');
    this.eqBtnAuto = document.getElementById('eq-btn-auto');
    this.eqBtnPresets = document.getElementById('eq-btn-presets');
    this.shadeEqBtnOn = document.getElementById('shade-eq-btn-on');
    this.shadeEqBtnAuto = document.getElementById('shade-eq-btn-auto');
    this.ledEqOn = document.getElementById('led-eq-on');
    this.ledEqAuto = document.getElementById('led-eq-auto');
    this.shadeLedEqOn = document.getElementById('shade-led-eq-on');
    this.shadeLedEqAuto = document.getElementById('shade-led-eq-auto');
    
    this.eqCurveLine = document.getElementById('eq-curve-line');
    this.eqCurveFill = document.getElementById('eq-curve-fill');
    
    this.eqPreampTrack = document.getElementById('eq-preamp-track');
    this.eqPreampThumb = document.getElementById('eq-preamp-thumb');
    
    // 10 Frequency Band Tracks & Thumbs
    this.eqBandTracks = [];
    this.eqBandThumbs = [];
    for (let i = 0; i < 10; i++) {
      this.eqBandTracks.push(document.getElementById(`eq-band-track-${i}`));
      this.eqBandThumbs.push(document.getElementById(`eq-band-thumb-${i}`));
    }
  }
  
  /* ========================================================
     Event Binding
     ======================================================== */
  bindEvents() {
    // Helper for safe click binding
    const onClick = (el, fn) => {
      if (el) el.addEventListener('click', fn);
    };
    
    // Playback controls (Main)
    onClick(this.btnPlay, () => this.audioPlayer.play());
    onClick(this.btnPause, () => this.audioPlayer.pause());
    onClick(this.btnStop, () => this.audioPlayer.stop());
    onClick(this.btnPrev, () => this.audioPlayer.previous());
    onClick(this.btnNext, () => this.audioPlayer.next());
    onClick(this.btnEject, () => this.openFileDialog());
    onClick(this.btnOpenFile, () => this.openFileDialog());
    
    // Playback controls (Shade)
    onClick(this.shadeBtnPlay, () => this.audioPlayer.play());
    onClick(this.shadeBtnPause, () => this.audioPlayer.pause());
    onClick(this.shadeBtnStop, () => this.audioPlayer.stop());
    onClick(this.shadeBtnPrev, () => this.audioPlayer.previous());
    onClick(this.shadeBtnNext, () => this.audioPlayer.next());
    
    // Playback controls (Playlist footer & shade)
    onClick(this.plBtnPlay, () => this.audioPlayer.play());
    onClick(this.plBtnPause, () => this.audioPlayer.pause());
    onClick(this.plBtnStop, () => this.audioPlayer.stop());
    onClick(this.shadePlBtnPlay, () => this.audioPlayer.play());
    onClick(this.shadePlBtnPause, () => this.audioPlayer.pause());
    onClick(this.shadePlBtnStop, () => this.audioPlayer.stop());
    
    // Mode toggles
    onClick(this.btnShuffle, () => {
      this.audioPlayer.toggleShuffle();
      this.updateShuffleUI(this.audioPlayer.shuffle);
    });
    
    onClick(this.btnRepeat, () => {
      this.audioPlayer.toggleRepeat();
      this.updateRepeatUI(this.audioPlayer.repeat);
    });
    
    // Time display toggle (Elapsed vs Remaining)
    if (this.timeDisplayWrapper) {
      this.timeDisplayWrapper.addEventListener('click', () => {
        this.timeMode = this.timeMode === 'elapsed' ? 'remaining' : 'elapsed';
        this.updateTimeDisplay(this.audioPlayer.getCurrentTime(), this.audioPlayer.getDuration());
      });
    }
    
    // Playlist Action buttons
    onClick(this.plBtnAdd, () => this.openFileDialog());
    onClick(this.plBtnRem, () => this.removeSelectedTracks());
    onClick(this.plBtnSel, () => this.toggleSelectAll());
    onClick(this.plBtnMisc, () => this.openMiscModal());
    
    // Sliders: Seek Bars (Horizontal)
    this.setupHorizontalSlider(this.seekBar, (percent) => {
      this.audioPlayer.seekPercent(percent);
    });
    
    this.setupHorizontalSlider(this.shadeSeekBar, (percent) => {
      this.audioPlayer.seekPercent(percent);
    });
    
    // Sliders: Volume (Horizontal: 0 to 100%)
    this.setupHorizontalSlider(this.volumeBar, (percent) => {
      const volume = Math.max(0, Math.min(1, percent / 100));
      this.audioPlayer.setVolume(volume);
      this.updateVolumeUI(volume);
    });
    
    // Sliders: Balance (Horizontal: -1 to +1)
    this.setupHorizontalSlider(this.balanceBar, (percent) => {
      // 0% is Left (-1), 50% is Center (0), 100% is Right (+1)
      const balance = (percent / 50) - 1;
      this.audioPlayer.setBalance(balance);
      this.updateBalanceUI(balance);
    });
    
    // Sliders: Equalizer Preamp (Vertical: +12 to -12 dB)
    this.setupVerticalSlider(this.eqPreampTrack, this.eqPreampThumb, (gain) => {
      if (this.equalizer) {
        this.equalizer.setPreampGain(gain);
        this.updateEqCurve();
      }
    });
    
    // Sliders: 10 EQ Frequency Bands (Vertical: +12 to -12 dB)
    this.eqBandTracks.forEach((track, index) => {
      const thumb = this.eqBandThumbs[index];
      this.setupVerticalSlider(track, thumb, (gain) => {
        if (this.equalizer) {
          this.equalizer.setBandGain(index, gain);
          this.updateEqCurve();
        }
      });
    });
    
    // Equalizer Toggle Buttons
    const toggleEq = () => {
      if (this.equalizer) {
        this.equalizer.toggle();
        this.updateEqualizerUI();
      }
    };
    onClick(this.eqBtnOn, toggleEq);
    onClick(this.shadeEqBtnOn, toggleEq);
    
    const toggleAuto = () => {
      if (this.equalizer) {
        this.equalizer.toggleAutoEQ();
        this.updateEqualizerUI();
      }
    };
    onClick(this.eqBtnAuto, toggleAuto);
    onClick(this.shadeEqBtnAuto, toggleAuto);
    
    onClick(this.eqBtnPresets, () => this.openPresetsModal());
  }
  
  /* ========================================================
     Slider Drag Handling (Reusable & Mobile-Friendly)
     ======================================================== */
  setupHorizontalSlider(barElement, callback) {
    if (!barElement) return;
    
    const computePercent = (e) => {
      const rect = barElement.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const offsetX = clientX - rect.left;
      return Math.max(0, Math.min(100, (offsetX / rect.width) * 100));
    };
    
    const startDrag = (e) => {
      this.activeDrag = {
        type: 'horizontal',
        element: barElement,
        callback: callback,
        compute: computePercent
      };
      callback(computePercent(e));
      e.preventDefault();
    };
    
    barElement.addEventListener('mousedown', startDrag);
    barElement.addEventListener('touchstart', startDrag, { passive: false });
  }
  
  setupVerticalSlider(trackElement, thumbElement, callback) {
    if (!trackElement) return;
    
    // Height is 128px (h-32). Top is +12 dB, Bottom is -12 dB. Center (56px) is 0 dB.
    const computeGain = (e) => {
      const rect = trackElement.getBoundingClientRect();
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      const offsetY = clientY - rect.top;
      // Fraction from top (0 = top = +12dB, 1 = bottom = -12dB)
      const fraction = Math.max(0, Math.min(1, offsetY / rect.height));
      const gain = Math.round((1 - fraction * 2) * 12);
      return Math.max(-12, Math.min(12, gain));
    };
    
    const startDrag = (e) => {
      this.activeDrag = {
        type: 'vertical',
        element: trackElement,
        thumb: thumbElement,
        callback: callback,
        compute: computeGain
      };
      callback(computeGain(e));
      e.preventDefault();
    };
    
    trackElement.addEventListener('mousedown', startDrag);
    trackElement.addEventListener('touchstart', startDrag, { passive: false });
  }
  
  handleDragging(e) {
    if (!this.activeDrag) return;
    const value = this.activeDrag.compute(e);
    this.activeDrag.callback(value);
    e.preventDefault();
  }
  
  stopDragging() {
    this.activeDrag = null;
  }
  
  /* ========================================================
     Audio Player Event Listeners
     ======================================================== */
  setupAudioPlayerEvents() {
    document.addEventListener('audioplayer:playStateChanged', (e) => {
      this.updatePlayState(e.detail.isPlaying);
    });
    
    document.addEventListener('audioplayer:timeUpdate', (e) => {
      this.updateTimeDisplay(e.detail.currentTime, e.detail.duration);
      this.updateSeekBar(e.detail.progress);
    });
    
    document.addEventListener('audioplayer:trackLoaded', (e) => {
      this.updateTrackInfo(e.detail.track);
      this.renderPlaylist();
    });
    
    document.addEventListener('audioplayer:playlistUpdated', () => {
      this.renderPlaylist();
      this.updatePlaylistStats();
    });
    
    document.addEventListener('audioplayer:volumeChanged', (e) => {
      this.updateVolumeUI(e.detail.volume);
    });
    
    document.addEventListener('audioplayer:balanceChanged', (e) => {
      this.updateBalanceUI(e.detail.balance);
    });
    
    document.addEventListener('audioplayer:shuffleChanged', (e) => {
      this.updateShuffleUI(e.detail.shuffle);
    });
    
    document.addEventListener('audioplayer:repeatChanged', (e) => {
      this.updateRepeatUI(e.detail.repeat);
    });
  }
  
  setupEqualizerEvents() {
    document.addEventListener('equalizer:bandChanged', () => {
      this.updateEqualizerUI();
    });
    
    document.addEventListener('equalizer:preampChanged', () => {
      this.updateEqualizerUI();
    });
    
    document.addEventListener('equalizer:presetApplied', () => {
      this.updateEqualizerUI();
    });
    
    document.addEventListener('equalizer:toggled', () => {
      this.updateEqualizerUI();
    });
  }
  
  /* ========================================================
     File Input & Drag & Drop Handling
     ======================================================== */
  setupFileInput() {
    this.fileInput = document.createElement('input');
    this.fileInput.type = 'file';
    this.fileInput.accept = 'audio/*, .mp3, .wav, .ogg, .aac, .flac, .m4a';
    this.fileInput.multiple = true;
    this.fileInput.style.display = 'none';
    document.body.appendChild(this.fileInput);
    
    this.fileInput.addEventListener('change', (e) => {
      const files = Array.from(e.target.files);
      if (files.length > 0) {
        this.loadAudioFiles(files);
      }
      this.fileInput.value = ''; // Reset for re-selection
    });
  }
  
  openFileDialog() {
    if (this.fileInput) {
      this.fileInput.click();
    }
  }
  
  setupDragAndDrop() {
    window.addEventListener('dragover', (e) => e.preventDefault());
    window.addEventListener('drop', (e) => {
      e.preventDefault();
      if (e.dataTransfer && e.dataTransfer.files.length > 0) {
        const audioFiles = Array.from(e.dataTransfer.files).filter(file => {
          return file.type.startsWith('audio/') || /\.(mp3|wav|ogg|aac|flac|m4a)$/i.test(file.name);
        });
        if (audioFiles.length > 0) {
          this.loadAudioFiles(audioFiles);
        }
      }
    });
  }
  
  loadAudioFiles(files) {
    const tracks = files.map((file, idx) => {
      const title = file.name.replace(/\.[^/.]+$/, '');
      return {
        id: Date.now() + idx + Math.random(),
        title: title,
        artist: 'Local File',
        duration: 0,
        url: URL.createObjectURL(file),
        file: file
      };
    });
    
    const wasEmpty = this.audioPlayer.playlist.length === 0;
    this.audioPlayer.addToPlaylist(tracks);
    
    // Probe duration in background for each track
    tracks.forEach((track) => {
      const tempAudio = new Audio();
      tempAudio.src = track.url;
      tempAudio.addEventListener('loadedmetadata', () => {
        track.duration = tempAudio.duration;
        this.renderPlaylist();
        this.updatePlaylistStats();
      });
    });
    
    if (wasEmpty) {
      this.audioPlayer.play();
    }
  }
  
  /* ========================================================
     Keyboard Shortcuts
     ======================================================== */
  setupKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      
      switch (e.key.toLowerCase()) {
        case ' ':
        case 'k':
          e.preventDefault();
          this.audioPlayer.togglePlayPause();
          break;
        case 'arrowright':
          e.preventDefault();
          if (e.shiftKey) {
            this.audioPlayer.next();
          } else {
            this.audioPlayer.seek(this.audioPlayer.getCurrentTime() + 5);
          }
          break;
        case 'arrowleft':
          e.preventDefault();
          if (e.shiftKey) {
            this.audioPlayer.previous();
          } else {
            this.audioPlayer.seek(this.audioPlayer.getCurrentTime() - 5);
          }
          break;
        case 'arrowup':
          e.preventDefault();
          this.audioPlayer.setVolume(Math.min(1, this.audioPlayer.volume + 0.05));
          break;
        case 'arrowdown':
          e.preventDefault();
          this.audioPlayer.setVolume(Math.max(0, this.audioPlayer.volume - 0.05));
          break;
        case 's':
          e.preventDefault();
          this.audioPlayer.toggleShuffle();
          break;
        case 'r':
          e.preventDefault();
          this.audioPlayer.toggleRepeat();
          break;
        case 'o':
          e.preventDefault();
          this.openFileDialog();
          break;
      }
    });
  }
  
  /* ========================================================
     Modals: Presets & MISC
     ======================================================== */
  setupModals() {
    // Preset Modal
    this.modalPresets = document.getElementById('modal-presets');
    this.closeModalPresets = document.getElementById('close-modal-presets');
    this.presetsList = document.getElementById('presets-list');
    
    if (this.closeModalPresets) {
      this.closeModalPresets.addEventListener('click', () => {
        this.modalPresets.classList.add('hidden');
      });
    }
    
    // MISC Modal
    this.modalMisc = document.getElementById('modal-misc');
    this.closeModalMisc = document.getElementById('close-modal-misc');
    
    if (this.closeModalMisc) {
      this.closeModalMisc.addEventListener('click', () => {
        this.modalMisc.classList.add('hidden');
      });
    }
    
    // MISC action items
    if (this.modalMisc) {
      this.modalMisc.querySelectorAll('[data-misc-action]').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const action = btn.dataset.miscAction;
          this.handleMiscAction(action);
          this.modalMisc.classList.add('hidden');
        });
      });
    }
  }
  
  openPresetsModal() {
    if (!this.modalPresets || !this.equalizer) return;
    
    const presets = this.equalizer.getPresets();
    this.presetsList.innerHTML = presets.map(name => `
      <div class="px-2 py-1.5 cursor-pointer rounded flex justify-between items-center ${this.equalizer.currentPreset === name ? 'bg-[#253974] text-white font-bold' : 'hover:bg-[#1a2b4c] text-neonGreen hover:text-white'}" data-preset-name="${name}">
        <span>${name}</span>
        <span class="text-[8px] text-gray-400 font-normal">Select</span>
      </div>
    `).join('') + `
      <div class="border-t border-gray-800 my-1"></div>
      <div class="px-2 py-1.5 cursor-pointer rounded hover:bg-yellow-950/60 text-amberGold flex justify-between items-center" data-preset-name="__RESET__">
        <span>Reset to 0 dB (Flat)</span>
        <span class="text-[8px] font-normal">Reset</span>
      </div>
    `;
    
    this.presetsList.querySelectorAll('[data-preset-name]').forEach(item => {
      item.addEventListener('click', () => {
        const name = item.dataset.presetName;
        if (name === '__RESET__') {
          this.equalizer.reset();
        } else {
          this.equalizer.applyPreset(name);
        }
        this.updateEqualizerUI();
        this.modalPresets.classList.add('hidden');
      });
    });
    
    this.modalPresets.classList.remove('hidden');
  }
  
  openMiscModal() {
    if (this.modalMisc) {
      this.modalMisc.classList.remove('hidden');
    }
  }
  
  handleMiscAction(action) {
    switch (action) {
      case 'sort-name':
        this.audioPlayer.playlist.sort((a, b) => a.title.localeCompare(b.title));
        this.audioPlayer.dispatchEvent('playlistUpdated');
        break;
      case 'sort-duration':
        this.audioPlayer.playlist.sort((a, b) => a.duration - b.duration);
        this.audioPlayer.dispatchEvent('playlistUpdated');
        break;
      case 'shuffle':
        for (let i = this.audioPlayer.playlist.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [this.audioPlayer.playlist[i], this.audioPlayer.playlist[j]] = [this.audioPlayer.playlist[j], this.audioPlayer.playlist[i]];
        }
        this.audioPlayer.dispatchEvent('playlistUpdated');
        break;
      case 'load-demo':
        this.loadDemoSynthTrack(true);
        break;
      case 'clear':
        if (confirm('Clear all tracks from the playlist?')) {
          this.audioPlayer.clearPlaylist();
          this.selectedIndices.clear();
        }
        break;
    }
  }
  
  /* ========================================================
     UI Rendering & Updates
     ======================================================== */
  updatePlayState(isPlaying) {
    const playIcon = isPlaying ? '❚❚' : '▶';
    const statusText = isPlaying ? '▶' : (this.audioPlayer.isPaused ? '❚❚' : '■');
    
    if (this.statusIcon) this.statusIcon.textContent = statusText;
    if (this.shadeStatusIcon) this.shadeStatusIcon.textContent = statusText;
    
    // Highlight play buttons when playing
    [this.btnPlay, this.shadeBtnPlay, this.plBtnPlay, this.shadePlBtnPlay].forEach(btn => {
      if (btn) {
        if (isPlaying) {
          btn.classList.add('text-neonGreen', 'font-bold');
        } else {
          btn.classList.remove('font-bold');
        }
      }
    });
  }
  
  updateTimeDisplay(currentTime, duration) {
    let displayTime = currentTime;
    let prefix = '';
    
    if (this.timeMode === 'remaining' && duration > 0) {
      displayTime = Math.max(0, duration - currentTime);
      prefix = '-';
    }
    
    const formatted = prefix + AudioPlayer.formatTime(displayTime);
    if (this.timeDisplay) this.timeDisplay.textContent = formatted;
    if (this.shadeTimeDisplay) this.shadeTimeDisplay.textContent = formatted;
  }
  
  updateSeekBar(progress) {
    const percent = Math.max(0, Math.min(100, progress || 0));
    
    if (this.seekProgress) this.seekProgress.style.width = `${percent}%`;
    if (this.seekThumb) this.seekThumb.style.left = `calc(${percent}% - 5px)`;
    
    if (this.shadeSeekProgress) this.shadeSeekProgress.style.width = `${percent}%`;
    if (this.shadeSeekThumb) this.shadeSeekThumb.style.left = `calc(${percent}% - 4px)`;
  }
  
  updateVolumeUI(volume) {
    const percent = Math.max(0, Math.min(100, volume * 100));
    if (this.volumeProgress) this.volumeProgress.style.width = `${percent}%`;
    if (this.volumeThumb) this.volumeThumb.style.left = `calc(${percent}% - 4px)`;
  }
  
  updateBalanceUI(balance) {
    // balance is -1 to +1 -> percent 0 to 100
    const percent = Math.max(0, Math.min(100, ((balance + 1) / 2) * 100));
    if (this.balanceThumb) this.balanceThumb.style.left = `calc(${percent}% - 4px)`;
  }
  
  updateShuffleUI(shuffle) {
    if (this.ledShuffle) {
      this.ledShuffle.className = shuffle 
        ? 'w-2 h-2 rounded-full bg-neonGreen shadow-[0_0_3px_#00ff33]'
        : 'w-2 h-2 rounded-full bg-gray-600';
    }
  }
  
  updateRepeatUI(repeat) {
    if (this.ledRepeat) {
      this.ledRepeat.className = (repeat !== 'off')
        ? 'w-2 h-2 rounded-full bg-neonGreen shadow-[0_0_3px_#00ff33]'
        : 'w-2 h-2 rounded-full bg-gray-600';
    }
    if (this.repeatLabel) {
      this.repeatLabel.textContent = repeat === 'one' ? 'REP 1' : 'REPEAT';
    }
  }
  
  updateTrackInfo(track) {
    if (!track) return;
    
    const trackIndex = (this.audioPlayer.currentIndex + 1);
    const durationStr = track.duration ? `(${AudioPlayer.formatTime(track.duration)})` : '';
    const fullText = `${trackIndex}. ${track.title} ${durationStr}  ***  192 kbps 44.1 kHz  ***  RanubiruAmp v1.0  ***  `;
    
    if (this.marqueeText) {
      const spans = this.marqueeText.querySelectorAll('span');
      spans.forEach(s => s.textContent = fullText);
    }
    
    if (this.displayBitrate) this.displayBitrate.textContent = '192';
    if (this.displaySampleRate) this.displaySampleRate.textContent = '44';
  }
  
  /* ========================================================
     Playlist Rendering & Operations
     ======================================================== */
  updatePlaylistUI(playlist) {
    this.renderPlaylist();
    this.updatePlaylistStats();
  }
  
  renderPlaylist() {
    if (!this.playlistTracks) return;
    
    const playlist = this.audioPlayer.playlist;
    const currentIndex = this.audioPlayer.currentIndex;
    
    if (playlist.length === 0) {
      this.playlistTracks.innerHTML = `
        <div class="text-center py-10 font-mono text-gray-500">
          <p class="text-neonGreen text-[11px] font-bold mb-1">*** PLAYLIST KOSONG ***</p>
          <p class="text-[9px]">Klik [+ ADD] atau drag file audio ke sini</p>
          <button class="mt-3 px-3 py-1 bg-[#252535] text-[9px] text-amberGold bevel-raised hover:bg-[#323246]" id="btn-empty-load-demo">
            Muat Contoh Audio Demo 🎵
          </button>
        </div>
      `;
      const demoBtn = document.getElementById('btn-empty-load-demo');
      if (demoBtn) {
        demoBtn.addEventListener('click', () => this.loadDemoSynthTrack(true));
      }
      return;
    }
    
    this.playlistTracks.innerHTML = playlist.map((track, index) => {
      const isCurrent = index === currentIndex;
      const isSelected = this.selectedIndices.has(index);
      
      let rowClass = 'hover:bg-[#1a2b4c] text-neonGreen';
      if (isCurrent) {
        rowClass = 'bg-[#253974] text-white font-bold border-l-2 border-neonGreen';
      } else if (isSelected) {
        rowClass = 'bg-[#182845] text-neonYellow border-l-2 border-neonYellow';
      }
      
      return `
        <div class="flex justify-between items-center px-1.5 py-0.5 cursor-pointer rounded-sm ${rowClass}" data-track-index="${index}">
          <span class="truncate pr-2">${isCurrent ? '▶ ' : ''}${index + 1}. ${track.title}</span>
          <span class="flex-shrink-0 font-mono text-[9px]">${AudioPlayer.formatTime(track.duration)}</span>
        </div>
      `;
    }).join('');
    
    // Bind click & multi-select
    this.playlistTracks.querySelectorAll('[data-track-index]').forEach(item => {
      const index = parseInt(item.dataset.trackIndex);
      
      item.addEventListener('click', (e) => {
        if (e.ctrlKey || e.metaKey) {
          if (this.selectedIndices.has(index)) {
            this.selectedIndices.delete(index);
          } else {
            this.selectedIndices.add(index);
          }
          this.renderPlaylist();
        } else {
          this.selectedIndices.clear();
          this.audioPlayer.jumpToTrack(index);
        }
      });
    });
  }
  
  updatePlaylistStats() {
    const playlist = this.audioPlayer.playlist;
    const totalDuration = playlist.reduce((sum, t) => sum + (t.duration || 0), 0);
    const count = playlist.length;
    
    const formattedTotal = this.formatFullTime(totalDuration);
    const currentTrackTime = AudioPlayer.formatTime(this.audioPlayer.getCurrentTime());
    
    if (this.playlistInfoTime) {
      this.playlistInfoTime.textContent = `${currentTrackTime} / ${formattedTotal}`;
    }
    
    if (this.shadePlTime) {
      this.shadePlTime.textContent = `${count} tracks [${AudioPlayer.formatTime(totalDuration)}]`;
    }
  }
  
  formatFullTime(seconds) {
    if (isNaN(seconds) || seconds <= 0) return '0:00:00';
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);
    return `${hrs}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }
  
  removeSelectedTracks() {
    if (this.selectedIndices.size === 0) {
      // Remove current track
      if (this.audioPlayer.playlist.length > 0) {
        this.audioPlayer.removeFromPlaylist(this.audioPlayer.currentIndex);
      }
      return;
    }
    
    const indices = Array.from(this.selectedIndices).sort((a, b) => b - a);
    indices.forEach(idx => this.audioPlayer.removeFromPlaylist(idx));
    this.selectedIndices.clear();
  }
  
  toggleSelectAll() {
    if (this.selectedIndices.size === this.audioPlayer.playlist.length) {
      this.selectedIndices.clear();
    } else {
      this.audioPlayer.playlist.forEach((_, idx) => this.selectedIndices.add(idx));
    }
    this.renderPlaylist();
  }
  
  /* ========================================================
     Equalizer UI Updates & Curve Visualization
     ======================================================== */
  updateEqualizerUI() {
    if (!this.equalizer) return;
    
    const isEnabled = this.equalizer.enabled;
    const isAuto = this.equalizer.autoEQ;
    
    // Update LEDs
    const activeLedClass = 'w-2 h-2 rounded-full bg-neonGreen shadow-[0_0_4px_#00ff33]';
    const offLedClass = 'w-2 h-2 rounded-full bg-gray-600';
    
    if (this.ledEqOn) this.ledEqOn.className = isEnabled ? activeLedClass : offLedClass;
    if (this.shadeLedEqOn) this.shadeLedEqOn.className = isEnabled ? activeLedClass : offLedClass;
    if (this.ledEqAuto) this.ledEqAuto.className = isAuto ? activeLedClass : offLedClass;
    if (this.shadeLedEqAuto) this.shadeLedEqAuto.className = isAuto ? activeLedClass : offLedClass;
    
    // Update Preamp Thumb: Height is 128px, center is 56px (+12 to -12 dB)
    if (this.eqPreampThumb) {
      const preampGain = this.equalizer.preampGain;
      const topPx = Math.round(56 - (preampGain / 12) * 50);
      this.eqPreampThumb.style.top = `${topPx}px`;
    }
    
    // Update 10 Bands
    this.equalizer.gains.forEach((gain, index) => {
      const thumb = this.eqBandThumbs[index];
      if (thumb) {
        const topPx = Math.round(56 - (gain / 12) * 50);
        thumb.style.top = `${topPx}px`;
      }
    });
    
    // Update Curve
    this.updateEqCurve();
  }
  
  updateEqCurve() {
    if (!this.eqCurveLine || !this.equalizer) return;
    
    // 10 bands mapped horizontally from x=10 to x=270, height 40px (center 20)
    const xs = [10, 36, 62, 88, 114, 140, 166, 192, 218, 250];
    const isEnabled = this.equalizer.enabled;
    const preampGain = isEnabled ? this.equalizer.preampGain : 0;
    
    const points = this.equalizer.gains.map((gain, idx) => {
      const effectiveGain = isEnabled ? (gain + preampGain * 0.3) : 0;
      // y: center=20. +12dB = 5, -12dB = 35
      const y = Math.round(20 - (effectiveGain / 12) * 15);
      const clampedY = Math.max(3, Math.min(37, y));
      return `${xs[idx]},${clampedY}`;
    });
    
    const polylinePoints = points.join(' ');
    this.eqCurveLine.setAttribute('points', polylinePoints);
    this.eqCurveLine.style.opacity = isEnabled ? '0.85' : '0.25';
    
    if (this.eqCurveFill) {
      const polygonPoints = `10,40 ${polylinePoints} 250,40`;
      this.eqCurveFill.setAttribute('points', polygonPoints);
      this.eqCurveFill.style.opacity = isEnabled ? '0.35' : '0.05';
    }
  }
  
  /* ========================================================
     Built-in Retro Chiptune Synth Track Generator
     (Zero external audio file needed for full demonstration)
     ======================================================== */
  loadDemoSynthTrack(autoPlay = true) {
    try {
      const sampleRate = 22050;
      const durationSeconds = 16;
      const totalSamples = sampleRate * durationSeconds;
      const buffer = new Float32Array(totalSamples);
      
      // Retro 90s chiptune / synth chords and melody
      const melody = [
        261.63, 293.66, 329.63, 392.00,  // C, D, E, G
        523.25, 392.00, 329.63, 293.66,
        220.00, 261.63, 329.63, 440.00,  // A, C, E, A
        392.00, 329.63, 293.66, 261.63
      ];
      
      const bassNotes = [130.81, 130.81, 110.00, 110.00, 87.31, 87.31, 98.00, 98.00];
      const tempo = 0.25; // 4 notes/sec
      
      for (let i = 0; i < totalSamples; i++) {
        const t = i / sampleRate;
        
        // Lead synth (pulse wave with envelope)
        const noteIdx = Math.floor(t / tempo) % melody.length;
        const freq = melody[noteIdx];
        const phase = (t * freq) % 1;
        const pulse = phase < 0.4 ? 0.2 : -0.2;
        const env = Math.max(0, 1 - ((t % tempo) / tempo) * 0.7);
        
        // Bass (sub square)
        const bassIdx = Math.floor(t / (tempo * 2)) % bassNotes.length;
        const bassFreq = bassNotes[bassIdx];
        const bassPhase = (t * bassFreq) % 1;
        const bass = (bassPhase < 0.5 ? 0.15 : -0.15);
        
        // Hi-hat noise burst every beat
        let hihat = 0;
        const beatTime = t % 0.5;
        if (beatTime < 0.05) {
          hihat = (Math.random() * 2 - 1) * 0.08 * (1 - beatTime / 0.05);
        }
        
        buffer[i] = (pulse * env + bass + hihat) * 0.7;
      }
      
      const wavBlob = this.float32ToWavBlob(buffer, sampleRate);
      const demoTrack = {
        id: 'retro-synth-demo',
        title: 'Retro Chiptune - 90s Cyber Dreams',
        artist: 'RanubiruAmp Synth',
        duration: durationSeconds,
        url: URL.createObjectURL(wavBlob)
      };
      
      this.audioPlayer.addToPlaylist(demoTrack);
      this.renderPlaylist();
      this.updatePlaylistStats();
      
      if (autoPlay) {
        this.audioPlayer.jumpToTrack(this.audioPlayer.playlist.length - 1);
      }
    } catch (err) {
      console.warn('Could not generate synth demo track:', err);
    }
  }
  
  float32ToWavBlob(samples, sampleRate) {
    const buffer = new ArrayBuffer(44 + samples.length * 2);
    const view = new DataView(buffer);
    
    // RIFF chunk
    const writeString = (view, offset, string) => {
      for (let i = 0; i < string.length; i++) {
        view.setUint8(offset + i, string.charCodeAt(i));
      }
    };
    
    writeString(view, 0, 'RIFF');
    view.setUint32(4, 36 + samples.length * 2, true);
    writeString(view, 8, 'WAVE');
    writeString(view, 12, 'fmt ');
    view.setUint32(16, 16, true); // SubChunk1Size (PCM = 16)
    view.setUint16(20, 1, true);  // AudioFormat (PCM = 1)
    view.setUint16(22, 1, true);  // NumChannels (Mono = 1)
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true); // ByteRate
    view.setUint16(32, 2, true);  // BlockAlign
    view.setUint16(34, 16, true); // BitsPerSample
    writeString(view, 36, 'data');
    view.setUint32(40, samples.length * 2, true);
    
    // Float32 to 16-bit PCM
    let offset = 44;
    for (let i = 0; i < samples.length; i++, offset += 2) {
      const s = Math.max(-1, Math.min(1, samples[i]));
      view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7FFF, true);
    }
    
    return new Blob([view], { type: 'audio/wav' });
  }
}

// Global Export
window.UIController = UIController;
