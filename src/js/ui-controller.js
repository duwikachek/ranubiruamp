/**
 * UIController - Manages all UI interactions and updates
 * Connects AudioPlayer with the DOM elements
 */

class UIController {
  constructor(audioPlayer, equalizer) {
    this.audioPlayer = audioPlayer;
    this.equalizer = equalizer;
    this.spectrumVisualizer = null;
    
    // UI Elements - Main Player
    this.playBtn = null;
    this.pauseBtn = null;
    this.stopBtn = null;
    this.prevBtn = null;
    this.nextBtn = null;
    this.ejectBtn = null;
    
    // Time & Seek
    this.timeDisplay = null;
    this.seekBar = null;
    this.seekThumb = null;
    this.isDraggingSeek = false;
    
    // Volume & Balance
    this.volumeBar = null;
    this.volumeThumb = null;
    this.balanceBar = null;
    this.balanceThumb = null;
    this.isDraggingVolume = false;
    this.isDraggingBalance = false;
    
    // Track Info
    this.marqueeText = null;
    this.bitrateDisplay = null;
    this.sampleRateDisplay = null;
    this.channelDisplay = null;
    
    // Shuffle & Repeat
    this.shuffleBtn = null;
    this.repeatBtn = null;
    
    // Window Controls
    this.eqToggleBtn = null;
    this.playlistToggleBtn = null;
    
    // Playlist
    this.playlistContainer = null;
    this.playlistItems = [];
    
    // Equalizer
    this.eqBandSliders = [];
    this.eqPreampSlider = null;
    this.eqOnBtn = null;
    this.eqAutoBtn = null;
    this.eqPresetBtn = null;
    
    this.init();
  }
  
  init() {
    this.bindElements();
    this.bindEvents();
    this.setupAudioPlayerEvents();
    
    // Initialize spectrum visualizer
    this.spectrumVisualizer = new SpectrumVisualizer(this.audioPlayer, 'spectrum-analyzer');
    
    // Set initial UI state
    this.updateVolumeUI(this.audioPlayer.volume);
    this.updateBalanceUI(this.audioPlayer.balance);
  }
  
  bindElements() {
    // Transport controls
    this.playBtn = document.querySelector('[aria-label="Play"]');
    this.pauseBtn = document.querySelector('[aria-label="Pause"]');
    this.stopBtn = document.querySelector('[aria-label="Stop"]');
    this.prevBtn = document.querySelector('[aria-label="Previous Track"], [aria-label="Previous"]');
    this.nextBtn = document.querySelector('[aria-label="Next Track"], [aria-label="Next"]');
    this.ejectBtn = document.querySelector('[aria-label="Open File"]');
    
    // Time displays (all elements with LCD time text)
    this.timeDisplays = document.querySelectorAll('.lcd-text.text-neonGreen');
    
    // Seek bars (all seek position bars)
    this.seekBars = document.querySelectorAll('.relative.w-full.bg-\\[\\#111116\\]');
    
    // Track info
    this.marqueeText = document.querySelector('.marquee-track');
    this.bitrateDisplay = document.querySelector('.text-neonGreen.font-bold'); // First one is bitrate
    
    // Shuffle & Repeat
    this.shuffleBtn = document.querySelector('[title="Shuffle"]');
    this.repeatBtn = document.querySelector('[title="Repeat"]');
    
    // Window toggles
    this.eqToggleBtn = document.querySelector('button:has(.text-\\[\\#cfcff0\\]):has-text("EQ")');
    this.playlistToggleBtn = document.querySelector('button:has(.text-\\[\\#cfcff0\\]):has-text("PL")');
    
    // Playlist
    this.playlistContainer = document.querySelector('[data-purpose="playlist-tracks"]');
  }
  
