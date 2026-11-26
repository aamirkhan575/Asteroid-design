/**
 * Generative ambient soundtrack built with the Web Audio API (no audio files to download).
 * Pad (D minor add9) + sub drone + filtered "solar wind" + random chimes through delay and reverb.
 * Audio only starts after a user gesture, as browsers require.
 */
export class SoundEngine {
  on = false;
  private ctx: AudioContext | null = null;
  private master!: GainNode;
  private analyser!: AnalyserNode;
  private freq = new Uint8Array(0);
  private reverb!: ConvolverNode;
  private delay!: DelayNode;
  private padFilter!: BiquadFilterNode;
  private windGain!: GainNode;
  private noise!: AudioBuffer;
  private chimeTimer = 0;
  private readonly listeners = new Set<(on: boolean) => void>();

  get ready(): boolean {
    return this.ctx !== null;
  }

  onChange(listener: (on: boolean) => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  /** 0..1 levels for a small visualiser, or null when silent. */
  levels(count: number): number[] | null {
    if (!this.on || !this.ctx) return null;
    this.analyser.getByteFrequencyData(this.freq);
    return Array.from({ length: count }, (_, i) => this.freq[2 + i * 3] / 255);
  }

  async set(want: boolean): Promise<void> {
    if (want && !this.ctx && !this.init()) return;
    const ctx = this.ctx;
    if (!ctx) return;
    if (want) {
      try {
        await ctx.resume();
      } catch {
        /* autoplay refused: stays muted */
      }
    }
    this.on = want;
    const t = ctx.currentTime;
    this.master.gain.cancelScheduledValues(t);
    this.master.gain.setValueAtTime(this.master.gain.value, t);
    this.master.gain.setTargetAtTime(want ? 0.75 : 0, t, want ? 0.9 : 0.25);
    if (want) {
      this.whoosh(0.5);
      this.chime(880, 0.05, t + 0.4);
      this.chime(1318.5, 0.035, t + 0.7);
    }
    this.listeners.forEach((listener) => listener(want));
  }

  toggle(): Promise<void> {
    return this.set(!this.on);
  }

  /** Short hover tick. */
  tick(): void {
    if (!this.on || !this.ctx) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.frequency.setValueAtTime(2100, t);
    osc.frequency.exponentialRampToValueAtTime(1100, t + 0.05);
    gain.gain.setValueAtTime(0.018, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);
    osc.connect(gain).connect(this.master);
    osc.start(t);
    osc.stop(t + 0.09);
  }

  /** Low impact thump. */
  thump(): void {
    if (!this.on || !this.ctx) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.frequency.setValueAtTime(140, t);
    osc.frequency.exponentialRampToValueAtTime(34, t + 0.55);
    gain.gain.setValueAtTime(0.5, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.9);
    osc.connect(gain);
    gain.connect(this.master);
    gain.connect(this.reverb);
    osc.start(t);
    osc.stop(t + 1);
    this.whoosh(0.35, 1.1);
  }

  /** Filtered noise sweep used for section transitions. */
  whoosh(volume = 0.3, duration = 1.8): void {
    if (!this.on || !this.ctx) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const source = ctx.createBufferSource();
    source.buffer = this.noise;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.Q.value = 2.2;
    filter.frequency.setValueAtTime(180, t);
    filter.frequency.exponentialRampToValueAtTime(2600, t + duration * 0.45);
    filter.frequency.exponentialRampToValueAtTime(260, t + duration);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(volume * 0.4, t + duration * 0.4);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    source.connect(filter).connect(gain);
    gain.connect(this.master);
    gain.connect(this.reverb);
    source.start(t, Math.random() * 1.5);
    source.stop(t + duration + 0.1);
  }

  /** Called every frame: scroll speed and heat open the filter and raise the wind. */
  update(scrollVelocity: number, heat: number): void {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const v = Math.min(Math.abs(scrollVelocity), 2);
    this.padFilter.frequency.setTargetAtTime(460 + heat * 820 + v * 650, t, 0.35);
    this.windGain.gain.setTargetAtTime(0.04 + v * 0.07 + heat * 0.03, t, 0.3);
  }

  dispose(): void {
    window.clearTimeout(this.chimeTimer);
    this.listeners.clear();
    this.ctx?.close().catch(() => undefined);
    this.ctx = null;
    this.on = false;
  }

  /* ---------------------------------------------------------------- */

  private init(): boolean {
    const AudioCtor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtor) return false;
    const ctx = new AudioCtor();
    this.ctx = ctx;

    this.master = ctx.createGain();
    this.master.gain.value = 0;
    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.value = -20;
    compressor.ratio.value = 3;
    this.analyser = ctx.createAnalyser();
    this.analyser.fftSize = 64;
    this.analyser.smoothingTimeConstant = 0.82;
    this.freq = new Uint8Array(this.analyser.frequencyBinCount);
    this.master.connect(compressor).connect(this.analyser).connect(ctx.destination);

    this.reverb = ctx.createConvolver();
    this.reverb.buffer = this.impulse(5, 2.4);
    const reverbGain = ctx.createGain();
    reverbGain.gain.value = 0.6;
    this.reverb.connect(reverbGain).connect(this.master);

    this.delay = ctx.createDelay(2);
    this.delay.delayTime.value = 0.43;
    const feedback = ctx.createGain();
    feedback.gain.value = 0.4;
    const delayFilter = ctx.createBiquadFilter();
    delayFilter.type = "lowpass";
    delayFilter.frequency.value = 2400;
    this.delay.connect(delayFilter);
    delayFilter.connect(feedback).connect(this.delay);
    delayFilter.connect(this.reverb);
    delayFilter.connect(this.master);

    // Pad
    this.padFilter = ctx.createBiquadFilter();
    this.padFilter.type = "lowpass";
    this.padFilter.frequency.value = 520;
    this.padFilter.Q.value = 0.9;
    const padGain = ctx.createGain();
    padGain.gain.value = 0.26;
    this.padFilter.connect(padGain);
    padGain.connect(this.master);
    padGain.connect(this.reverb);
    [73.42, 110, 146.83, 174.61, 220, 329.63].forEach((frequency, i) => {
      [-7, 7].forEach((detune) => {
        const osc = ctx.createOscillator();
        osc.type = i < 2 ? "sawtooth" : "triangle";
        osc.frequency.value = frequency;
        osc.detune.value = detune + (Math.random() * 4 - 2);
        const gain = ctx.createGain();
        const level = (i < 2 ? 0.045 : 0.07) / (1 + i * 0.12);
        gain.gain.value = level;
        const tremolo = ctx.createOscillator();
        tremolo.frequency.value = 0.04 + Math.random() * 0.09;
        const depth = ctx.createGain();
        depth.gain.value = level * 0.7;
        tremolo.connect(depth).connect(gain.gain);
        tremolo.start();
        osc.connect(gain).connect(this.padFilter);
        osc.start();
      });
    });
    this.lfo(0.035, 240, this.padFilter.frequency);

    // Sub drone
    const sub = ctx.createOscillator();
    sub.frequency.value = 36.71;
    const subGain = ctx.createGain();
    subGain.gain.value = 0.15;
    sub.connect(subGain).connect(this.master);
    sub.start();

    // Solar wind
    this.noise = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate);
    const data = this.noise.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    const wind = ctx.createBufferSource();
    wind.buffer = this.noise;
    wind.loop = true;
    const windFilter = ctx.createBiquadFilter();
    windFilter.type = "bandpass";
    windFilter.frequency.value = 520;
    windFilter.Q.value = 1.1;
    this.windGain = ctx.createGain();
    this.windGain.gain.value = 0.045;
    wind.connect(windFilter).connect(this.windGain);
    this.windGain.connect(this.master);
    this.windGain.connect(this.reverb);
    wind.start();
    this.lfo(0.06, 320, windFilter.frequency);

