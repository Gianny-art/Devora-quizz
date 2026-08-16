// Tiny synth sound engine (Web Audio API) — no audio files needed.
const SOUND_KEY = 'devora_challenge_sound';

let ctx = null;
function getCtx() {
  if (!ctx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    ctx = new Ctx();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

export function isSoundOn() {
  return localStorage.getItem(SOUND_KEY) !== 'off';
}

export function toggleSound() {
  const next = !isSoundOn();
  localStorage.setItem(SOUND_KEY, next ? 'on' : 'off');
  return next;
}

function tone(freq, duration, { type = 'sine', delay = 0, volume = 0.18 } = {}) {
  if (!isSoundOn()) return;
  try {
    const audio = getCtx();
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    osc.connect(gain).connect(audio.destination);
    const start = audio.currentTime + delay;
    gain.gain.setValueAtTime(volume, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
    osc.start(start);
    osc.stop(start + duration + 0.03);
  } catch {
    // Web Audio unavailable — fail silently, sound is a non-essential enhancement.
  }
}

export function playCorrectSound() {
  tone(660, 0.12, { type: 'sine', volume: 0.16 });
  tone(880, 0.16, { type: 'sine', delay: 0.09, volume: 0.16 });
}

export function playWrongSound() {
  tone(210, 0.22, { type: 'sawtooth', volume: 0.12 });
  tone(150, 0.24, { type: 'sawtooth', delay: 0.07, volume: 0.1 });
}

export function playBadgeSound() {
  [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
    tone(freq, 0.2, { type: 'triangle', delay: i * 0.1, volume: 0.14 });
  });
}
