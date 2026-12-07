/**
 * Generative Lo-Fi Ambient Audio Engine + Tactile UI Haptic Micro-Sounds using Web Audio API.
 * Synthesizes chillout ambient chords and subtle futuristic UI hover blips / clicks.
 * 100% self-contained with zero external audio assets.
 */

class LoFiSoundEngine {
  private ctx: AudioContext | null = null;
  private isPlaying: boolean = false;
  private masterGain: GainNode | null = null;
  private filterNode: BiquadFilterNode | null = null;
  private analyserNode: AnalyserNode | null = null;
  private intervalId: number | null = null;
  private step: number = 0;
  private autoStartAttached: boolean = false;
  private lastHoverTime: number = 0;

  // Aesthetic Lo-Fi chord progressions (frequencies in Hz)
  private chordProgression: number[][] = [
    [130.81, 196.00, 246.94, 293.66, 329.63], // Cmaj9
    [110.00, 164.81, 196.00, 246.94, 261.63], // Am9
    [87.31, 130.81, 164.81, 220.00, 261.63],  // Fmaj7
    [98.00, 146.83, 196.00, 261.63, 293.66],  // Gsus4
  ];

  private initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();

      // Master Gain for Background Music
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.2, this.ctx.currentTime);

      // Lowpass Filter for that warm, muted lo-fi vinyl tone
      this.filterNode = this.ctx.createBiquadFilter();
      this.filterNode.type = 'lowpass';
      this.filterNode.frequency.setValueAtTime(1400, this.ctx.currentTime);
      this.filterNode.Q.setValueAtTime(2.2, this.ctx.currentTime);

      // Analyser for soundwave UI visualization
      this.analyserNode = this.ctx.createAnalyser();
      this.analyserNode.fftSize = 64;

      this.filterNode.connect(this.masterGain);
      this.masterGain.connect(this.analyserNode);
      this.analyserNode.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  // Play subtle futuristic UI hover blip on interactive elements
  public playHoverBlip(freqModifier = 0) {
    try {
      this.initContext();
      if (!this.ctx) return;

      const now = performance.now();
      if (now - this.lastHoverTime < 35) return; // Debounce rapid micro-movements
      this.lastHoverTime = now;

      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      // Subtle, high-end organic sine blip (1100Hz -> 850Hz)
      osc.type = 'sine';
      const baseFreq = 1150 + freqModifier;
      osc.frequency.setValueAtTime(baseFreq, t);
      osc.frequency.exponentialRampToValueAtTime(800 + freqModifier * 0.7, t + 0.035);

      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.045, t + 0.005);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.04);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(t);
      osc.stop(t + 0.045);
    } catch {
      // Ignore if audio permissions not yet granted
    }
  }

  // Play satisfying soft click pop
  public playClickPop() {
    try {
      this.initContext();
      if (!this.ctx) return;

      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(550, t);
      osc.frequency.exponentialRampToValueAtTime(220, t + 0.05);

      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.07, t + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.055);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(t);
      osc.stop(t + 0.06);
    } catch {
      // Ignore if audio permissions not yet granted
    }
  }

  // Play single chord with staggered gentle chime/rhodes tone
  private playChord(frequencies: number[]) {
    if (!this.ctx || !this.filterNode || !this.isPlaying) return;

    const now = this.ctx.currentTime;

    frequencies.forEach((freq, idx) => {
      if (!this.ctx || !this.filterNode) return;

      const osc = this.ctx.createOscillator();
      const oscGain = this.ctx.createGain();

      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now + idx * 0.04);

      // Pitch drift
      const vibrato = this.ctx.createOscillator();
      const vibratoGain = this.ctx.createGain();
      vibrato.frequency.setValueAtTime(0.5 + Math.random() * 0.3, now);
      vibratoGain.gain.setValueAtTime(1.8, now);
      vibrato.connect(osc.frequency);
      vibrato.start(now);
      vibrato.stop(now + 3.8);

      const noteStart = now + idx * 0.04;
      const noteDuration = 3.6;

      oscGain.gain.setValueAtTime(0.0001, noteStart);
      oscGain.gain.exponentialRampToValueAtTime(0.16 / (idx + 1.2), noteStart + 0.15);
      oscGain.gain.exponentialRampToValueAtTime(0.05 / (idx + 1.2), noteStart + 1.8);
      oscGain.gain.exponentialRampToValueAtTime(0.0001, noteStart + noteDuration);

      osc.connect(oscGain);
      oscGain.connect(this.filterNode);

      osc.start(noteStart);
      osc.stop(noteStart + noteDuration);
    });
  }

  public start() {
    this.initContext();
    if (this.isPlaying) return;
    this.isPlaying = true;

    if (this.masterGain && this.ctx) {
      this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.masterGain.gain.setValueAtTime(0.001, this.ctx.currentTime);
      this.masterGain.gain.linearRampToValueAtTime(0.2, this.ctx.currentTime + 1.2);
    }

    this.playChord(this.chordProgression[this.step % this.chordProgression.length]);
    this.step++;

    this.intervalId = window.setInterval(() => {
      if (!this.isPlaying) return;
      this.playChord(this.chordProgression[this.step % this.chordProgression.length]);
      this.step++;
    }, 3800);
  }

  public autoStartDirect() {
    this.start();

    if (this.ctx && this.ctx.state === 'suspended' && !this.autoStartAttached) {
      this.autoStartAttached = true;
      const unlock = () => {
        if (this.ctx && this.ctx.state === 'suspended') {
          this.ctx.resume().then(() => {
            if (!this.isPlaying) {
              this.start();
            }
          });
        }
        window.removeEventListener('click', unlock);
        window.removeEventListener('touchstart', unlock);
        window.removeEventListener('scroll', unlock);
        window.removeEventListener('keydown', unlock);
      };
      window.addEventListener('click', unlock, { once: true, passive: true });
      window.addEventListener('touchstart', unlock, { once: true, passive: true });
      window.addEventListener('scroll', unlock, { once: true, passive: true });
      window.addEventListener('keydown', unlock, { once: true, passive: true });
    }
  }

  public stop() {
    if (!this.isPlaying) return;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.linearRampToValueAtTime(0.0001, this.ctx.currentTime + 0.5);
    }
    setTimeout(() => {
      this.isPlaying = false;
      if (this.intervalId) {
        clearInterval(this.intervalId);
        this.intervalId = null;
      }
    }, 500);
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    } else {
      this.start();
      return true;
    }
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  public getFrequencyData(): Uint8Array {
    if (!this.analyserNode) {
      return new Uint8Array(16);
    }
    const dataArray = new Uint8Array(this.analyserNode.frequencyBinCount);
    this.analyserNode.getByteFrequencyData(dataArray);
    return dataArray.slice(0, 16);
  }
}

export const soundEngine = new LoFiSoundEngine();
