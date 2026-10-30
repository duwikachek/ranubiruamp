/**
 * Fixes & Patches for RetroAmp
 * Critical bug fixes and improvements
 */

// Fix 1: AudioContext Resume on User Interaction
document.addEventListener('DOMContentLoaded', () => {
  // Wait for app to initialize
  setTimeout(() => {
    if (window.retroAmp && window.retroAmp.audioPlayer) {
      const audioContext = window.retroAmp.audioPlayer.audioContext;
      
      if (audioContext && audioContext.state === 'suspended') {
        console.log('🔊 AudioContext suspended. Click anywhere to enable audio.');
        
        // Resume on first interaction
        const resumeAudio = () => {
          audioContext.resume().then(() => {
            console.log('✓ AudioContext resumed');
            document.removeEventListener('click', resumeAudio);
            document.removeEventListener('keydown', resumeAudio);
          });
        };
        
        document.addEventListener('click', resumeAudio, { once: true });
        document.addEventListener('keydown', resumeAudio, { once: true });
      }
    }
  }, 500);
});

// Fix 2: Playlist Container Selector
document.addEventListener('retroamp:ready', () => {
  const playlistContainer = document.querySelector('[data-purpose="playlist-tracks"]');
  
  if (!playlistContainer) {
    console.warn('⚠️ Playlist container not found. Creating...');
    
    const playlistModule = document.getElementById('module-playlist');
    if (playlistModule) {
      const existingList = playlistModule.querySelector('.retro-scrollbar');
      if (existingList && !existingList.dataset.purpose) {
        existingList.setAttribute('data-purpose', 'playlist-tracks');
        console.log('✓ Playlist container attribute added');
      }
    }
  }
});

// Fix 3: Spectrum Container ID
document.addEventListener('DOMContentLoaded', () => {
  const spectrumContainers = document.querySelectorAll('[data-purpose="spectrum-analyzer"]');
  
  spectrumContainers.forEach(container => {
    if (!container.id) {
      container.id = 'spectrum-analyzer';
      console.log('✓ Spectrum analyzer ID added');
    }
  });
});

// Fix 4: Volume Slider Binding
function fixVolumeSliders() {
  const volumeBars = document.querySelectorAll('.relative.flex-1.bg-\\[\\#151520\\]');
  
  volumeBars.forEach((bar, index) => {
    const thumb = bar.querySelector('.bevel-thumb');
    const fill = bar.querySelector('div:first-child');
    
    if (!thumb || !fill) return;
    
    let isDragging = false;
    
    const updateVolume = (e) => {
      const rect = bar.getBoundingClientRect();
      const percent = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
      
      // Update UI
      fill.style.width = `${percent}%`;
      thumb.style.left = `${percent}%`;
      
      // Update audio (if first bar is volume)
      if (index === 0 && window.retroAmp && window.retroAmp.audioPlayer) {
        window.retroAmp.audioPlayer.setVolume(percent / 100);
      }
    };
    
    thumb.addEventListener('mousedown', (e) => {
      isDragging = true;
      e.preventDefault();
    });
    
    bar.addEventListener('click', (e) => {
      if (e.target !== thumb) {
        updateVolume(e);
      }
    });
    
    document.addEventListener('mousemove', (e) => {
      if (isDragging) {
        updateVolume(e);
      }
    });
    
    document.addEventListener('mouseup', () => {
      isDragging = false;
    });
  });
}

// Fix 5: Balance Slider Binding
function fixBalanceSliders() {
  const parentDivs = document.querySelectorAll('.flex.items-center.gap-1.flex-1');
  
  parentDivs.forEach(parent => {
    const label = parent.querySelector('span');
    if (!label || !label.textContent.includes('BAL')) return;
    
    const bar = parent.querySelector('.relative.flex-1');
    const thumb = bar?.querySelector('.bevel-thumb');
    
    if (!bar || !thumb) return;
    
    let isDragging = false;
    
    const updateBalance = (e) => {
      const rect = bar.getBoundingClientRect();
      const percent = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
      
      // Update UI
      thumb.style.left = `${percent}%`;
      
      // Update audio: convert 0-100% to -1 to 1
      const balance = (percent / 50) - 1;
      if (window.retroAmp && window.retroAmp.audioPlayer) {
        window.retroAmp.audioPlayer.setBalance(balance);
      }
    };
    
    thumb.addEventListener('mousedown', (e) => {
      isDragging = true;
      e.preventDefault();
    });
    
    bar.addEventListener('click', (e) => {
      if (e.target !== thumb) {
        updateBalance(e);
      }
    });
    
    document.addEventListener('mousemove', (e) => {
      if (isDragging) {
        updateBalance(e);
      }
    });
    
    document.addEventListener('mouseup', () => {
      isDragging = false;
    });
  });
}

// Fix 6: Ensure Spectrum Container Exists
document.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    const spectrumContainer = document.getElementById('spectrum-analyzer');
    
    if (spectrumContainer) {
      const bars = spectrumContainer.querySelectorAll('.spectrum-bar-fill');
      const peaks = spectrumContainer.querySelectorAll('.spectrum-peak-cap');
      
      if (bars.length === 0 || peaks.length === 0) {
        console.warn('⚠️ Spectrum bars not found. Visualizer may not work.');
      } else {
        console.log(`✓ Spectrum analyzer: ${bars.length} bars, ${peaks.length} peaks`);
      }
    } else {
      console.error('✗ Spectrum analyzer container not found');
    }
  }, 1000);
});

// Fix 7: Error Handler
window.addEventListener('error', (e) => {
  console.error('🔴 Global Error:', e.message, e.filename, e.lineno);
});

window.addEventListener('unhandledrejection', (e) => {
  console.error('🔴 Unhandled Promise:', e.reason);
});

// Initialize fixes
document.addEventListener('DOMContentLoaded', () => {
  console.log('🔧 Loading fixes...');
  
  setTimeout(() => {
    fixVolumeSliders();
    fixBalanceSliders();
    console.log('✓ Fixes applied');
  }, 1500);
});

// Debug Helper
window.debugRetroAmp = () => {
  console.log('=== RetroAmp Debug Info ===');
  console.log('App:', window.retroAmp);
  console.log('AudioPlayer:', window.retroAmp?.audioPlayer);
  console.log('Equalizer:', window.retroAmp?.equalizer);
  console.log('UIController:', window.retroAmp?.uiController);
  console.log('AudioContext State:', window.retroAmp?.audioPlayer?.audioContext?.state);
  console.log('Playlist:', window.retroAmp?.audioPlayer?.playlist);
  console.log('Current Track:', window.retroAmp?.audioPlayer?.getCurrentTrack());
  console.log('========================');
};

console.log('✓ Fixes module loaded. Type debugRetroAmp() to see status.');
