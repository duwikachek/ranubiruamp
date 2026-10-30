/**
 * AudioPlayer - Core Audio Playback Engine
 * Handles audio playback, playlist management, and audio events
 */

class AudioPlayer {
  constructor() {
    this.audio = new Audio();
    this.playlist = [];
    this.currentIndex = 0;
    this.isPlaying = false;
    this.isPaused = false;
    this.volume = 0.8;
    this.balance = 0; // -1 (left) to 1 (right)
    this.shuffle = false;
    this.repeat = 'off'; // 'off', 'all', 'one'
    this.shuffleHistory = [];
    this.audioContext = null;
    this.analyser = null;
    this.gainNode = null;
    this.panNode = null;
    
    this.init();
  }
  
  init() {
    // Initialize Web Audio API for spectrum analysis and EQ
    try {
      this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
      this.analyser = this.audioContext.createAnalyser();
      this.analyser.fftSize = 256;
      this.analyser.smoothingTimeConstant = 0.8;
      
      // Create gain node for volume control
      this.gainNode = this.audioContext.createGain();
      this.gainNode.gain.value = this.volume;
      
      // Create stereo panner for balance control
      this.panNode = this.audioContext.createStereoPanner();
      this.panNode.pan.value = this.balance;
      
      // Connect audio element to Web Audio API
      const source = this.audioContext.createMediaElementSource(this.audio);
      source.connect(this.analyser);
      this.analyser.connect(this.gainNode);
      this.gainNode.connect(this.panNode);
      this.panNode.connect(this.audioContext.destination);
    } catch (error) {
      console.warn('Web Audio API not supported:', error);
    }
    
    // Set up audio event listeners
    this.setupEventListeners();
    
    // Set initial volume
    this.audio.volume = this.volume;
  }
  
  setupEventListeners() {
    this.audio.addEventListener('ended', () => this.onTrackEnded());
    this.audio.addEventListener('timeupdate', () => this.onTimeUpdate());
    this.audio.addEventListener('loadedmetadata', () => this.onMetadataLoaded());
    this.audio.addEventListener('error', (e) => this.onError(e));
    this.audio.addEventListener('canplay', () => this.onCanPlay());
  }
  
  // Playlist Management
  addToPlaylist(tracks) {
    if (Array.isArray(tracks)) {
      this.playlist.push(...tracks);
    } else {
      this.playlist.push(tracks);
    }
    this.dispatchEvent('playlistUpdated', { playlist: this.playlist });
  }
  
  removeFromPlaylist(index) {
    if (index >= 0 && index < this.playlist.length) {
      this.playlist.splice(index, 1);
      if (this.currentIndex >= this.playlist.length) {
        this.currentIndex = Math.max(0, this.playlist.length - 1);
      }
      this.dispatchEvent('playlistUpdated', { playlist: this.playlist });
    }
  }
  
  clearPlaylist() {
    this.playlist = [];
    this.currentIndex = 0;
    this.stop();
    this.dispatchEvent('playlistUpdated', { playlist: this.playlist });
  }
  
  setPlaylist(tracks) {
    this.playlist = tracks;
    this.currentIndex = 0;
    this.dispatchEvent('playlistUpdated', { playlist: this.playlist });
  }
  
  // Playback Controls
  play() {
    if (this.playlist.length === 0) {
      console.warn('Playlist is empty');
      return;
    }
    
    // Resume audio context if suspended
    if (this.audioContext && this.audioContext.state === 'suspended') {
      this.audioContext.resume();
    }
    
    const currentTrack = this.playlist[this.currentIndex];
    
    if (this.isPaused && this.audio.src) {
      // Resume from pause
      this.audio.play().catch(e => console.error('Play error:', e));
    } else {
      // Load and play new track
      this.loadTrack(currentTrack);
      this.audio.play().catch(e => console.error('Play error:', e));
    }
    
    this.isPlaying = true;
    this.isPaused = false;
    this.dispatchEvent('playStateChanged', { isPlaying: true, track: currentTrack });
  }
  
  pause() {
    this.audio.pause();
    this.isPlaying = false;
    this.isPaused = true;
    this.dispatchEvent('playStateChanged', { isPlaying: false });
  }
  
  stop() {
    this.audio.pause();
    this.audio.currentTime = 0;
    this.isPlaying = false;
    this.isPaused = false;
    this.dispatchEvent('playStateChanged', { isPlaying: false });
  }
  
  togglePlayPause() {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
  }
  
  next() {
    if (this.playlist.length === 0) return;
    
    if (this.shuffle) {
      this.currentIndex = this.getRandomTrackIndex();
    } else {
      this.currentIndex = (this.currentIndex + 1) % this.playlist.length;
    }
    
    this.play();
  }
  
