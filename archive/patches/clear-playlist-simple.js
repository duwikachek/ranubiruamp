/**
 * Simple Clear Playlist Fix
 * Direct approach - no fancy selectors
 */

console.log('🧹 Loading Simple Clear Playlist Fix...');

function initSimpleClear() {
  if (!window.retroAmp || !window.retroAmp.audioPlayer) {
    setTimeout(initSimpleClear, 500);
    return;
  }
  
  console.log('🎯 Simple Clear: Ready!');
  
  const player = window.retroAmp.audioPlayer;
  
  // Find MISC button
  const buttons = document.querySelectorAll('button');
  
  buttons.forEach(btn => {
    if (btn.textContent.trim() === 'MISC') {
      const newBtn = btn.cloneNode(true);
      btn.parentNode.replaceChild(newBtn, btn);
      
      newBtn.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        
        console.log('⚙️ MISC clicked!');
        
        const choice = prompt(`PLAYLIST OPTIONS:

1. Sort by Name
2. Sort by Duration  
3. Shuffle Playlist
4. Clear All Tracks ❌
5. Save Playlist (M3U)
6. Load Playlist (M3U)

Enter choice (1-6):`);
        
        if (!choice) return;
        
        if (choice === '4') {
          console.log('🗑️ Clear requested');
          
          if (confirm('Clear entire playlist? This cannot be undone!')) {
            console.log('✅ Confirmed');
            
            // Step 1: Stop playback
            player.stop();
            console.log('  ✓ Playback stopped');
            
            // Step 2: Clear data
            player.clearPlaylist();
            console.log('  ✓ Data cleared');
            
            // Step 3: Find and clear UI - TRY MULTIPLE METHODS
            let cleared = false;
            
            // Method 1: Direct querySelector with escaped brackets
            try {
              const container1 = document.querySelector('#module-playlist .space-y-\\[1px\\]');
              if (container1) {
                container1.innerHTML = '<div class="text-neonGreen text-sm p-4 text-center">✅ Playlist kosong. Klik ADD untuk menambah lagu.</div>';
                console.log('  ✓ UI cleared (method 1)');
                cleared = true;
              }
            } catch (e) {
              console.warn('  ✗ Method 1 failed:', e.message);
            }
            
            // Method 2: Find by parent class
            if (!cleared) {
              try {
                const module = document.getElementById('module-playlist');
                if (module) {
                  const container2 = module.querySelector('.space-y-\\[1px\\]');
                  if (container2) {
                    container2.innerHTML = '<div class="text-neonGreen text-sm p-4 text-center">✅ Playlist kosong. Klik ADD untuk menambah lagu.</div>';
                    console.log('  ✓ UI cleared (method 2)');
                    cleared = true;
                  }
                }
              } catch (e) {
                console.warn('  ✗ Method 2 failed:', e.message);
              }
            }
            
            // Method 3: Find all divs with space-y class
            if (!cleared) {
              try {
                const allDivs = document.querySelectorAll('div[class*="space-y"]');
                console.log(`  → Found ${allDivs.length} divs with space-y`);
                
                for (let div of allDivs) {
                  // Check if this div is inside playlist module
                  if (div.closest('#module-playlist')) {
                    // Check if it contains track items
                    const tracks = div.querySelectorAll('.flex.justify-between');
                    if (tracks.length > 0) {
                      div.innerHTML = '<div class="text-neonGreen text-sm p-4 text-center">✅ Playlist kosong. Klik ADD untuk menambah lagu.</div>';
                      console.log(`  ✓ UI cleared (method 3 - found ${tracks.length} tracks)`);
                      cleared = true;
                      break;
                    }
                  }
                }
              } catch (e) {
                console.warn('  ✗ Method 3 failed:', e.message);
              }
            }
            
            // Method 4: Nuclear option - find and delete all track divs
            if (!cleared) {
              try {
                const module = document.getElementById('module-playlist');
                if (module) {
                  const trackDivs = module.querySelectorAll('.flex.justify-between.items-center');
                  console.log(`  → Found ${trackDivs.length} track divs`);
                  
                  if (trackDivs.length > 0) {
                    trackDivs.forEach(div => div.remove());
                    
                    // Add empty message
                    const parent = module.querySelector('.overflow-y-auto');
                    if (parent) {
                      const firstChild = parent.firstElementChild;
                      if (firstChild) {
                        firstChild.innerHTML = '<div class="text-neonGreen text-sm p-4 text-center">✅ Playlist kosong. Klik ADD untuk menambah lagu.</div>';
                      }
                    }
                    
                    console.log('  ✓ UI cleared (method 4 - nuclear)');
                    cleared = true;
                  }
                }
              } catch (e) {
                console.warn('  ✗ Method 4 failed:', e.message);
              }
            }
            
            if (cleared) {
              alert('✅ Playlist cleared successfully!');
              console.log('🎉 SUCCESS - Playlist cleared!');
            } else {
              alert('⚠️ Playlist data cleared but UI may not update. Try refreshing the page.');
              console.error('❌ Could not clear UI');
            }
          }
        } else if (choice === '3') {
          // Shuffle
          if (player.playlist && player.playlist.length > 0) {
            const shuffled = [...player.playlist].sort(() => Math.random() - 0.5);
            player.setPlaylist(shuffled);
            alert('✅ Playlist shuffled!');
          }
        } else if (choice === '1' || choice === '2') {
          alert('⚠️ Sort feature coming soon!');
        } else if (choice === '5' || choice === '6') {
          alert('⚠️ M3U feature coming soon!');
        } else {
          alert('❌ Invalid choice!');
        }
      });
      
      console.log('✅ MISC button bound (simple clear)');
    }
  });
}

// Initialize
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initSimpleClear);
} else {
  initSimpleClear();
}

window.addEventListener('load', function() {
  setTimeout(initSimpleClear, 2000);
});

// Export
window.simpleClear = {
  rebind: initSimpleClear
};

console.log('✅ Simple Clear loaded!');
