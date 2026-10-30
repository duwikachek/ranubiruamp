/**
 * Emergency Fix - Direct DOM binding without selectors
 * This bypasses all selector issues and binds directly
 */

console.log('🚨 Loading Emergency Fix...');

// Wait for DOM to be fully loaded
window.addEventListener('load', function() {
  console.log('🔧 Emergency Fix: DOM loaded, starting bindings...');
  
  // Try multiple times to ensure app is ready
  let attempts = 0;
  const maxAttempts = 10;
  
  const tryBind = setInterval(() => {
    attempts++;
    
    if (window.retroAmp && window.retroAmp.audioPlayer) {
      console.log('✅ Emergency Fix: App found!');
      clearInterval(tryBind);
      bindAllControls();
    } else if (attempts >= maxAttempts) {
      console.error('❌ Emergency Fix: Timeout waiting for app');
      clearInterval(tryBind);
    } else {
      console.log(`⏳ Emergency Fix: Waiting for app... (${attempts}/${maxAttempts})`);
    }
  }, 500);
});

function bindAllControls() {
  const player = window.retroAmp.audioPlayer;
  const uiController = window.retroAmp.uiController;
  
  console.log('🎯 Emergency Fix: Binding all controls...');
  
  // Get ALL buttons
  const allButtons = document.querySelectorAll('button');
  console.log(`Found ${allButtons.length} buttons total`);
  
  let boundCount = 0;
  
  allButtons.forEach((button, index) => {
    const text = button.textContent.trim();
    const ariaLabel = button.getAttribute('aria-label');
    
    // Remove any existing listeners by cloning
    const newButton = button.cloneNode(true);
    button.parentNode.replaceChild(newButton, button);
    
    // Play Button
    if (text.includes('▶') && !text.includes('|') && !text.includes('◀')) {
      newButton.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        console.log('🎵 Play clicked!');
        player.play();
      });
      console.log(`  ✓ Play button bound (${index})`);
      boundCount++;
    }
    
    // Pause Button  
    else if (text.includes('❚❚') || text.includes('❚ ❚')) {
      newButton.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        console.log('⏸️ Pause clicked!');
        player.pause();
      });
      console.log(`  ✓ Pause button bound (${index})`);
      boundCount++;
    }
    
    // Stop Button
    else if (text.includes('■')) {
      newButton.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        console.log('⏹️ Stop clicked!');
        player.stop();
      });
      console.log(`  ✓ Stop button bound (${index})`);
      boundCount++;
    }
    
    // Next Button
    else if (text.includes('▶|')) {
      newButton.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        console.log('⏭️ Next clicked!');
        player.next();
      });
      console.log(`  ✓ Next button bound (${index})`);
      boundCount++;
    }
    
    // Previous Button
    else if (text.includes('|◀')) {
      newButton.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        console.log('⏮️ Previous clicked!');
        player.previous();
      });
      console.log(`  ✓ Previous button bound (${index})`);
      boundCount++;
    }
    
    // Eject Button
    else if (text.includes('EJECT') || text.includes('⏏')) {
      newButton.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        console.log('⏏️ Eject clicked!');
        if (uiController && uiController.openFileDialog) {
          uiController.openFileDialog();
        } else {
          // Fallback: trigger file input directly
          const fileInput = document.querySelector('input[type="file"]');
          if (fileInput) {
            fileInput.click();
          }
        }
      });
      console.log(`  ✓ Eject button bound (${index})`);
      boundCount++;
    }
    
    // Shuffle Button
    else if (text.includes('SHUFFLE')) {
      newButton.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        player.toggleShuffle();
        console.log('🔀 Shuffle toggled:', player.shuffle);
        
        // Update LED
        const led = newButton.querySelector('span[class*="w-"]');
        if (led) {
          if (player.shuffle) {
            led.style.backgroundColor = '#00ff33';
            led.style.boxShadow = '0 0 3px #00ff33';
          } else {
            led.style.backgroundColor = '#333';
            led.style.boxShadow = 'none';
          }
        }
      });
      console.log(`  ✓ Shuffle button bound (${index})`);
      boundCount++;
    }
    
    // Repeat Button
    else if (text.includes('🔁')) {
      newButton.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        player.toggleRepeat();
        console.log('🔁 Repeat toggled:', player.repeat);
        
        // Update LED
        const led = newButton.querySelector('span[class*="w-"]');
        if (led) {
          const isActive = player.repeat !== 'off';
          if (isActive) {
            led.style.backgroundColor = '#00ff33';
            led.style.boxShadow = '0 0 3px #00ff33';
          } else {
            led.style.backgroundColor = '#333';
            led.style.boxShadow = 'none';
          }
        }
      });
      console.log(`  ✓ Repeat button bound (${index})`);
      boundCount++;
    }
  });
  
  console.log(`✅ Emergency Fix Complete: ${boundCount} buttons bound!`);
  
  // Also bind keyboard shortcuts
  bindKeyboardShortcuts(player, uiController);
}

function bindKeyboardShortcuts(player, uiController) {
  console.log('⌨️ Binding keyboard shortcuts...');
  
  document.addEventListener('keydown', function(e) {
    // Ignore if typing in input
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
      return;
    }
    
    const key = e.key.toLowerCase();
    
    switch(key) {
      case ' ':
      case 'k':
        e.preventDefault();
        player.togglePlayPause();
        console.log('⌨️ Space/K: Toggle play/pause');
        break;
        
      case 'arrowright':
        e.preventDefault();
        if (e.shiftKey) {
          player.next();
          console.log('⌨️ Shift+→: Next track');
        } else {
          const currentTime = player.getCurrentTime();
          player.seek(currentTime + 5);
          console.log('⌨️ →: Seek +5s');
        }
        break;
        
      case 'arrowleft':
        e.preventDefault();
        if (e.shiftKey) {
          player.previous();
          console.log('⌨️ Shift+←: Previous track');
        } else {
          const currentTime = player.getCurrentTime();
          player.seek(Math.max(0, currentTime - 5));
          console.log('⌨️ ←: Seek -5s');
        }
        break;
        
      case 'arrowup':
        e.preventDefault();
        player.setVolume(Math.min(1, player.volume + 0.1));
        console.log('⌨️ ↑: Volume up');
        break;
        
      case 'arrowdown':
        e.preventDefault();
        player.setVolume(Math.max(0, player.volume - 0.1));
        console.log('⌨️ ↓: Volume down');
        break;
        
      case 's':
        e.preventDefault();
        player.toggleShuffle();
        console.log('⌨️ S: Toggle shuffle');
        break;
        
      case 'r':
        e.preventDefault();
        player.toggleRepeat();
        console.log('⌨️ R: Toggle repeat');
        break;
        
      case 'o':
        e.preventDefault();
        if (uiController && uiController.openFileDialog) {
          uiController.openFileDialog();
        }
        console.log('⌨️ O: Open files');
        break;
    }
  });
  
  console.log('✅ Keyboard shortcuts bound!');
}

console.log('✅ Emergency Fix loaded!');