  previous() {
    if (this.playlist.length === 0) return;
    
    // If more than 3 seconds played, restart current track
    if (this.audio.currentTime > 3) {
      this.audio.currentTime = 0;
      return;
    }
    
    this.currentIndex = this.currentIndex - 1;
    if (this.currentIndex < 0) {
      this.currentIndex = this.playlist.length - 1;
    }
    
    this.play();
  }
  
  seek(time) {
    if (!isNaN(this.audio.duration)) {
      this.audio.currentTime = time;
    }
  }
  
  seekPercent(percent) {
    if (!isNaN(this.audio.duration)) {
      this.audio.currentTime = (percent / 100) * this.audio.duration;
    }
  }
  
  // Volume & Balance
  setVolume(volume) {
    this.volume = Math.max(0, Math.min(1, volume));
    this.audio.volume = this.volume;
    
    if (this.gainNode) {
      this.gainNode.gain.value = this.volume;
    }
    
    this.dispatchEvent('volumeChanged', { volume: this.volume });
  }
  
  setBalance(balance) {
    this.balance = Math.max(-1, Math.min(1, balance));
    
    if (this.panNode) {
      this.panNode.pan.value = this.balance;
    }
    
    this.dispatchEvent('balanceChanged', { balance: this.balance });
  }
  
  // Shuffle & Repeat
  toggleShuffle() {
    this.shuffle = !this.shuffle;
    this.shuffleHistory = [];
    this.dispatchEvent('shuffleChanged', { shuffle: this.shuffle });
  }
  
  toggleRepeat() {
    const modes = ['off', 'all', 'one'];
    const currentIndex = modes.indexOf(this.repeat);
    this.repeat = modes[(currentIndex + 1) % modes.length];
    this.dispatchEvent('repeatChanged', { repeat: this.repeat });
  }
  
  setRepeatMode(mode) {
    if (['off', 'all', 'one'].includes(mode)) {
      this.repeat = mode;
      this.dispatchEvent('repeatChanged', { repeat: this.repeat });
    }
  }
  
  // Track Loading
  loadTrack(track) {
    if (!track || !track.url) {
      console.error('Invalid track:', track);
      return;
    }
    
    this.audio.src = track.url;
    this.audio.load();
    this.dispatchEvent('trackLoaded', { track });
  }
  
  jumpToTrack(index) {
    if (index >= 0 && index < this.playlist.length) {
      this.currentIndex = index;
      this.play();
    }
  }
  
  // Spectrum Analysis
  getFrequencyData() {
    if (!this.analyser) return new Uint8Array(0);
    
    const bufferLength = this.analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);
    this.analyser.getByteFrequencyData(dataArray);
    
    return dataArray;
  }
  
  // Helper Methods
  getRandomTrackIndex() {
    if (this.playlist.length <= 1) return 0;
    
    let randomIndex;
    do {
      randomIndex = Math.floor(Math.random() * this.playlist.length);
    } while (randomIndex === this.currentIndex && this.playlist.length > 1);
    
    return randomIndex;
  }
  
  getCurrentTrack() {
    return this.playlist[this.currentIndex] || null;
  }
  
  getCurrentTime() {
    return this.audio.currentTime || 0;
  }
  
  getDuration() {
    return this.audio.duration || 0;
  }
  
  getProgress() {
    const duration = this.getDuration();
    if (duration === 0) return 0;
    return (this.getCurrentTime() / duration) * 100;
  }
  
  // Event Handlers
  onTrackEnded() {
    if (this.repeat === 'one') {
      this.audio.currentTime = 0;
      this.play();
    } else if (this.repeat === 'all' || this.currentIndex < this.playlist.length - 1) {
      this.next();
    } else {
      this.stop();
    }
  }
  
  onTimeUpdate() {
    this.dispatchEvent('timeUpdate', {
      currentTime: this.getCurrentTime(),
      duration: this.getDuration(),
      progress: this.getProgress()
    });
  }
  
  onMetadataLoaded() {
    const track = this.getCurrentTrack();
    this.dispatchEvent('metadataLoaded', {
      track,
      duration: this.getDuration()
    });
  }
  
  onCanPlay() {
    this.dispatchEvent('canPlay');
  }
  
  onError(e) {
    console.error('Audio error:', e);
    this.dispatchEvent('error', { error: e });
    
    // Try to play next track on error
    if (this.playlist.length > 1) {
      this.next();
    }
  }
  
  // Event System
  dispatchEvent(eventName, data = {}) {
    const event = new CustomEvent(`audioplayer:${eventName}`, { detail: data });
    document.dispatchEvent(event);
  }
  
  // Format Time
  static formatTime(seconds) {
    if (isNaN(seconds) || seconds === Infinity) return '00:00';
    
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }
}

// Export
window.AudioPlayer = AudioPlayer;
