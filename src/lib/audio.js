/* ==========================================================================
   PROCEDURAL MUSEUM SOUNDSCAPE (Web Audio API — no external assets)
   ========================================================================== */

class MuseumAudio {
  constructor() {
    this.ctx = null;
    this.muted = true;
    this.master = null;
    this.ambienceNodes = [];
  }

  ensure() {
    if (this.ctx) {
      if (this.ctx.state === "suspended") this.ctx.resume();
      return true;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    this.ctx = new AC();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0;
    this.master.connect(this.ctx.destination);
    return true;
  }

  noiseBuffer(seconds = 2) {
    const len = Math.floor(this.ctx.sampleRate * seconds);
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.02 * white) / 1.02;
      data[i] = last * 3.2;
    }
    return buf;
  }

  startAmbience() {
    if (!this.ensure()) return;
    if (this.ambienceNodes.length) return;
    const ctx = this.ctx;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer(4);
    src.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 220;
    const gain = ctx.createGain();
    gain.gain.value = 0.25;
    src.connect(filter).connect(gain).connect(this.master);
    src.start();

    /* Soft low hall resonance */
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.value = 58;
    const og = ctx.createGain();
    og.gain.value = 0.035;
    osc.connect(og).connect(this.master);
    osc.start();

    this.ambienceNodes = [src, osc];
  }

  setMuted(muted) {
    this.muted = muted;
    if (!muted) {
      this.ensure();
      this.startAmbience();
      this.master.gain.setTargetAtTime(0.45, this.ctx.currentTime, 0.4);
    } else if (this.master) {
      this.master.gain.setTargetAtTime(0, this.ctx.currentTime, 0.25);
    }
  }

  playDoorCreak(duration = 2.6) {
    if (this.muted || !this.ensure()) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(92, now);
    osc.frequency.exponentialRampToValueAtTime(148, now + duration * 0.45);
    osc.frequency.exponentialRampToValueAtTime(74, now + duration);

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.Q.value = 14;
    filter.frequency.setValueAtTime(420, now);
    filter.frequency.exponentialRampToValueAtTime(1050, now + duration * 0.55);
    filter.frequency.exponentialRampToValueAtTime(320, now + duration);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.06, now + 0.35);
    gain.gain.linearRampToValueAtTime(0.035, now + duration * 0.7);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter).connect(gain).connect(this.master);
    osc.start(now);
    osc.stop(now + duration + 0.05);

    /* Rumble of heavy oak on stone */
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer(duration);
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 160;
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.0001, now);
    ng.gain.linearRampToValueAtTime(0.09, now + 0.4);
    ng.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    src.connect(lp).connect(ng).connect(this.master);
    src.start(now);
    src.stop(now + duration);
  }

  playFootsteps(count = 6, interval = 0.42) {
    if (this.muted || !this.ensure()) return;
    const ctx = this.ctx;
    for (let i = 0; i < count; i++) {
      const t = ctx.currentTime + 0.5 + i * interval;
      const osc = ctx.createOscillator();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(110, t);
      osc.frequency.exponentialRampToValueAtTime(48, t + 0.09);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.055, t + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.13);
      osc.connect(g).connect(this.master);
      osc.start(t);
      osc.stop(t + 0.15);
    }
  }

  playPageTurn() {
    if (this.muted || !this.ensure()) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer(0.5);
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.Q.value = 1.2;
    bp.frequency.setValueAtTime(1200, now);
    bp.frequency.exponentialRampToValueAtTime(2600, now + 0.25);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.09, now + 0.08);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);
    src.connect(bp).connect(g).connect(this.master);
    src.start(now);
    src.stop(now + 0.45);
  }
}

export const museumAudio = new MuseumAudio();
