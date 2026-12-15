// Tiny synthesized sound effects — no audio files, just oscillators.
// A found difference chimes, a mistake thuds, a finished scene arpeggiates.

let context = null;
let enabled = true;

function ensureContext() {
  if (!context) context = new (window.AudioContext || window.webkitAudioContext)();
  if (context.state === 'suspended') context.resume();
  return context;
}

function tone(freq, start, length, type = 'sine', gain = 0.16) {
  const ctx = ensureContext();
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  const t = ctx.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  amp.gain.setValueAtTime(0, t);
  amp.gain.linearRampToValueAtTime(gain, t + 0.012);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + length);
  osc.connect(amp).connect(ctx.destination);
  osc.start(t);
  osc.stop(t + length + 0.05);
}

export function setSoundEnabled(on) {
  enabled = on;
}

export function playFound(combo = 1) {
  if (!enabled) return;
  const base = 660 * Math.pow(1.059, Math.min(combo - 1, 7));
  tone(base, 0, 0.28, 'sine', 0.18);
  tone(base * 1.5, 0.07, 0.34, 'sine', 0.14);
}

export function playMistake() {
  if (!enabled) return;
  tone(150, 0, 0.22, 'triangle', 0.2);
  tone(112, 0.05, 0.26, 'triangle', 0.16);
}

export function playHint() {
  if (!enabled) return;
  tone(880, 0, 0.18, 'sine', 0.1);
  tone(1174, 0.1, 0.24, 'sine', 0.1);
}

export function playSceneComplete() {
  if (!enabled) return;
  [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.11, 0.42, 'sine', 0.15));
}

export function playGameOver() {
  if (!enabled) return;
  [392, 330, 262].forEach((f, i) => tone(f, i * 0.16, 0.4, 'triangle', 0.15));
}
