/**
 * SpectrumVisualizer - Real-time Audio Spectrum Analyzer
 * Creates animated frequency bars with peak indicators
 */

class SpectrumVisualizer {
  constructor(audioPlayer, containerId) {
    this.audioPlayer = audioPlayer;
    this.container = document.getElementById(containerId);
    this.bars = [];
    this.peaks = [];
    this.peakHoldTime = 500; // ms
    this.peakFallSpeed = 0.5; // units per frame
    this.barCount = 14;
    this.isAnimating = false;
    this.animationId = null;
    this.smoothingFactor = 0.7; // 0-1, higher = smoother
    this.previousValues = [];
    
    this.init();
  }
  
  init() {
    if (!this.container) {
      console.error('Spectrum container not found');
      return;
    }
    
    // Get bar elements
    this.bars = Array.from(this.container.querySelectorAll('.spectrum-bar-fill'));
    this.peaks = Array.from(this.container.querySelectorAll('.spectrum-peak-cap'));
    
    // Initialize peak data
    this.peakData = this.peaks.map(() => ({
      value: 0,
      holdUntil: 0
    }));
    
    // Initialize previous values for smoothing
    this.previousValues = new Array(this.barCount).fill(0);
    
    // Start animation
    this.start();
  }
  
  start() {
    if (this.isAnimating) return;
    this.isAnimating = true;
    this.animate();
  }
  
  stop() {
    this.isAnimating = false;
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
      this.animationId = null;
    }
  }
  
  animate() {
    if (!this.isAnimating) return;
    
    this.update();
    this.animationId = requestAnimationFrame(() => this.animate());
  }
  
  update() {
    const frequencyData = this.audioPlayer.getFrequencyData();
    
    if (!frequencyData || frequencyData.length === 0) {
      // If no data, show demo animation
      this.updateDemo();
      return;
    }
    
    // Group frequency bins into bars
    const barValues = this.groupFrequencies(frequencyData);
    
    // Update each bar
    barValues.forEach((value, index) => {
      if (index >= this.bars.length) return;
      
      // Apply smoothing
      const smoothedValue = this.smoothValue(value, index);
      
      // Update bar height (0-100%)
      const heightPercent = Math.min(100, smoothedValue);
      this.bars[index].style.height = `${heightPercent}%`;
      
      // Update peak indicator
      this.updatePeak(index, heightPercent);
    });
  }
  
  updateDemo() {
    // Demo animation when no audio is playing
    const now = Date.now();
    
    this.bars.forEach((bar, index) => {
      // Create wave pattern
      const phase = (now / 1000) + (index * 0.3);
      const base = Math.sin(phase) * 30 + 50;
      const variation = Math.sin(phase * 2) * 20;
      const height = Math.max(10, Math.min(95, base + variation));
      
      bar.style.height = `${height}%`;
      this.updatePeak(index, height);
    });
  }
  
  groupFrequencies(frequencyData) {
    const barValues = [];
    const binCount = frequencyData.length;
    const binsPerBar = Math.floor(binCount / this.barCount);
    
    for (let i = 0; i < this.barCount; i++) {
      const startBin = i * binsPerBar;
      const endBin = Math.min(startBin + binsPerBar, binCount);
      
      // Calculate average for this frequency range
      let sum = 0;
      for (let j = startBin; j < endBin; j++) {
        sum += frequencyData[j];
      }
      
      const average = sum / (endBin - startBin);
      
      // Convert to percentage (0-100)
      // Assuming frequency data is 0-255
      const percent = (average / 255) * 100;
      
      // Apply logarithmic scaling for better visualization
      const scaled = Math.pow(percent / 100, 0.7) * 100;
      
      barValues.push(scaled);
    }
    
    return barValues;
  }
  
  smoothValue(newValue, index) {
    const oldValue = this.previousValues[index];
    const smoothed = (oldValue * this.smoothingFactor) + (newValue * (1 - this.smoothingFactor));
    this.previousValues[index] = smoothed;
    return smoothed;
  }
  
  updatePeak(index, currentHeight) {
    if (index >= this.peaks.length) return;
    
    const now = Date.now();
    const peakInfo = this.peakData[index];
    
    // If current height exceeds peak, update peak
    if (currentHeight >= peakInfo.value) {
      peakInfo.value = currentHeight;
      peakInfo.holdUntil = now + this.peakHoldTime;
    } else if (now > peakInfo.holdUntil) {
      // Peak fall
      peakInfo.value = Math.max(currentHeight, peakInfo.value - this.peakFallSpeed);
    }
    
    // Position peak indicator
    this.peaks[index].style.bottom = `${peakInfo.value}%`;
  }
  
  reset() {
    this.bars.forEach(bar => {
      bar.style.height = '0%';
    });
    
    this.peaks.forEach((peak, index) => {
      peak.style.bottom = '0%';
      this.peakData[index] = { value: 0, holdUntil: 0 };
    });
    
    this.previousValues.fill(0);
  }
  
  setSmoothingFactor(factor) {
    this.smoothingFactor = Math.max(0, Math.min(1, factor));
  }
  
  setPeakFallSpeed(speed) {
    this.peakFallSpeed = Math.max(0, speed);
  }
  
  setPeakHoldTime(time) {
    this.peakHoldTime = Math.max(0, time);
  }
}

// Export
window.SpectrumVisualizer = SpectrumVisualizer;
