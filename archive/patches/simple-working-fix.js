/**
 * Simple Working Fix
 * No complex code - just basic fixes that work
 */

console.log('🔧 Simple Fix: Loading...');

function simpleWorkingFix() {
  // Wait for app
  if (!window.retroAmp || !window.retroAmp.audioPlayer) {
    setTimeout(simpleWorkingFix, 500);
    return;
  }
  
  console.log('✅ Simple Fix: App ready');
  
  const player = window.retroAmp.audioPlayer;
  const ui = window.retroAmp.uiController;
  
  // Find all buttons
  const buttons = document.querySelectorAll('button');
  
  buttons.forEach(function(btn) {
    const text = btn.textContent.trim();
    
    // Fix MISC button
    if (text === 'MISC') {
      const newBtn = btn.cloneNode(true);
      btn.parentNode.replaceChild(newBtn, btn);
      
      newBtn.onclick = function(e) {
        e.preventDefault();
        e.stopPropagation();
        
        const choice = prompt('PLAYLIST OPTIONS:\n\n1. Sort by Name\n2. Sort by Duration\n3. Shuffle\n4. Clear All\n5. Save M3U\n6. Load M3U\n\nEnter (1-6):');
        
        if (choice === '4') {
          if (confirm('Clear all tracks?')) {
            player.stop();
            player.clearPlaylist();
            
            // Clear UI
            const module = document.getElementById('module-playlist');
            if (module) {
              const container = module.querySelector('.overflow-y-auto');
              if (container) {
                const firstChild = container.firstElementChild;
                if (firstChild) {
                  firstChild.innerHTML = '<div class="text-neonGreen text-sm p-4 text-center">Playlist kosong. Klik ADD atau drag files ke sini.</div>';
                }
              }
            }
            
            alert('Playlist cleared!');
          }
        } else if (choice === '3') {
          if (player.playlist && player.playlist.length > 0) {
            const shuffled = player.playlist.slice().sort(function() {
              return Math.random() - 0.5;
            });
            player.setPlaylist(shuffled);
            alert('Playlist shuffled!');
          }
        }
      };
      
      console.log('  ✓ MISC bound');
    }
    
    // Fix ADD button
    if (text === 'ADD') {
      const newBtn = btn.cloneNode(true);
      btn.parentNode.replaceChild(newBtn, btn);
      
      newBtn.onclick = function(e) {
        e.preventDefault();
        e.stopPropagation();
        
        // Try UI controller first
        if (ui && ui.openFileDialog) {
          ui.openFileDialog();
          return;
        }
        
        // Fallback: find file input
        const fileInput = document.querySelector('input[type="file"]');
        if (fileInput) {
          fileInput.click();
          return;
        }
        
        // Last resort: create new input
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'audio/*';
        input.multiple = true;
        
        input.onchange = function(evt) {
          const files = Array.from(evt.target.files);
          
          files.forEach(function(file) {
            const url = URL.createObjectURL(file);
            const track = {
              title: file.name.replace(/\.[^.]+$/, ''),
              artist: 'Unknown',
              url: url,
              duration: 0
            };
            player.addToPlaylist(track);
          });
          
          if (ui && ui.updatePlaylistUI) {
            ui.updatePlaylistUI(player.playlist);
          }
          
          alert(files.length + ' files added!');
        };
        
        input.click();
      };
      
      console.log('  ✓ ADD bound');
    }
  });
  
  // Enable drag and drop
  const module = document.getElementById('module-playlist');
  if (module) {
    module.ondragover = function(e) {
      e.preventDefault();
    };
    
    module.ondrop = function(e) {
      e.preventDefault();
      
      const files = Array.from(e.dataTransfer.files).filter(function(f) {
        return f.type.indexOf('audio') > -1;
      });
      
      if (files.length === 0) {
        alert('No audio files!');
        return;
      }
      
      files.forEach(function(file) {
        const url = URL.createObjectURL(file);
        const track = {
          title: file.name.replace(/\.[^.]+$/, ''),
          artist: 'Unknown',
          url: url,
          duration: 0
        };
        player.addToPlaylist(track);
      });
      
      if (ui && ui.updatePlaylistUI) {
        ui.updatePlaylistUI(player.playlist);
      }
      
      alert(files.length + ' files added!');
    };
    
    console.log('  ✓ Drag & drop enabled');
  }
  
  console.log('✅ Simple Fix: Complete!');
}

// Start
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', simpleWorkingFix);
} else {
  setTimeout(simpleWorkingFix, 1000);
}

window.addEventListener('load', function() {
  setTimeout(simpleWorkingFix, 2000);
});

console.log('✅ Simple Fix: Loaded!');
