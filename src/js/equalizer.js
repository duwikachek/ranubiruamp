/**
 * Equalizer - 10-Band Graphic Equalizer with Preamp
 * Provides frequency control using Web Audio API BiquadFilterNodes
 */

class Equalizer {
  constructor(audioContext) {
    this.audioContext = audioContext;
    this.enabled = true;
    this.autoEQ = false;
    this.preampGain = 0; // -12 to +12 dB
    
    // 10-band frequencies (Hz)
    this.frequencies = [60, 170, 310, 600, 1000, 3000, 6000, 12000, 14000, 16000];
    
    // Initialize gains for each band (dB)
    this.gains = new Array(10).fill(0); // -12 to +12 dB
    
    // Filter nodes
    this.filters = [];
    this.preampNode = null;
    this.inputNode = null;
    this.outputNode = null;
    
    // Presets
    this.presets = {
      'Flat': [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      'Rock': [5, 4, -3, -4, -1, 2, 4, 5, 5, 5],
      'Pop': [-1, 3, 4, 4, 3, 0, -1, -1, -1, -1],
      'Jazz': [4, 3, 1, 2, -1, -1, 0, 1, 3, 4],
      'Classical': [5, 4, 3, 2, -1, -1, 0, 2, 3, 4],
      'Bass Boost': [8, 6, 4, 2, 0, -1, -2, -3, -3, -3],
      'Treble Boost': [-3, -3, -2, -1, 0, 2, 4, 6, 8, 8],
      'Vocal': [-2, -3, -2, 1, 3, 3, 2, 1, 0, -1],
      'Electronic': [5, 4, 1, 0, -2, 2, 1, 2, 5, 6],
      'Latin': [4, 3, 0, 0, -2, -2, -2, 0, 4, 5]
    };
    
    this.currentPreset = 'Flat';
    
    this.init();
  }
  
  init() {
    if (!this.audioContext) {
      console.warn('AudioContext not provided for Equalizer');
      return;
    }
    
    try {
      // Create preamp gain node
      this.preampNode = this.audioContext.createGain();
      this.preampNode.gain.value = this.dbToGain(this.preampGain);
      
      // Create input and output nodes
      this.inputNode = this.audioContext.createGain();
      this.outputNode = this.audioContext.createGain();
      
      // Create filter for each frequency band
      this.frequencies.forEach((freq, index) => {
        const filter = this.audioContext.createBiquadFilter();
        filter.type = 'peaking';
        filter.frequency.value = freq;
        filter.Q.value = 1.0; // Bandwidth
        filter.gain.value = 0;
        
        this.filters.push(filter);
      });
      
      // Connect the chain: input -> preamp -> filters -> output
      this.inputNode.connect(this.preampNode);
      
      let previousNode = this.preampNode;
      this.filters.forEach(filter => {
        previousNode.connect(filter);
        previousNode = filter;
      });
      
      previousNode.connect(this.outputNode);
      
    } catch (error) {
      console.error('Error initializing equalizer:', error);
    }
  }
  
  // Connect equalizer to audio chain
  connect(sourceNode, destinationNode) {
    if (this.enabled) {
      sourceNode.disconnect();
      sourceNode.connect(this.inputNode);
      this.outputNode.connect(destinationNode);
    } else {
      sourceNode.connect(destinationNode);
    }
  }
  
  // Set gain for specific band (0-9)
  setBandGain(bandIndex, gainDB) {
    if (bandIndex < 0 || bandIndex >= this.filters.length) {
      console.error('Invalid band index:', bandIndex);
      return;
    }
    
    // Clamp gain between -12 and +12 dB
    gainDB = Math.max(-12, Math.min(12, gainDB));
    this.gains[bandIndex] = gainDB;
    
    if (this.filters[bandIndex]) {
      this.filters[bandIndex].gain.value = gainDB;
    }
    
    this.dispatchEvent('bandChanged', { bandIndex, gain: gainDB });
  }
  
  // Set preamp gain
  setPreampGain(gainDB) {
    gainDB = Math.max(-12, Math.min(12, gainDB));
    this.preampGain = gainDB;
    
    if (this.preampNode) {
      this.preampNode.gain.value = this.dbToGain(gainDB);
    }
    
    this.dispatchEvent('preampChanged', { gain: gainDB });
  }
  
  // Get gain for specific band
  getBandGain(bandIndex) {
    return this.gains[bandIndex] || 0;
  }
  
  // Get all band gains
  getAllGains() {
    return [...this.gains];
  }
  
  // Reset all bands to 0
  reset() {
    this.gains.fill(0);
    this.filters.forEach(filter => {
      filter.gain.value = 0;
    });
    this.setPreampGain(0);
    this.currentPreset = 'Flat';
    this.dispatchEvent('reset');
  }
  
  // Apply preset
  applyPreset(presetName) {
    if (!this.presets[presetName]) {
      console.error('Preset not found:', presetName);
      return;
    }
    
    const preset = this.presets[presetName];
    preset.forEach((gain, index) => {
      this.setBandGain(index, gain);
    });
    
    this.currentPreset = presetName;
    this.dispatchEvent('presetApplied', { preset: presetName, gains: preset });
  }
  
  // Save custom preset
  savePreset(name) {
    this.presets[name] = [...this.gains];
    this.currentPreset = name;
    this.dispatchEvent('presetSaved', { preset: name, gains: this.gains });
  }
  
  // Get available presets
  getPresets() {
    return Object.keys(this.presets);
  }
  
  // Toggle EQ on/off
  toggle() {
    this.enabled = !this.enabled;
    
    // When disabled, bypass filters by setting gain to 0
    if (!this.enabled) {
      this.filters.forEach(filter => {
        filter.gain.value = 0;
      });
      if (this.preampNode) {
        this.preampNode.gain.value = 1;
      }
    } else {
      // Restore gains
      this.filters.forEach((filter, index) => {
        filter.gain.value = this.gains[index];
      });
      if (this.preampNode) {
        this.preampNode.gain.value = this.dbToGain(this.preampGain);
      }
    }
    
    this.dispatchEvent('toggled', { enabled: this.enabled });
  }
  
  // Enable/Disable
  setEnabled(enabled) {
    if (this.enabled !== enabled) {
      this.toggle();
    }
  }
  
  // Auto EQ (analyze and adjust based on frequency content)
  toggleAutoEQ() {
    this.autoEQ = !this.autoEQ;
    this.dispatchEvent('autoEQChanged', { autoEQ: this.autoEQ });
  }
  
  // Convert dB to linear gain
  dbToGain(db) {
    return Math.pow(10, db / 20);
  }
  
  // Convert linear gain to dB
  gainToDb(gain) {
    return 20 * Math.log10(gain);
  }
  
  // Get frequency response curve (for visualization)
  getResponseCurve() {
    const points = 100;
    const curve = [];
    const nyquist = this.audioContext.sampleRate / 2;
    
    for (let i = 0; i < points; i++) {
      const freq = (i / points) * nyquist;
      let response = this.dbToGain(this.preampGain);
      
      // Calculate combined response from all filters
      this.filters.forEach((filter, index) => {
        if (this.enabled && this.gains[index] !== 0) {
          const Q = filter.Q.value;
          const centerFreq = filter.frequency.value;
          const gain = this.gains[index];
          
          // Simplified peaking EQ response calculation
          const w = freq / centerFreq;
          const w2 = w * w;
          const denom = Math.sqrt((w2 - 1) * (w2 - 1) + w2 / (Q * Q));
          const magnitude = Math.pow(10, gain / 20) / denom;
          
          response *= magnitude;
        }
      });
      
      curve.push({
        frequency: freq,
        gain: this.gainToDb(response)
      });
    }
    
    return curve;
  }
  
  // Event System
  dispatchEvent(eventName, data = {}) {
    const event = new CustomEvent(`equalizer:${eventName}`, { detail: data });
    document.dispatchEvent(event);
  }
}

// Export
window.Equalizer = Equalizer;
