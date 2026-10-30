/**
 * App - Main Application Entry Point
 * Initializes all components and manages application state
 */

class RetroAmpApp {
  constructor() {
    this.audioPlayer = null;
    this.equalizer = null;
    this.uiController = null;
    this.isInitialized = false;
    
    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.init());
    } else {
      this.init();
    }
  }
  
  init() {
    console.log('🎵 Initializing RetroAmp...');
    
    try {
      // Initialize Audio Player
      this.audioPlayer = new AudioPlayer();
      console.log('✓ Audio Player initialized');
      
      // Initialize Equalizer
      if (this.audioPlayer.audioContext) {
        this.equalizer = new Equalizer(this.audioPlayer.audioContext);
        
        // Connect equalizer to audio chain
        // Note: This requires modifying AudioPlayer to expose connection points
        this.connectEqualizer();
        console.log('✓ Equalizer initialized');
      } else {
        console.warn('⚠ Equalizer not available (Web Audio API not supported)');
      }
      
      // Initialize UI Controller
      this.uiController = new UIController(this.audioPlayer, this.equalizer);
      console.log('✓ UI Controller initialized');
      
      // Setup window controls
      this.setupWindowControls();
      
      // Load saved settings
      this.loadSettings();
      
      this.isInitialized = true;
      console.log('✓ RetroAmp ready!');
      
      // Dispatch ready event
      document.dispatchEvent(new CustomEvent('retroamp:ready'));
      
    } catch (error) {
      console.error('✗ Error initializing RetroAmp:', error);
    }
  }
  
  connectEqualizer() {
    if (!this.equalizer || !this.audioPlayer.analyser) return;
    
    try {
      // Reconnect audio chain with equalizer
      // Source -> Analyser -> Equalizer -> Gain -> Pan -> Destination
      
      // Disconnect existing connections
      this.audioPlayer.analyser.disconnect();
      
      // Connect through equalizer
      this.equalizer.connect(
        this.audioPlayer.analyser,
        this.audioPlayer.gainNode
      );
      
      console.log('✓ Equalizer connected to audio chain');
    } catch (error) {
      console.warn('⚠ Could not connect equalizer:', error);
    }
  }
  
  setupWindowControls() {
    // Window shade toggle functionality is already in HTML
    // Here we can add additional window management features
    
    // Remember window visibility states
    const moduleEq = document.getElementById('module-equalizer');
    const modulePlaylist = document.getElementById('module-playlist');
    
    // Load saved visibility states
    const eqVisible = localStorage.getItem('window-equalizer-visible') === 'true';
    const plVisible = localStorage.getItem('window-playlist-visible') === 'true';
    
    if (moduleEq && eqVisible) {
      moduleEq.style.display = 'flex';
    }
    
    if (modulePlaylist && plVisible) {
      modulePlaylist.style.display = 'flex';
    }
    
    // Save visibility on toggle
    document.addEventListener('click', (e) => {
      if (e.target.closest('[onclick*="toggleWindow"]')) {
        setTimeout(() => {
          if (moduleEq) {
            localStorage.setItem('window-equalizer-visible', 
              moduleEq.style.display !== 'none');
          }
          if (modulePlaylist) {
            localStorage.setItem('window-playlist-visible', 
              modulePlaylist.style.display !== 'none');
          }
        }, 10);
      }
    });
  }
  
  loadSettings() {
    try {
      // Load volume
      const savedVolume = localStorage.getItem('volume');
      if (savedVolume !== null) {
        this.audioPlayer.setVolume(parseFloat(savedVolume));
      }
      
      // Load balance
      const savedBalance = localStorage.getItem('balance');
      if (savedBalance !== null) {
        this.audioPlayer.setBalance(parseFloat(savedBalance));
      }
      
      // Load shuffle state
      const savedShuffle = localStorage.getItem('shuffle') === 'true';
      if (savedShuffle !== this.audioPlayer.shuffle) {
        this.audioPlayer.toggleShuffle();
      }
      
      // Load repeat mode
      const savedRepeat = localStorage.getItem('repeat');
      if (savedRepeat) {
        this.audioPlayer.setRepeatMode(savedRepeat);
      }
      
      // Load EQ settings
      if (this.equalizer) {
        const savedEQEnabled = localStorage.getItem('eq-enabled') !== 'false';
        this.equalizer.setEnabled(savedEQEnabled);
        
        // Load EQ preset or custom values
        const savedPreset = localStorage.getItem('eq-preset');
        if (savedPreset && this.equalizer.presets[savedPreset]) {
          this.equalizer.applyPreset(savedPreset);
        } else {
          // Load individual band values
          for (let i = 0; i < 10; i++) {
            const savedGain = localStorage.getItem(`eq-band-${i}`);
            if (savedGain !== null) {
              this.equalizer.setBandGain(i, parseFloat(savedGain));
            }
          }
        }
        
        const savedPreamp = localStorage.getItem('eq-preamp');
        if (savedPreamp !== null) {
          this.equalizer.setPreampGain(parseFloat(savedPreamp));
        }
      }
      
      console.log('✓ Settings loaded');
    } catch (error) {
      console.warn('⚠ Error loading settings:', error);
    }
  }
  
  saveSettings() {
    try {
      // Save volume and balance
      localStorage.setItem('volume', this.audioPlayer.volume);
      localStorage.setItem('balance', this.audioPlayer.balance);
      
      // Save shuffle and repeat
      localStorage.setItem('shuffle', this.audioPlayer.shuffle);
      localStorage.setItem('repeat', this.audioPlayer.repeat);
      
      // Save EQ settings
      if (this.equalizer) {
        localStorage.setItem('eq-enabled', this.equalizer.enabled);
        localStorage.setItem('eq-preset', this.equalizer.currentPreset);
        
        // Save individual band values
        this.equalizer.gains.forEach((gain, index) => {
          localStorage.setItem(`eq-band-${index}`, gain);
        });
        
        localStorage.setItem('eq-preamp', this.equalizer.preampGain);
      }
      
    } catch (error) {
      console.warn('⚠ Error saving settings:', error);
    }
  }
  
  // Auto-save settings on changes
  setupAutoSave() {
    // Save on volume change
    document.addEventListener('audioplayer:volumeChanged', () => {
      this.saveSettings();
    });
    
    // Save on balance change
    document.addEventListener('audioplayer:balanceChanged', () => {
      this.saveSettings();
    });
    
    // Save on shuffle/repeat change
    document.addEventListener('audioplayer:shuffleChanged', () => {
      this.saveSettings();
    });
    
    document.addEventListener('audioplayer:repeatChanged', () => {
      this.saveSettings();
    });
    
    // Save on EQ changes
    if (this.equalizer) {
      document.addEventListener('equalizer:bandChanged', () => {
        this.saveSettings();
      });
      
      document.addEventListener('equalizer:preampChanged', () => {
        this.saveSettings();
      });
      
      document.addEventListener('equalizer:presetApplied', () => {
        this.saveSettings();
      });
    }
    
    // Save on page unload
    window.addEventListener('beforeunload', () => {
      this.saveSettings();
    });
  }
}

// Initialize app when script loads
const app = new RetroAmpApp();

// Export to window for debugging
window.retroAmp = app;
