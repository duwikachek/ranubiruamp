/**
 * MISC Button Fix - Simple and Direct
 * Fixes the MISC button functionality for clearing playlist
 */

console.log('🔧 Loading MISC Button Fix...');

// Wait for app to be ready
function initMiscFix() {
  if (!window.retroAmp || !window.retroAmp.audioPlayer) {
    setTimeout(initMiscFix, 500);
    return;
  }
  
  console.log('🎯 MISC Fix: Binding MISC button...');
  
  const player = window.retroAmp.audioPlayer;
  const uiController = window.retroAmp.uiController;
  
  // Find all buttons
  const buttons = document.querySelectorAll('button');
  
  buttons.forEach(btn => {
    const text = btn.textContent.trim();
    
    if (text === 'MISC') {
      // Clone to remove old listeners
      const newBtn = btn.cloneNode(true);
      btn.parentNode.replaceChild(newBtn, btn);
      
      newBtn.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        
        console.log('⚙️ MISC button clicked!');
        
        // Create a more user-friendly menu
        const menuText = `
═══════════════════════════════════
        PLAYLIST OPTIONS
═══════════════════════════════════

1. Sort by Name
2. Sort by Duration  
3. Shuffle Playlist
4. Clear All Tracks ❌
5. Save Playlist (M3U)
6. Load Playlist (M3U)

═══════════════════════════════════
Enter your choice (1-6):
        `.trim();
        
        const choice = prompt(menuText);
        
        console.log(`User choice: ${choice}`);
        
        if (!choice) {
          console.log('❌ User cancelled');
          return;
        }
        
        switch(choice) {
          case '1':
            // Sort by name
            if (player.playlist && player.playlist.length > 0) {
              const sorted = [...player.playlist].sort((a, b) => {
                const nameA = a.title || a.name || '';
                const nameB = b.title || b.name || '';
                return nameA.localeCompare(nameB);
              });
              player.setPlaylist(sorted);
              
              // Update UI
              if (uiController && uiController.updatePlaylistUI) {
                uiController.updatePlaylistUI(sorted);
              }
              
              alert('✅ Playlist sorted by name!');
              console.log('✅ Playlist sorted by name');
            } else {
              alert('⚠️ Playlist is empty!');
            }
            break;
            
          case '2':
            // Sort by duration
            if (player.playlist && player.playlist.length > 0) {
              const sorted = [...player.playlist].sort((a, b) => {
                const durA = a.duration || 0;
                const durB = b.duration || 0;
                return durA - durB;
              });
              player.setPlaylist(sorted);
              
              // Update UI
              if (uiController && uiController.updatePlaylistUI) {
                uiController.updatePlaylistUI(sorted);
              }
              
              alert('✅ Playlist sorted by duration!');
              console.log('✅ Playlist sorted by duration');
            } else {
              alert('⚠️ Playlist is empty!');
            }
            break;
            
          case '3':
            // Shuffle playlist
            if (player.playlist && player.playlist.length > 0) {
              const shuffled = [...player.playlist].sort(() => Math.random() - 0.5);
              player.setPlaylist(shuffled);
              
              // Update UI
              if (uiController && uiController.updatePlaylistUI) {
                uiController.updatePlaylistUI(shuffled);
              }
              
              alert('✅ Playlist shuffled!');
              console.log('🔀 Playlist shuffled');
            } else {
              alert('⚠️ Playlist is empty!');
            }
            break;
            
          case '4':
            // Clear playlist - THIS IS THE IMPORTANT ONE
            console.log('🗑️ Attempting to clear playlist...');
            
            const confirmText = 'Are you sure you want to clear ALL tracks?\n\nThis cannot be undone!';
            
            if (confirm(confirmText)) {
              console.log('✅ User confirmed clear');
              
              try {
                // Stop playback first
                player.stop();
                
                // Clear the playlist
                player.clearPlaylist();
                
                console.log('✅ player.clearPlaylist() called');
                
                // Force update UI
                if (uiController && uiController.updatePlaylistUI) {
                  console.log('🔄 Updating UI...');
                  uiController.updatePlaylistUI([]);
                }
                
                // Clear playlist container manually as backup
                // The playlist items are in: #module-playlist .space-y-\[1px\]
                const playlistContainer = document.querySelector('#module-playlist .space-y-\\[1px\\]');
                if (playlistContainer) {
                  playlistContainer.innerHTML = '<div class="text-neonGreen text-sm p-4 text-center">Playlist kosong. Klik ADD untuk menambah lagu.</div>';
                  console.log('✅ Playlist UI cleared manually');
                } else {
                  console.warn('⚠️ Playlist container not found for manual clear');
                }
                
                alert('✅ Playlist cleared successfully!');
                console.log('🎉 Playlist cleared!');
                
              } catch (error) {
                console.error('❌ Error clearing playlist:', error);
                alert('❌ Error clearing playlist: ' + error.message);
              }
            } else {
              console.log('❌ User cancelled clear');
            }
            break;
            
          case '5':
            // Save playlist
            alert('💾 Save Playlist feature coming soon!');
            console.log('💾 Save playlist requested');
            break;
            
          case '6':
            // Load playlist
            alert('📂 Load Playlist feature coming soon!');
            console.log('📂 Load playlist requested');
            break;
            
          default:
            alert('⚠️ Invalid choice! Please enter 1-6');
            console.log('❌ Invalid choice:', choice);
        }
      });
      
      console.log('✅ MISC button bound successfully!');
    }
  });
}

// Start initialization
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initMiscFix);
} else {
  initMiscFix();
}

window.addEventListener('load', function() {
  setTimeout(initMiscFix, 1500);
});

// Export for manual rebinding
window.miscFix = {
  rebind: initMiscFix
};

console.log('✅ MISC Button Fix loaded!');