    this.scheduleChimes();
    return true;
  }

  private lfo(rate: number, depth: number, target: AudioParam): void {
    const ctx = this.ctx!;
    const osc = ctx.createOscillator();
    osc.frequency.value = rate;
    const gain = ctx.createGain();
    gain.gain.value = depth;
    osc.connect(gain).connect(target);
    osc.start();
  }

  private impulse(seconds: number, decay: number): AudioBuffer {
    const ctx = this.ctx!;
    const length = ctx.sampleRate * seconds;
    const buffer = ctx.createBuffer(2, length, ctx.sampleRate);
    for (let channel = 0; channel < 2; channel++) {
      const d = buffer.getChannelData(channel);
      for (let i = 0; i < length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, decay);
    }
    return buffer;
  }

  private chime(frequency: number, volume = 0.05, when?: number): void {
    const ctx = this.ctx;
    if (!ctx) return;
    const t = when ?? ctx.currentTime;
    [1, 2.005, 3.99].forEach((multiple, k) => {
      const osc = ctx.createOscillator();
      osc.frequency.value = frequency * multiple;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0, t);
      gain.gain.linearRampToValueAtTime(volume / (k * 2.2 + 1), t + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 3.2 / (k + 1));
      osc.connect(gain);
      gain.connect(this.delay);
      gain.connect(this.reverb);
      osc.start(t);
      osc.stop(t + 3.4);
    });
  }

  private scheduleChimes(): void {
    const scale = [587.33, 698.46, 783.99, 880, 1046.5, 1174.66, 1396.9];
    const next = () => {
      const ctx = this.ctx;
      if (!ctx) return;
      if (this.on && ctx.state === "running") {
        const f = scale[Math.floor(Math.random() * scale.length)];
        this.chime(f, 0.03 + Math.random() * 0.03);
        if (Math.random() < 0.4) this.chime(f * 1.4983, 0.018, ctx.currentTime + 0.28);
      }
      this.chimeTimer = window.setTimeout(next, 2400 + Math.random() * 4400);
    };
    this.chimeTimer = window.setTimeout(next, 1800);
  }
}
