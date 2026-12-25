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
      
      // Setup auto-save listeners
      this.setupAutoSave();
      
      // Setup PWA Service Worker & Install Prompt
      this.setupPWA();
      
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
    const moduleEq = document.getElementById('module-equalizer');
    const modulePlaylist = document.getElementById('module-playlist');
    const ledEq = document.getElementById('led-eq');
    const ledPl = document.getElementById('led-pl');
    
    // Load saved visibility states (defaults: EQ closed, Playlist open)
    const eqVisible = localStorage.getItem('window-equalizer-visible') === 'true';
    const plSaved = localStorage.getItem('window-playlist-visible');
    const plVisible = plSaved === null ? true : plSaved === 'true';
    
    if (moduleEq) {
      moduleEq.style.display = eqVisible ? 'flex' : 'none';
      if (ledEq) {
        ledEq.className = eqVisible 
          ? 'w-2 h-2 rounded-full bg-neonGreen inline-block shadow-[0_0_4px_#00ff33]'
          : 'w-2 h-2 rounded-full bg-gray-600 inline-block';
      }
    }
    
    if (modulePlaylist) {
      modulePlaylist.style.display = plVisible ? 'flex' : 'none';
      if (ledPl) {
        ledPl.className = plVisible 
          ? 'w-2 h-2 rounded-full bg-neonGreen inline-block shadow-[0_0_4px_#00ff33]'
          : 'w-2 h-2 rounded-full bg-gray-600 inline-block';
      }
    }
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
  
  setupPWA() {
    // Register Service Worker (requires http/https)
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.protocol === 'http:')) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js')
          .then((reg) => console.log('✓ Service Worker registered:', reg.scope))
          .catch((err) => console.warn('⚠ Service Worker registration failed:', err));
      });
    }
    
    // Handle PWA Install Prompt
    let deferredPrompt = null;
    const installBtn = document.getElementById('btn-install-pwa');
    
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredPrompt = e;
      if (installBtn) {
        installBtn.classList.remove('hidden');
        installBtn.classList.add('flex');
      }
    });
    
    if (installBtn) {
      installBtn.addEventListener('click', async () => {
        if (!deferredPrompt) return;
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        console.log('PWA install prompt outcome:', outcome);
        deferredPrompt = null;
        installBtn.classList.add('hidden');
        installBtn.classList.remove('flex');
      });
    }
    
    window.addEventListener('appinstalled', () => {
      deferredPrompt = null;
      if (installBtn) {
        installBtn.classList.add('hidden');
        installBtn.classList.remove('flex');
      }
      console.log('✓ RanubiruAmp installed as PWA');
    });
  }
}

// Initialize app when script loads
const app = new RetroAmpApp();

// Export to window for debugging
window.retroAmp = app;
