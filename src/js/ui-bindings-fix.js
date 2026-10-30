/**
 * UI Bindings Fix - Manual event binding for all controls
 * This fixes non-working buttons by directly binding to elements
 */

(function() {
  'use strict';
  
  console.log('🔧 Loading UI Bindings Fix...');
  
  // Bind immediately when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initBindings);
  } else {
    initBindings();
  }
  
  // Also bind when app is ready
  document.addEventListener('retroamp:ready', () => {
    setTimeout(initBindings, 500);
  });
  
  function initBindings() {
    console.log('🔗 Initializing button bindings...');
    
    // Wait a bit for app to be fully loaded
    setTimeout(() => {
      if (!window.retroAmp || !window.retroAmp.audioPlayer) {
        console.warn('⚠️ AudioPlayer not ready yet, will retry...');
        setTimeout(initBindings, 500);
        return;
      }
      
      const player = window.retroAmp.audioPlayer;
      const uiController = window.retroAmp.uiController;
      
      console.log('✓ Binding transport controls...');
      bindTransportControls(player);
      
      console.log('✓ Binding shuffle/repeat...');
      bindShuffleRepeat(player);
      
      console.log('✓ Binding eject button...');
      bindEjectButton(uiController);
      
      console.log('✓ Binding seek bars...');
      bindSeekBars(player);
      
      console.log('✅ All UI bindings complete!');
    }, 100);
  }
  
  // Bind transport controls (Play, Pause, Stop, Next, Previous)
  function bindTransportControls(player) {
    // Get all transport buttons
    const buttons = document.querySelectorAll('button');
    
    buttons.forEach(btn => {
      const text = btn.textContent.trim();
      const ariaLabel = btn.getAttribute('aria-label');
      
      // Play button
      if (text === '▶' || ariaLabel === 'Play') {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          console.log('▶ Play clicked');
          player.play();
        });
        console.log('  ▶ Play bound');
      }
      
      // Pause button
      if (text === '❚❚' || ariaLabel === 'Pause') {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          console.log('❚❚ Pause clicked');
          player.pause();
        });
        console.log('  ❚❚ Pause bound');
      }
      
      // Stop button
      if (text === '■' || ariaLabel === 'Stop') {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          console.log('■ Stop clicked');
          player.stop();
        });
        console.log('  ■ Stop bound');
      }
      
      // Next button
      if (text === '▶|' || ariaLabel === 'Next Track' || ariaLabel === 'Next') {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          console.log('▶| Next clicked');
          player.next();
        });
        console.log('  ▶| Next bound');
      }
      
      // Previous button
      if (text === '|◀' || ariaLabel === 'Previous Track' || ariaLabel === 'Previous') {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          console.log('|◀ Previous clicked');
          player.previous();
        });
        console.log('  |◀ Previous bound');
      }
    });
  }
  
  // Bind Shuffle and Repeat buttons
  function bindShuffleRepeat(player) {
    const buttons = document.querySelectorAll('button');
    
    buttons.forEach(btn => {
      const text = btn.textContent.trim();
      
      // Shuffle button
      if (text.includes('SHUFFLE')) {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          player.toggleShuffle();
          console.log('🔀 Shuffle:', player.shuffle);
          
          // Update LED
          const led = btn.querySelector('.w-2.h-2, .w-1\\.5.h-1\\.5');
          if (led) {
            led.style.backgroundColor = player.shuffle ? '#00ff33' : '#333';
            led.style.boxShadow = player.shuffle ? '0 0 3px #00ff33' : 'none';
          }
        });
        console.log('  🔀 Shuffle bound');
      }
      
      // Repeat button
      if (text.includes('🔁')) {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          player.toggleRepeat();
          console.log('🔁 Repeat:', player.repeat);
          
          // Update LED
          const led = btn.querySelector('.w-2.h-2, .w-1\\.5.h-1\\.5');
          if (led) {
            const isActive = player.repeat !== 'off';
            led.style.backgroundColor = isActive ? '#00ff33' : '#333';
            led.style.boxShadow = isActive ? '0 0 3px #00ff33' : 'none';
          }
        });
        console.log('  🔁 Repeat bound');
      }
    });
  }
  
  // Bind Eject button
  function bindEjectButton(uiController) {
    const buttons = document.querySelectorAll('button');
    
    buttons.forEach(btn => {
      const text = btn.textContent.trim();
      const ariaLabel = btn.getAttribute('aria-label');
      
      if (text.includes('EJECT') || text.includes('⏏') || ariaLabel === 'Open File') {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          console.log('⏏ Eject clicked');
          if (uiController) {
            uiController.openFileDialog();
          }
        });
        console.log('  ⏏ Eject bound');
      }
    });
  }
  
  // Bind seek bars
  function bindSeekBars(player) {
    // Find all seek bars (progress bars with thumbs)
    const seekBars = document.querySelectorAll('.relative.w-full');
    
    seekBars.forEach(seekBar => {
      const thumb = seekBar.querySelector('.bevel-thumb');
      const progressBar = seekBar.querySelector('div:first-child');
      
      if (!thumb || !progressBar) return;
      
      // Check if this is a seek bar (not volume/balance)
      const parent = seekBar.parentElement;
      if (parent && (parent.textContent.includes('VOL') || parent.textContent.includes('BAL'))) {
        return; // Skip volume/balance bars
      }
      
      let isDragging = false;
      
      const updateSeek = (e) => {
        const rect = seekBar.getBoundingClientRect();
        const percent = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
        
        // Update audio position
        player.seekPercent(percent);
        
        // Update UI immediately
        progressBar.style.width = `${percent}%`;
        thumb.style.left = `${percent}%`;
      };
      
      // Click on seek bar
      seekBar.addEventListener('click', (e) => {
        if (e.target !== thumb) {
          updateSeek(e);
        }
      });
      
      // Drag thumb
      thumb.addEventListener('mousedown', (e) => {
        isDragging = true;
        e.preventDefault();
        e.stopPropagation();
      });
      
      document.addEventListener('mousemove', (e) => {
        if (isDragging) {
          updateSeek(e);
        }
      });
      
      document.addEventListener('mouseup', () => {
        isDragging = false;
      });
    });
    
    console.log(`  ✓ ${seekBars.length} seek bars bound`);
  }
  
  // Add visual feedback for button clicks
  document.addEventListener('DOMContentLoaded', () => {
    const allButtons = document.querySelectorAll('button');
    
    allButtons.forEach(btn => {
      btn.addEventListener('mousedown', function() {
        this.style.transform = 'translate(0.5px, 0.5px)';
      });
      
      btn.addEventListener('mouseup', function() {
        this.style.transform = '';
      });
      
      btn.addEventListener('mouseleave', function() {
        this.style.transform = '';
      });
    });
  });
  
  console.log('✅ UI Bindings Fix loaded');
})();
