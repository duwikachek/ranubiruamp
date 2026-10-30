/**
 * ULTIMATE FIX - All-in-One Solution
 * Fixes: MISC button, ADD button, Clear playlist, File picker
 */

console.log('🚀 ULTIMATE FIX: Loading...');

function ultimateFix() {
  // Wait for app
  if (!window.retroAmp || !window.retroAmp.audioPlayer || !window.retroAmp.uiController) {
    console.log('⏳ Waiting for app...');
    setTimeout(ultimateFix, 500);
    return;
  }
  
  console.log('🎯 ULTIMATE FIX: Starting...');
  
  const player = window.retroAmp.audioPlayer;
  const ui = window.retroAmp.uiController;
  
  // ============================================
  // FIX 1: MISC BUTTON + CLEAR PLAYLIST
  // ============================================
  
  function fixMiscButton() {
    console.log('🔧 Fixing MISC button...');
    
    const buttons = document.querySelectorAll('button');
    let found = false;
    
    buttons.forEach(btn => {
      if (btn.textContent.trim() === 'MISC') {
        found = true;
        
        // Clone to remove old listeners
        const newBtn = btn.cloneNode(true);
        btn.parentNode.replaceChild(newBtn, btn);
        
        newBtn.addEventListener('click', function(e) {
          e.preventDefault();
          e.stopPropagation();
          console.log('⚙️ MISC clicked');
          
          const menu = `PLAYLIST OPTIONS:

1. Sort by Name
2. Sort by Duration  
3. Shuffle Playlist
4. Clear All Tracks ❌
5. Save Playlist (M3U)
6. Load Playlist (M3U)

Enter choice (1-6):`;
          
          const choice = prompt(menu);
          
          if (choice === '4') {
            // CLEAR PLAYLIST
            if (confirm('Clear entire playlist?\n\nThis cannot be undone!')) {
              console.log('🗑️ Clearing playlist...');
              
              // 1. Stop playback
              player.stop();
              
              // 2. Clear data
              player.clearPlaylist();
              console.log('  ✓ Data cleared');
              
              // 3. Clear UI - DIRECT METHOD
              try {
                const module = document.getElementById('module-playlist');
                if (module) {
                  // Find the scrollable container
                  const scrollContainer = module.querySelector('.overflow-y-auto');
                  if (scrollContainer) {
                    // Find the space-y div
                    const tracksContainer = scrollContainer.firstElementChild;
                    if (tracksContainer) {
                      tracksContainer.innerHTML = '<div class="text-neonGreen text-sm p-4 text-center">✅ Playlist kosong. Klik ADD untuk menambah lagu.</div>';
                      console.log('  ✓ UI cleared');
                      alert('✅ Playlist cleared successfully!');
                    }
                  }
                }
              } catch (error) {
                console.error('  ✗ UI clear error:', error);
                alert('⚠️ Playlist data cleared but UI not updated. Refresh page (F5).');
              }
            }
          } else if (choice === '3') {
            // SHUFFLE
            if (player.playlist && player.playlist.length > 0) {
              const shuffled = [...player.playlist].sort(() => Math.random() - 0.5);
              player.setPlaylist(shuffled);
              alert('✅ Playlist shuffled!');
            } else {
              alert('⚠️ Playlist is empty!');
            }
          } else if (choice === '1' || choice === '2' || choice === '5' || choice === '6') {
            alert('⚠️ Feature coming soon!');
          }
        });
        
        console.log('  ✓ MISC button bound');
      }
    });
    
    if (!found) {
      console.warn('  ✗ MISC button not found');
    }
  }
  
  // ============================================
  // FIX 2: ADD BUTTON + FILE PICKER
  // ============================================
  
  function fixAddButton() {
    console.log('🔧 Fixing ADD button...');
    
    const buttons = document.querySelectorAll('button');
    let found = false;
    
    buttons.forEach(btn => {
      if (btn.textContent.trim() === 'ADD') {
        found = true;
        
        // Clone to remove old listeners
        const newBtn = btn.cloneNode(true);
        btn.parentNode.replaceChild(newBtn, btn);
        
        newBtn.addEventListener('click', function(e) {
          e.preventDefault();
          e.stopPropagation();
          console.log('➕ ADD clicked');
          
          // Try multiple methods
          let opened = false;
          
          // Method 1: UI Controller
          if (ui && ui.openFileDialog) {
            try {
              ui.openFileDialog();
              console.log('  ✓ File dialog opened (method 1)');
              opened = true;
              return;
            } catch (err) {
              console.warn('  ✗ Method 1 failed:', err.message);
            }
          }
          
          // Method 2: Find existing file input
          if (!opened) {
            const existingInput = document.querySelector('input[type="file"][accept*="audio"]');
            if (existingInput) {
              try {
                existingInput.click();
                console.log('  ✓ File dialog opened (method 2)');
                opened = true;
                return;
              } catch (err) {
                console.warn('  ✗ Method 2 failed:', err.message);
              }
            }
          }
          
          // Method 3: Create new file input
          if (!opened) {
            try {
              const input = document.createElement('input');
              input.type = 'file';
              input.accept = 'audio/*,.mp3,.wav,.ogg,.m4a,.flac';
              input.multiple = true;
              input.style.display = 'none';
              document.body.appendChild(input);
              
              input.addEventListener('change', function(evt) {
                const files = Array.from(evt.target.files);
                console.log(`  ✓ ${files.length} files selected`);
                
                // Load files
                files.forEach(file => {
                  const url = URL.createObjectURL(file);
                  const track = {
                    title: file.name.replace(/\.[^/.]+$/, ''),
                    artist: 'Unknown Artist',
                    url: url,
                    duration: 0,
                    file: file
                  };
                  
                  player.addToPlaylist(track);
                  console.log(`    → Added: ${track.title}`);
                });
                
                // Update UI
                if (ui && ui.updatePlaylistUI) {
                  ui.updatePlaylistUI(player.playlist);
                }
                
                // Cleanup
                document.body.removeChild(input);
                
                alert(`✅ ${files.length} files added to playlist!`);
              });
              
              input.click();
              console.log('  ✓ File dialog opened (method 3)');
            } catch (err) {
              console.error('  ✗ Method 3 failed:', err.message);
              alert('❌ Could not open file dialog. Try drag & drop instead.');
            }
          }
        });
        
        console.log('  ✓ ADD button bound');
      }
    });
    
    if (!found) {
      console.warn('  ✗ ADD button not found');
    }
  }
  
  // ============================================
  // FIX 3: DRAG & DROP
  // ============================================
  
  function fixDragDrop() {
    console.log('🔧 Fixing drag & drop...');
    
    const module = document.getElementById('module-playlist');
    if (!module) {
      console.warn('  ✗ Playlist module not found');
      return;
    }
    
    // Prevent default drag behavior
    module.addEventListener('dragover', function(e) {
      e.preventDefault();
      e.stopPropagation();
      module.style.opacity = '0.8';
    });
    
    module.addEventListener('dragleave', function(e) {
      e.preventDefault();
      e.stopPropagation();
      module.style.opacity = '1';
    });
    
    // Handle drop
    module.addEventListener('drop', function(e) {
      e.preventDefault();
      e.stopPropagation();
      module.style.opacity = '1';
      
      console.log('📂 Files dropped');
      
      const files = Array.from(e.dataTransfer.files).filter(f => f.type.startsWith('audio/'));
      
      if (files.length === 0) {
        alert('⚠️ No audio files detected!');
        return;
      }
      
      console.log(`  ✓ ${files.length} audio files detected`);
      
      files.forEach(file => {
        const url = URL.createObjectURL(file);
        const track = {
          title: file.name.replace(/\.[^/.]+$/, ''),
          artist: 'Unknown Artist',
          url: url,
          duration: 0,
          file: file
        };
        
        player.addToPlaylist(track);
        console.log(`    → Added: ${track.title}`);
      });
      
      // Update UI
      if (ui && ui.updatePlaylistUI) {
        ui.updatePlaylistUI(player.playlist);
      }
      
      alert(`✅ ${files.length} files added to playlist!`);
    });
    
    console.log('  ✓ Drag & drop enabled');
  }
  
  // ============================================
  // RUN ALL FIXES
  // ============================================
  
  fixMiscButton();
  fixAddButton();
  fixDragDrop();
  
  console.log('✅ ULTIMATE FIX: Complete!');
}

// Initialize
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', ultimateFix);
} else {
  ultimateFix();
}

window.addEventListener('load', function() {
  setTimeout(ultimateFix, 2500);
});

// Export for manual rebind
window.ultimateFix = {
  rebind: ultimateFix
};

console.log('✅ ULTIMATE FIX: Loaded!');
