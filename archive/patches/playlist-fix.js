/**
 * Playlist Fix - Fix playlist interactions
 * Makes playlist items clickable and buttons functional
 */

console.log('🎵 Loading Playlist Fix...');

// Wait for app to be ready
window.addEventListener('load', function() {
  setTimeout(initPlaylistFix, 1000);
});

document.addEventListener('retroamp:ready', function() {
  setTimeout(initPlaylistFix, 1000);
});

function initPlaylistFix() {
  if (!window.retroAmp || !window.retroAmp.audioPlayer) {
    console.warn('⚠️ Playlist Fix: App not ready, retrying...');
    setTimeout(initPlaylistFix, 500);
    return;
  }
  
  console.log('🔧 Playlist Fix: Binding playlist controls...');
  
  const player = window.retroAmp.audioPlayer;
  const uiController = window.retroAmp.uiController;
  
  // Bind playlist track items
  bindPlaylistItems(player);
  
  // Bind playlist buttons
  bindPlaylistButtons(player, uiController);
  
  // Listen for playlist updates
  document.addEventListener('audioplayer:playlistUpdated', function() {
    setTimeout(() => bindPlaylistItems(player), 100);
  });
  
  // Listen for track changes
  document.addEventListener('audioplayer:trackLoaded', function() {
    setTimeout(() => updatePlaylistHighlight(player), 100);
  });
  
  console.log('✅ Playlist Fix: Complete!');
}

function bindPlaylistItems(player) {
  const playlistContainer = document.querySelector('#module-playlist .space-y-\\[1px\\]');
  
  if (!playlistContainer) {
    console.warn('⚠️ Playlist container not found');
    return;
  }
  
  // Find all track items
  const trackItems = playlistContainer.querySelectorAll('div[class*="flex"][class*="justify-between"]');
  
  console.log(`🎵 Found ${trackItems.length} playlist items`);
  
  trackItems.forEach((item, index) => {
    // Remove old listeners by cloning
    const newItem = item.cloneNode(true);
    item.parentNode.replaceChild(newItem, item);
    
    // Add click listener
    newItem.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      
      console.log(`🎵 Track clicked: ${index}`);
      
      // Jump to track
      if (player.playlist && player.playlist[index]) {
        player.jumpToTrack(index);
        player.play();
        
        // Update highlight
        updatePlaylistHighlight(player);
      }
    });
    
    // Add hover effect
    newItem.style.cursor = 'pointer';
    
    newItem.addEventListener('mouseenter', function() {
      if (!this.classList.contains('bg-[#253974]')) {
        this.style.backgroundColor = '#1a2b4c';
      }
    });
    
    newItem.addEventListener('mouseleave', function() {
      if (!this.classList.contains('bg-[#253974]')) {
        this.style.backgroundColor = '';
      }
    });
  });
  
  console.log(`✅ ${trackItems.length} playlist items bound`);
}

function updatePlaylistHighlight(player) {
  const playlistContainer = document.querySelector('#module-playlist .space-y-\\[1px\\]');
  
  if (!playlistContainer) return;
  
  const trackItems = playlistContainer.querySelectorAll('div[class*="flex"][class*="justify-between"]');
  const currentIndex = player.currentIndex;
  
  trackItems.forEach((item, index) => {
    if (index === currentIndex) {
      // Highlight current track
      item.classList.remove('text-neonGreen');
      item.classList.add('bg-[#253974]', 'text-white', 'font-bold', 'border-l-2', 'border-neonGreen');
      
      // Add play icon if not present
      const span = item.querySelector('span:first-child');
      if (span && !span.textContent.includes('▶')) {
        const text = span.textContent;
        span.textContent = '▶ ' + text;
      }
    } else {
      // Remove highlight
      item.classList.add('text-neonGreen');
      item.classList.remove('bg-[#253974]', 'text-white', 'font-bold', 'border-l-2', 'border-neonGreen');
      
      // Remove play icon
      const span = item.querySelector('span:first-child');
      if (span && span.textContent.includes('▶')) {
        span.textContent = span.textContent.replace('▶ ', '');
      }
    }
  });
}

function bindPlaylistButtons(player, uiController) {
  const buttons = document.querySelectorAll('button');
  
  buttons.forEach(btn => {
    const text = btn.textContent.trim();
    
    // ADD Button
    if (text === 'ADD') {
      const newBtn = btn.cloneNode(true);
      btn.parentNode.replaceChild(newBtn, btn);
      
      newBtn.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        console.log('➕ ADD clicked');
        
        if (uiController && uiController.openFileDialog) {
          uiController.openFileDialog();
        } else {
          // Fallback
          const fileInput = document.querySelector('input[type="file"]');
          if (fileInput) fileInput.click();
        }
      });
      
      console.log('  ✓ ADD button bound');
    }
    
    // REM Button (Remove)
    else if (text === 'REM') {
      const newBtn = btn.cloneNode(true);
      btn.parentNode.replaceChild(newBtn, btn);
      
      newBtn.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        console.log('➖ REM clicked');
        
        // Remove current track
        if (player.playlist && player.playlist.length > 0) {
          const currentIndex = player.currentIndex;
          player.removeFromPlaylist(currentIndex);
          
          // Update UI
          setTimeout(() => {
            if (uiController && uiController.updatePlaylistUI) {
              uiController.updatePlaylistUI(player.playlist);
            }
            bindPlaylistItems(player);
          }, 100);
        }
      });
      
      console.log('  ✓ REM button bound');
    }
    
    // SEL Button (Select all)
    else if (text === 'SEL') {
      const newBtn = btn.cloneNode(true);
      btn.parentNode.replaceChild(newBtn, btn);
      
      newBtn.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        console.log('☑️ SEL clicked');
        
        // TODO: Implement select all functionality
        alert('Select All - Feature coming soon!');
      });
      
      console.log('  ✓ SEL button bound');
    }
    
    // MISC Button
    else if (text === 'MISC') {
      const newBtn = btn.cloneNode(true);
      btn.parentNode.replaceChild(newBtn, btn);
      
      newBtn.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        console.log('⚙️ MISC clicked');
        
        // Show options menu
        const options = [
          'Sort by Name',
          'Sort by Duration',
          'Shuffle Playlist',
          'Clear Playlist',
          'Save Playlist (M3U)',
          'Load Playlist (M3U)'
        ];
        
        const choice = prompt('Playlist Options:\n\n' + options.map((opt, i) => `${i+1}. ${opt}`).join('\n') + '\n\nEnter number (1-6):');
        
        if (choice === '4') {
          // Clear playlist
          if (confirm('Clear entire playlist?')) {
            player.clearPlaylist();
            console.log('🗑️ Playlist cleared');
          }
        } else if (choice === '3') {
          // Shuffle playlist
          const shuffled = [...player.playlist].sort(() => Math.random() - 0.5);
          player.setPlaylist(shuffled);
          console.log('🔀 Playlist shuffled');
        }
      });
      
      console.log('  ✓ MISC button bound');
    }
    
    // LIST OPTS Button
    else if (text === 'LIST OPTS') {
      const newBtn = btn.cloneNode(true);
      btn.parentNode.replaceChild(newBtn, btn);
      
      newBtn.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        console.log('📋 LIST OPTS clicked');
        
        alert('List Options - Feature coming soon!');
      });
      
      console.log('  ✓ LIST OPTS button bound');
    }
  });
}

// Export for debugging
window.playlistFix = {
  rebind: initPlaylistFix,
  updateHighlight: updatePlaylistHighlight
};

console.log('✅ Playlist Fix loaded! Type playlistFix.rebind() to manually rebind.');
