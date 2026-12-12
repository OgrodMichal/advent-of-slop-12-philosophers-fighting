// Small synthesized sounds. Nothing is loaded; everything is an oscillator.
let ac: AudioContext | null = null;
let muted = false;

export function setMuted(m: boolean): void {
  muted = m;
}

export function isMuted(): boolean {
  return muted;
}

/** Browsers only allow sound after a click or a key, so this is called from those. */
export function unlockAudio(): void {
  try {
    ac ??= new AudioContext();
    if (ac.state === 'suspended') void ac.resume();
  } catch {
    ac = null;
  }
}

function tone(freq: number, dur: number, type: OscillatorType, vol: number, delay = 0, slideTo?: number): void {
  if (muted || ac === null || ac.state !== 'running') return;
  const t0 = ac.currentTime + delay;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo !== undefined) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  gain.gain.setValueAtTime(vol, t0);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(gain).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
}

export const sfx = {
  blip(pitch: number): void {
    tone(pitch, 0.04, 'square', 0.035);
  },
  select(): void {
    tone(660, 0.06, 'square', 0.05);
    tone(990, 0.08, 'square', 0.05, 0.06);
  },
  shout(): void {
    tone(180, 0.35, 'sawtooth', 0.12, 0, 720);
    tone(360, 0.3, 'square', 0.06, 0.05, 1080);
  },
  hit(): void {
    tone(220, 0.25, 'sawtooth', 0.14, 0, 50);
    tone(90, 0.3, 'square', 0.1, 0.02, 40);
  },
  wrong(): void {
    tone(300, 0.18, 'square', 0.07, 0, 200);
    tone(200, 0.3, 'square', 0.07, 0.18, 110);
  },
  win(): void {
    [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.16, 'square', 0.07, i * 0.12));
  },
  lose(): void {
    [392, 330, 262, 196].forEach((f, i) => tone(f, 0.22, 'triangle', 0.1, i * 0.18));
  },
};