  bindEvents() {
    // Transport controls
    if (this.playBtn) {
      this.playBtn.addEventListener('click', () => this.audioPlayer.play());
    }
    
    if (this.pauseBtn) {
      this.pauseBtn.addEventListener('click', () => this.audioPlayer.pause());
    }
    
    if (this.stopBtn) {
      this.stopBtn.addEventListener('click', () => this.audioPlayer.stop());
    }
    
    if (this.prevBtn) {
      this.prevBtn.addEventListener('click', () => this.audioPlayer.previous());
    }
    
    if (this.nextBtn) {
      this.nextBtn.addEventListener('click', () => this.audioPlayer.next());
    }
    
    if (this.ejectBtn) {
      this.ejectBtn.addEventListener('click', () => this.openFileDialog());
    }
    
    // Shuffle & Repeat
    if (this.shuffleBtn) {
      this.shuffleBtn.addEventListener('click', () => this.toggleShuffle());
    }
    
    if (this.repeatBtn) {
      this.repeatBtn.addEventListener('click', () => this.toggleRepeat());
    }
    
    // Seek bars
    this.seekBars.forEach(seekBar => {
      this.bindSeekBar(seekBar);
    });
    
    // File input for loading audio
    this.setupFileInput();
    
    // Keyboard shortcuts
    this.setupKeyboardShortcuts();
  }
  
  bindSeekBar(seekBar) {
    const progressBar = seekBar.querySelector('div:first-child');
    const thumb = seekBar.querySelector('.bevel-thumb');
    
    if (!progressBar || !thumb) return;
    
    let isDragging = false;
    
    const updateSeek = (e) => {
      const rect = seekBar.getBoundingClientRect();
      const percent = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
      this.audioPlayer.seekPercent(percent);
    };
    
    thumb.addEventListener('mousedown', (e) => {
      isDragging = true;
      e.preventDefault();
    });
    
    seekBar.addEventListener('click', (e) => {
      if (e.target !== thumb) {
        updateSeek(e);
      }
    });
    
    document.addEventListener('mousemove', (e) => {
      if (isDragging) {
        updateSeek(e);
      }
    });
    
    document.addEventListener('mouseup', () => {
      isDragging = false;
    });
  }
  
  setupAudioPlayerEvents() {
    // Time update
    document.addEventListener('audioplayer:timeUpdate', (e) => {
      this.updateTimeDisplay(e.detail.currentTime, e.detail.duration);
      this.updateSeekBar(e.detail.progress);
    });
    
    // Track loaded
    document.addEventListener('audioplayer:trackLoaded', (e) => {
      this.updateTrackInfo(e.detail.track);
    });
    
    // Play state changed
    document.addEventListener('audioplayer:playStateChanged', (e) => {
      this.updatePlayState(e.detail.isPlaying);
    });
    
    // Playlist updated
    document.addEventListener('audioplayer:playlistUpdated', (e) => {
      this.updatePlaylistUI(e.detail.playlist);
    });
    
    // Metadata loaded
    document.addEventListener('audioplayer:metadataLoaded', (e) => {
      this.updateMetadata(e.detail.track);
    });
  }
  
  setupFileInput() {
    // Create hidden file input
    this.fileInput = document.createElement('input');
    this.fileInput.type = 'file';
    this.fileInput.accept = 'audio/*';
    this.fileInput.multiple = true;
    this.fileInput.style.display = 'none';
    document.body.appendChild(this.fileInput);
    
    this.fileInput.addEventListener('change', (e) => {
      const files = Array.from(e.target.files);
      this.loadFiles(files);
    });
    
    // Drag and drop support
    document.addEventListener('dragover', (e) => {
      e.preventDefault();
    });
    
    document.addEventListener('drop', (e) => {
      e.preventDefault();
      const files = Array.from(e.dataTransfer.files).filter(file => 
        file.type.startsWith('audio/')
      );
      if (files.length > 0) {
        this.loadFiles(files);
      }
    });
  }
  
  setupKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
      // Ignore if typing in input
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
        return;
      }
      
      switch(e.key.toLowerCase()) {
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
          this.audioPlayer.setVolume(this.audioPlayer.volume + 0.1);
          break;
        case 'arrowdown':
          e.preventDefault();
          this.audioPlayer.setVolume(this.audioPlayer.volume - 0.1);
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
  
  openFileDialog() {
    this.fileInput.click();
  }
  
  loadFiles(files) {
    const tracks = files.map((file, index) => ({
      id: Date.now() + index,
      title: file.name.replace(/\.[^/.]+$/, ''), // Remove extension
      artist: 'Unknown Artist',
      duration: 0,
      url: URL.createObjectURL(file),
      file: file
    }));
    
    if (this.audioPlayer.playlist.length === 0) {
      this.audioPlayer.setPlaylist(tracks);
      this.audioPlayer.play();
    } else {
      this.audioPlayer.addToPlaylist(tracks);
    }
  }
  
  updateTimeDisplay(currentTime, duration) {
    const current = AudioPlayer.formatTime(currentTime);
    const total = AudioPlayer.formatTime(duration);
    
    // Update all time displays
    this.timeDisplays.forEach(display => {
      // Check if it's showing total time or just current
      if (display.textContent.includes('/')) {
        display.textContent = `${current} / ${total}`;
      } else {
        display.textContent = current;
      }
    });
  }
  
  updateSeekBar(progress) {
    this.seekBars.forEach(seekBar => {
      const progressBar = seekBar.querySelector('div:first-child');
      const thumb = seekBar.querySelector('.bevel-thumb');
      
      if (progressBar) {
        progressBar.style.width = `${progress}%`;
      }
      
      if (thumb) {
        thumb.style.left = `${progress}%`;
      }
    });
  }
  
  updateTrackInfo(track) {
    if (!track) return;
    
    // Update marquee
    if (this.marqueeText) {
      const trackInfo = `${track.title}  ***  192 kbps 44.1 kHz  ***  RetroAmp v1.0  ***  `;
      const spans = this.marqueeText.querySelectorAll('span');
      spans.forEach(span => {
        span.textContent = trackInfo;
      });
    }
  }
  
  updateMetadata(track) {
    // Update bitrate, sample rate when metadata is available
    // This would require reading actual file metadata
  }
  
  updatePlayState(isPlaying) {
    // Update play button state
    const playIcon = isPlaying ? '❚❚' : '▶';
    
    // Could add active class to playing button
    if (this.playBtn) {
      this.playBtn.style.opacity = isPlaying ? '0.7' : '1';
    }
  }
  
  updatePlaylistUI(playlist) {
    if (!this.playlistContainer) return;
    
    const currentIndex = this.audioPlayer.currentIndex;
    
    this.playlistContainer.innerHTML = playlist.map((track, index) => `
      <div class="flex justify-between items-center ${index === currentIndex ? 'bg-[#253974] text-white font-bold border-l-2 border-neonGreen' : 'text-neonGreen hover:bg-[#1a2b4c]'} px-1.5 py-0.5 cursor-pointer rounded-sm"
           data-track-index="${index}">
        <span class="truncate pr-2">${index === currentIndex ? '▶ ' : ''}${index + 100}. ${track.title}</span>
        <span class="flex-shrink-0">${AudioPlayer.formatTime(track.duration)}</span>
      </div>
    `).join('');
    
    // Add click listeners
    const items = this.playlistContainer.querySelectorAll('[data-track-index]');
    items.forEach(item => {
      item.addEventListener('click', () => {
        const index = parseInt(item.dataset.trackIndex);
        this.audioPlayer.jumpToTrack(index);
      });
    });
  }
  
  updateVolumeUI(volume) {
    // Update volume bar width and thumb position
    const volumePercent = volume * 100;
    // Implementation depends on your volume bar structure
  }
  
  updateBalanceUI(balance) {
    // Update balance thumb position
    // Center is 50%, left is 0%, right is 100%
    const balancePercent = ((balance + 1) / 2) * 100;
    // Implementation depends on your balance bar structure
  }
  
  toggleShuffle() {
    this.audioPlayer.toggleShuffle();
    
    if (this.shuffleBtn) {
      const led = this.shuffleBtn.querySelector('.w-2.h-2');
      if (led) {
        led.style.backgroundColor = this.audioPlayer.shuffle ? '#00ff33' : '#333';
        led.style.boxShadow = this.audioPlayer.shuffle ? '0 0 3px #00ff33' : 'none';
      }
    }
  }
  
  toggleRepeat() {
    this.audioPlayer.toggleRepeat();
    
    if (this.repeatBtn) {
      const led = this.repeatBtn.querySelector('.w-2.h-2');
      if (led) {
        const isActive = this.audioPlayer.repeat !== 'off';
        led.style.backgroundColor = isActive ? '#00ff33' : '#333';
        led.style.boxShadow = isActive ? '0 0 3px #00ff33' : 'none';
      }
    }
  }
}

// Export
window.UIController = UIController;
