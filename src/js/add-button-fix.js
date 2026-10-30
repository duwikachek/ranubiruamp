/**
 * ADD Button Fix
 * Makes ADD button work for adding music files
 */

console.log('➕ Loading ADD Button Fix...');

function initAddButtonFix() {
  if (!window.retroAmp || !window.retroAmp.uiController) {
    setTimeout(initAddButtonFix, 500);
    return;
  }
  
  console.log('🔧 ADD Fix: Binding ADD buttons...');
  
  const uiController = window.retroAmp.uiController;
  
  // Find ALL buttons with text "ADD"
  const allButtons = document.querySelectorAll('button');
  let addButtonsFound = 0;
  
  allButtons.forEach(btn => {
    const text = btn.textContent.trim();
    
    if (text === 'ADD') {
      addButtonsFound++;
      
      // Clone to remove old listeners
      const newBtn = btn.cloneNode(true);
      btn.parentNode.replaceChild(newBtn, btn);
      
      newBtn.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        
        console.log('➕ ADD button clicked!');
        
        // Method 1: Use uiController's openFileDialog
        if (uiController && uiController.openFileDialog) {
          console.log('  → Opening file dialog (method 1)...');
          uiController.openFileDialog();
          return;
        }
        
        // Method 2: Find and click file input directly
        const fileInput = document.querySelector('input[type="file"][accept="audio/*"]');
        if (fileInput) {
          console.log('  → Opening file dialog (method 2)...');
          fileInput.click();
          return;
        }
        
        // Method 3: Create new file input
        console.log('  → Creating new file input (method 3)...');
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'audio/*,.mp3,.wav,.ogg,.m4a,.flac';
        input.multiple = true;
        
        input.addEventListener('change', function(e) {
          const files = Array.from(e.target.files);
          console.log(`  ✓ ${files.length} files selected`);
          
          if (uiController && uiController.loadFiles) {
            uiController.loadFiles(files);
          } else if (window.retroAmp && window.retroAmp.audioPlayer) {
            // Direct load
            files.forEach(file => {
              const url = URL.createObjectURL(file);
              const track = {
                title: file.name.replace(/\.[^/.]+$/, ''),
                artist: 'Unknown',
                url: url,
                duration: 0
              };
              window.retroAmp.audioPlayer.addToPlaylist(track);
            });
            
            // Update UI if available
            if (uiController && uiController.updatePlaylistUI) {
              uiController.updatePlaylistUI(window.retroAmp.audioPlayer.playlist);
            }
          }
        });
        
        input.click();
      });
      
      console.log(`  ✓ ADD button ${addButtonsFound} bound`);
    }
  });
  
  if (addButtonsFound > 0) {
    console.log(`✅ ADD Fix: ${addButtonsFound} ADD buttons bound successfully!`);
  } else {
    console.warn('⚠️ ADD Fix: No ADD buttons found!');
  }
}

// Initialize
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initAddButtonFix);
} else {
  initAddButtonFix();
}

window.addEventListener('load', function() {
  setTimeout(initAddButtonFix, 2000);
});

// Export
window.addButtonFix = {
  rebind: initAddButtonFix
};

console.log('✅ ADD Button Fix loaded!');
