// audio.js — WebAudio chimes, no assets. Everything is a short oscillator
// envelope; the context wakes on the first click, as browsers require.

let ctx = null;

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = 'sine', gain = 0.16) {
  const ac = ensureContext();
  if (!ac) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  const t0 = ac.currentTime + at;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  amp.gain.setValueAtTime(0.0001, t0);
  amp.gain.exponentialRampToValueAtTime(gain, t0 + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

// A rising two-note sparkle; pitch climbs with the streak.
export function playFind(streak) {
  const base = 660 + Math.min(streak, 8) * 60;
  tone(base, 0, 0.16, 'triangle', 0.2);
  tone(base * 1.5, 0.07, 0.22, 'triangle', 0.2);
  tone(base * 2, 0.14, 0.18, 'sine', 0.1);
}

// A soft low thud for a wrong click.
export function playMiss() {
  tone(160, 0, 0.18, 'sine', 0.22);
  tone(120, 0.05, 0.22, 'sine', 0.18);
}

// A gentle ping when a hint rings a difference.
export function playHint() {
  tone(1180, 0, 0.3, 'sine', 0.12);
  tone(1180, 0.22, 0.3, 'sine', 0.09);
}

// Little fanfare when a scene is cleared.
export function playClear() {
  [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.11, 0.34, 'triangle', 0.2));
  tone(1319, 0.46, 0.5, 'sine', 0.14);
}

// Time-out slide.
export function playTimeout() {
  tone(440, 0, 0.25, 'triangle', 0.16);
  tone(349, 0.18, 0.25, 'triangle', 0.16);
  tone(262, 0.36, 0.45, 'triangle', 0.16);
}
