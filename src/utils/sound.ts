// Pure Web Audio API warm sound effects for kids (zero external assets)
class SoundEngine {
  private ctx: AudioContext | null = null;
  public enabled = true;

  private ensure(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private tone(freq: number, dur: number, type: OscillatorType = 'sine', vol = 0.13, delay = 0) {
    const ctx = this.ensure();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(vol, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  public click() {
    this.tone(560, 0.05, 'triangle', 0.09);
  }

  public pop() {
    this.tone(480, 0.06, 'sine', 0.11);
    this.tone(720, 0.08, 'sine', 0.1, 0.04);
  }

  public correct() {
    this.tone(523.25, 0.11, 'triangle', 0.14, 0);
    this.tone(659.25, 0.11, 'triangle', 0.14, 0.08);
    this.tone(783.99, 0.13, 'triangle', 0.15, 0.16);
    this.tone(1046.5, 0.24, 'sine', 0.14, 0.24);
  }

  public encourage() {
    this.tone(392, 0.13, 'sine', 0.1, 0);
    this.tone(330, 0.18, 'sine', 0.09, 0.11);
  }

  public fanfare() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 987.77, 1046.5];
    const times = [0, 0.09, 0.18, 0.28, 0.42, 0.54];
    notes.forEach((n, i) => {
      this.tone(n, i === notes.length - 1 ? 0.42 : 0.14, 'triangle', 0.15, times[i]);
    });
  }
}

export const sound = new SoundEngine();
