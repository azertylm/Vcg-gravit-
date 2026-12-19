// Web Audio API synthesizer for the iconic 2001 opening (C - G - C: Do - Sol - Do)
// and continuous generative stellar ambient soundscape. Zero external audio dependencies.

export type FanfareNote = null | "do1" | "sol" | "do2" | "chord";

export interface AudioStateSnapshot {
  isPlaying: boolean;
  isFanfarePlaying: boolean;
  activeNote: FanfareNote;
  ambientEnabled: boolean;
  volume: number;
  needsUnlock: boolean;
}

class StellarAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private reverbNode: ConvolverNode | null = null;
  private analyser: AnalyserNode | null = null;
  private ambientNodes: AudioNode[] = [];
  private ambientTimer: number | null = null;
  private fanfareTimers: number[] = [];

  private state: AudioStateSnapshot = {
    isPlaying: false,
    isFanfarePlaying: false,
    activeNote: null,
    ambientEnabled: true,
    volume: 0.65,
    needsUnlock: false,
  };

  private listeners = new Set<(s: AudioStateSnapshot) => void>();
  private pulseListeners = new Set<(note: FanfareNote, intensity: number) => void>();

  public subscribe(fn: (s: AudioStateSnapshot) => void): () => void {
    this.listeners.add(fn);
    fn({ ...this.state });
    return () => this.listeners.delete(fn);
  }

  public onNotePulse(fn: (note: FanfareNote, intensity: number) => void): () => void {
    this.pulseListeners.add(fn);
    return () => this.pulseListeners.delete(fn);
  }

  private emit() {
    const snap = { ...this.state };
    this.listeners.forEach((fn) => fn(snap));
  }

  private emitPulse(note: FanfareNote, intensity: number) {
    this.pulseListeners.forEach((fn) => fn(note, intensity));
  }

  public getFrequencyEnergy(): number {
    if (!this.analyser || !this.state.isPlaying) return 0;
    const data = new Uint8Array(this.analyser.frequencyBinCount);
    this.analyser.getByteFrequencyData(data);
    let sum = 0;
    const count = Math.min(32, data.length);
    for (let i = 0; i < count; i++) sum += data[i];
    return sum / (count * 255);
  }

  public getSpectrumBars(barCount = 12): number[] {
    if (!this.analyser || !this.state.isPlaying) {
      return new Array(barCount).fill(0.08);
    }
    const data = new Uint8Array(this.analyser.frequencyBinCount);
    this.analyser.getByteFrequencyData(data);
    const out: number[] = [];
    const step = Math.max(1, Math.floor(40 / barCount));
    for (let i = 0; i < barCount; i++) {
      const val = data[i * step] / 255;
      out.push(Math.max(0.1, Math.min(1, val * 1.25)));
    }
    return out;
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.state.volume;

      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 128;
      this.analyser.smoothingTimeConstant = 0.82;

      this.reverbNode = this.createCosmicReverb(this.ctx, 4.2, 2.6);

      // Dry + wet routing into analyser -> destination
      this.reverbNode.connect(this.masterGain);
      this.masterGain.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  /** Algorithmic stereo concert-hall / deep-space shimmer impulse response */
  private createCosmicReverb(
    ctx: AudioContext,
    duration: number,
    decay: number
  ): ConvolverNode {
    const rate = ctx.sampleRate;
    const length = Math.floor(rate * duration);
    const impulse = ctx.createBuffer(2, length, rate);
    for (let ch = 0; ch < 2; ch++) {
      const channelData = impulse.getChannelData(ch);
      for (let i = 0; i < length; i++) {
        const env = Math.pow(1 - i / length, decay);
        // Smooth velvet noise
        channelData[i] = (Math.random() * 2 - 1) * env * 0.55;
      }
    }
    const convolver = ctx.createConvolver();
    convolver.buffer = impulse;
    return convolver;
  }

  /** Rich orchestral brass voice (sawtooth + triangle detuned choir through dynamic brass filter) */
  private playBrassNote(
    freq: number,
    startTime: number,
    duration: number,
    peakGain: number
  ) {
    if (!this.ctx || !this.masterGain || !this.reverbNode) return;
    const ctx = this.ctx;

    const noteGain = ctx.createGain();
    noteGain.gain.setValueAtTime(0.0001, startTime);
    noteGain.gain.linearRampToValueAtTime(peakGain, startTime + 0.14);
    noteGain.gain.setValueAtTime(peakGain * 0.92, startTime + duration * 0.72);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + 0.45);

    // Brass brightness filter envelope
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.Q.value = 1.8;
    filter.frequency.setValueAtTime(freq * 1.4, startTime);
    filter.frequency.exponentialRampToValueAtTime(freq * 6.2, startTime + 0.22);
    filter.frequency.exponentialRampToValueAtTime(
      freq * 3.1,
      startTime + duration + 0.3
    );

    // Subtle ensemble detuning (3 oscillators)
    const detunes = [-7, 0, 7];
    detunes.forEach((cents, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx === 1 ? "sawtooth" : "triangle";
      osc.frequency.setValueAtTime(freq, startTime);
      osc.detune.setValueAtTime(cents, startTime);

      // Add a touch of upper harmonic brass shimmer on center voice
      const voiceGain = ctx.createGain();
      voiceGain.gain.value = idx === 1 ? 0.52 : 0.32;

      osc.connect(voiceGain);
      voiceGain.connect(filter);
      osc.start(startTime);
      osc.stop(startTime + duration + 0.6);
    });

    // Subtle 2nd harmonic trumpet sheen
    const upper = ctx.createOscillator();
    upper.type = "sawtooth";
    upper.frequency.setValueAtTime(freq * 2, startTime);
    const upperGain = ctx.createGain();
    upperGain.gain.value = 0.14;
    upper.connect(upperGain);
    upperGain.connect(filter);
    upper.start(startTime);
    upper.stop(startTime + duration + 0.6);

    filter.connect(noteGain);

    // Send both dry and wet reverb
    const dryGain = ctx.createGain();
    dryGain.gain.value = 0.58;
    const wetGain = ctx.createGain();
    wetGain.gain.value = 0.65;

    noteGain.connect(dryGain);
    dryGain.connect(this.masterGain);
    noteGain.connect(wetGain);
    wetGain.connect(this.reverbNode);
  }

  /** Deep cathedral organ C1 + C2 pedal opening drone */
  private playOrganPedal(startTime: number, totalDuration: number) {
    if (!this.ctx || !this.masterGain || !this.reverbNode) return;
    const ctx = this.ctx;

    const freqs = [32.703, 65.406, 130.813]; // C1, C2, C3
    const gains = [0.24, 0.2, 0.08];

    const pedalFilter = ctx.createBiquadFilter();
    pedalFilter.type = "lowpass";
    pedalFilter.frequency.setValueAtTime(110, startTime);
    pedalFilter.frequency.exponentialRampToValueAtTime(420, startTime + 5.8);
    pedalFilter.frequency.exponentialRampToValueAtTime(
      180,
      startTime + totalDuration
    );

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(0.45, startTime + 1.4);
    env.gain.setValueAtTime(0.42, startTime + totalDuration - 2.2);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + totalDuration);

    freqs.forEach((f, i) => {
      const osc = ctx.createOscillator();
      osc.type = i === 0 ? "sine" : "sawtooth";
      osc.frequency.setValueAtTime(f, startTime);
      const g = ctx.createGain();
      g.gain.value = gains[i];
      osc.connect(g);
      g.connect(pedalFilter);
      osc.start(startTime);
      osc.stop(startTime + totalDuration + 0.2);
    });

    pedalFilter.connect(env);
    env.connect(this.masterGain);
    env.connect(this.reverbNode);
  }

  /** Soft orchestral timpani hit (C2 / G2) */
  private playTimpani(freq: number, startTime: number, gainPeak = 0.28) {
    if (!this.ctx || !this.masterGain || !this.reverbNode) return;
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq * 1.18, startTime);
    osc.frequency.exponentialRampToValueAtTime(freq, startTime + 0.09);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, startTime);
    g.gain.linearRampToValueAtTime(gainPeak, startTime + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.85);

    osc.connect(g);
    g.connect(this.masterGain);
    g.connect(this.reverbNode);
    osc.start(startTime);
    osc.stop(startTime + 0.9);
  }

  private clearFanfareTimers() {
    this.fanfareTimers.forEach((id) => window.clearTimeout(id));
    this.fanfareTimers = [];
  }

  /**
   * Attempts to play automatically on page load.
   * Returns true if playback started immediately, false if browser blocked autoplay.
   */
  public async tryAutoStart(): Promise<boolean> {
    const ctx = this.ensureContext();
    if (!ctx) return false;
    try {
      if (ctx.state === "suspended") {
        await ctx.resume();
      }
      if (ctx.state === "running") {
        this.state.needsUnlock = false;
        this.playOpeningFanfare(true);
        return true;
      }
    } catch {
      // Autoplay blocked by browser policy
    }
    this.state.needsUnlock = true;
    this.emit();
    return false;
  }

  /** Plays the iconic 2001 Do – Sol – Do opening fanfare, then flows into stellar ambient */
  public async playOpeningFanfare(continueAmbient = true): Promise<boolean> {
    const ctx = this.ensureContext();
    if (!ctx) return false;
    try {
      if (ctx.state === "suspended") {
        await ctx.resume();
      }
    } catch {
      this.state.needsUnlock = true;
      this.emit();
      return false;
    }

    if (ctx.state !== "running") {
      this.state.needsUnlock = true;
      this.emit();
      return false;
    }

    this.clearFanfareTimers();
    const now = ctx.currentTime + 0.06;

    this.state.needsUnlock = false;
    this.state.isPlaying = true;
    this.state.isFanfarePlaying = true;
    this.state.ambientEnabled = continueAmbient;
    this.emit();

    // Deep cosmic organ pedal under the whole opening (9.5s)
    this.playOrganPedal(now, 9.6);

    // 1) DO (C3 = 130.81 Hz) — starts at +0.65s
    const tDo1 = now + 0.65;
    this.playBrassNote(130.813, tDo1, 1.45, 0.25);

    // 2) SOL (G3 = 196.00 Hz, quinte juste) — starts at +2.15s
    const tSol = now + 2.15;
    this.playBrassNote(195.998, tSol, 1.45, 0.29);

    // 3) DO (C4 = 261.63 Hz, quarte juste -> octave!) — starts at +3.65s
    const tDo2 = now + 3.65;
    this.playBrassNote(261.626, tDo2, 1.85, 0.34);

    // Majestic resolution chord bloom (E4 + G4 + C5) + soft timpani pulse at +5.55s
    const tChord = now + 5.55;
    this.playBrassNote(329.628, tChord, 2.8, 0.22); // E4
    this.playBrassNote(391.995, tChord + 0.04, 2.8, 0.19); // G4
    this.playBrassNote(523.251, tChord + 0.08, 2.9, 0.16); // C5
    this.playTimpani(65.406, tChord, 0.28); // C2
    this.playTimpani(97.999, tChord + 0.42, 0.22); // G2
    this.playTimpani(65.406, tChord + 0.84, 0.26); // C2

    // Synchronized visual note events
    this.fanfareTimers.push(
      window.setTimeout(() => {
        this.state.activeNote = "do1";
        this.emit();
        this.emitPulse("do1", 0.72);
      }, 650),
      window.setTimeout(() => {
        this.state.activeNote = "sol";
        this.emit();
        this.emitPulse("sol", 0.86);
      }, 2150),
      window.setTimeout(() => {
        this.state.activeNote = "do2";
        this.emit();
        this.emitPulse("do2", 1.0);
      }, 3650),
      window.setTimeout(() => {
        this.state.activeNote = "chord";
        this.emit();
        this.emitPulse("chord", 0.92);
      }, 5550),
      window.setTimeout(() => {
        this.state.isFanfarePlaying = false;
        this.state.activeNote = null;
        if (this.state.ambientEnabled && this.state.isPlaying) {
          this.startStellarAmbient();
        }
        this.emit();
      }, 8600)
    );

    if (continueAmbient && this.ambientNodes.length === 0) {
      // Gently fade in the stellar drone as the fanfare resolves
      this.fanfareTimers.push(
        window.setTimeout(() => {
          if (this.state.isPlaying && this.state.ambientEnabled) {
            this.startStellarAmbient();
          }
        }, 6200)
      );
    }

    return true;
  }

  /** Serene generative deep-space ambient soundtrack (C Lydian cosmic fifths & chimes) */
  public startStellarAmbient() {
    if (!this.ctx || !this.masterGain || !this.reverbNode) return;
    if (this.ambientNodes.length > 0) return;

    const ctx = this.ctx;
    const now = ctx.currentTime;

    const padMaster = ctx.createGain();
    padMaster.gain.setValueAtTime(0.0001, now);
    padMaster.gain.linearRampToValueAtTime(0.26, now + 3.2);

    const padFilter = ctx.createBiquadFilter();
    padFilter.type = "lowpass";
    padFilter.frequency.setValueAtTime(620, now);
    padFilter.Q.value = 0.8;

    // Slow breathing LFO modulating filter warmth
    const lfo = ctx.createOscillator();
    lfo.type = "sine";
    lfo.frequency.value = 0.085; // ~12s cosmic breath
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 260;
    lfo.connect(lfoGain);
    lfoGain.connect(padFilter.frequency);
    lfo.start(now);

    // Ethereal C-G-D-E cosmic pad voices
    const padFreqs = [65.406, 130.813, 195.998, 293.665, 329.628];
    const oscs: OscillatorNode[] = [lfo];

    padFreqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx < 2 ? "sine" : "triangle";
      osc.frequency.setValueAtTime(f, now);
      osc.detune.setValueAtTime((idx - 2) * 4.5, now);

      const g = ctx.createGain();
      g.gain.value = idx === 0 ? 0.28 : idx === 1 ? 0.22 : 0.1;

      osc.connect(g);
      g.connect(padFilter);
      osc.start(now);
      oscs.push(osc);
    });

    padFilter.connect(padMaster);
    padMaster.connect(this.reverbNode);
    padMaster.connect(this.masterGain);

    this.ambientNodes = [...oscs, padMaster, padFilter, lfoGain];

    // Gentle crystalline star chimes every few seconds
    const chimeNotes = [523.25, 587.33, 659.25, 739.99, 783.99, 987.77, 1046.5];
    const scheduleChime = () => {
      if (!this.ctx || !this.reverbNode || !this.state.isPlaying) return;
      const t = this.ctx.currentTime + 0.05;
      const freq = chimeNotes[Math.floor(Math.random() * chimeNotes.length)];
      const osc = this.ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, t);

      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.055, t + 0.35);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 4.4);

      osc.connect(g);
      g.connect(this.reverbNode);
      osc.start(t);
      osc.stop(t + 4.6);

      this.ambientTimer = window.setTimeout(
        scheduleChime,
        2800 + Math.random() * 3400
      );
    };

    this.ambientTimer = window.setTimeout(scheduleChime, 1800);
  }

  private stopAmbientNodes() {
    if (this.ambientTimer !== null) {
      window.clearTimeout(this.ambientTimer);
      this.ambientTimer = null;
    }
    this.ambientNodes.forEach((node) => {
      try {
        if ("stop" in node && typeof (node as OscillatorNode).stop === "function") {
          (node as OscillatorNode).stop();
        }
        node.disconnect();
      } catch {
        // already stopped
      }
    });
    this.ambientNodes = [];
  }

  public stopAll() {
    this.clearFanfareTimers();
    this.stopAmbientNodes();
    if (this.ctx && this.ctx.state === "running") {
      this.ctx.suspend().catch(() => {});
    }
    this.state.isPlaying = false;
    this.state.isFanfarePlaying = false;
    this.state.activeNote = null;
    this.emit();
  }

  public async togglePlayback(): Promise<void> {
    if (this.state.isPlaying) {
      this.stopAll();
    } else {
      await this.playOpeningFanfare(true);
    }
  }

  public setVolume(v: number) {
    const clamped = Math.max(0, Math.min(1, v));
    this.state.volume = clamped;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(clamped, this.ctx.currentTime, 0.04);
    }
    this.emit();
  }
}

export const stellarAudio = new StellarAudioEngine();
