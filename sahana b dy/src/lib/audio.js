/**
 * Procedural midnight-forest soundscape & gentle generative chimes.
 * Built on the Web Audio API — no external audio files, works offline,
 * and only starts after a user gesture to respect browser autoplay rules.
 */

const PENTATONIC = [293.66, 329.63, 369.99, 440.0, 493.88, 587.33, 659.25, 739.99, 880.0];

class AmbientSoundscape {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.windGain = null;
    this.enabled = false;
    this.timers = [];
    this.initialized = false;
  }

  init() {
    if (this.initialized) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    this.ctx = new AudioCtx();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0;
    this.master.connect(this.ctx.destination);

    // Soft night wind / rustling leaves: filtered brown-ish noise
    const bufferSize = this.ctx.sampleRate * 4;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.02 * white) / 1.02;
      data[i] = last * 3.2;
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 420;
    filter.Q.value = 0.6;

    // Gentle slow swell LFO on wind
    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    lfo.frequency.value = 0.07;
    lfoGain.gain.value = 140;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();

    this.windGain = this.ctx.createGain();
    this.windGain.gain.value = 0.09;
    noise.connect(filter).connect(this.windGain).connect(this.master);
    noise.start();

    // Warm low drone pad (D2 + A2)
    [73.42, 110.0].forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.value = idx === 0 ? 0.028 : 0.016;
      osc.connect(gain).connect(this.master);
      osc.start();
    });

    this.initialized = true;
  }

  note(freq, { duration = 3.2, volume = 0.045, type = "sine", delay = 0 } = {}) {
    if (!this.enabled || !this.ctx) return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc2.type = "sine";
    osc.frequency.setValueAtTime(freq, now);
    osc2.frequency.setValueAtTime(freq * 2, now);

    const osc2Gain = this.ctx.createGain();
    osc2Gain.gain.value = 0.16;

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    osc2.connect(osc2Gain).connect(gain);
    gain.connect(this.master);
    osc.start(now);
    osc2.start(now);
    osc.stop(now + duration + 0.05);
    osc2.stop(now + duration + 0.05);
  }

  cricket() {
    if (!this.enabled || !this.ctx || document.hidden) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(2400 + Math.random() * 500, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.008, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
    osc.connect(gain).connect(this.master);
    osc.start(now);
    osc.stop(now + 0.1);
  }

  scheduleLoop() {
    this.clearTimers();
    this.timers.push(
      setInterval(() => {
        if (!this.enabled || document.hidden) return;
        if (Math.random() > 0.32) {
          this.note(PENTATONIC[Math.floor(Math.random() * PENTATONIC.length)], {
            duration: 3.5 + Math.random() * 2.5,
            volume: 0.022 + Math.random() * 0.02,
          });
        }
      }, 2400)
    );
    this.timers.push(
      setInterval(() => {
        if (Math.random() > 0.65) {
          this.cricket();
          setTimeout(() => this.cricket(), 130);
        }
      }, 1900)
    );
  }

  clearTimers() {
    this.timers.forEach(clearInterval);
    this.timers = [];
  }

  enable() {
    this.init();
    if (!this.ctx) return false;
    if (this.ctx.state === "suspended") this.ctx.resume();
    this.enabled = true;
    const now = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setValueAtTime(Math.max(this.master.gain.value, 0.0001), now);
    this.master.gain.exponentialRampToValueAtTime(0.75, now + 1.4);
    this.scheduleLoop();
    return true;
  }

  disable() {
    this.enabled = false;
    this.clearTimers();
    if (this.ctx && this.master) {
      const now = this.ctx.currentTime;
      this.master.gain.cancelScheduledValues(now);
      this.master.gain.setValueAtTime(Math.max(this.master.gain.value, 0.0001), now);
      this.master.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);
    }
  }

  toggle() {
    if (this.enabled) {
      this.disable();
      return false;
    }
    return this.enable();
  }

  /** Soft sparkle chime for interactive moments */
  chime(bright = false) {
    if (!this.enabled || !this.ctx) return;
    const base = bright ? 739.99 : 587.33;
    this.note(base, { duration: 2.2, volume: 0.04 });
    this.note(base * 1.5, { duration: 2.6, volume: 0.025, delay: 0.12 });
  }

  /** Gentle celebratory arpeggio */
  celebrate() {
    if (!this.enabled || !this.ctx) return;
    [440, 554.37, 659.25, 880, 1108.73].forEach((f, i) => {
      this.note(f, { duration: 3.4, volume: 0.035, delay: i * 0.11 });
    });
  }
}

export const ambientAudio = new AmbientSoundscape();
