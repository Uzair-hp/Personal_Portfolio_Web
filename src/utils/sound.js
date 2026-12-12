/**
 * Lightweight 8-bit Web Audio API sound effects + gentle GBA town background music.
 * OFF by default; only plays when the user explicitly enables SFX (♪ ON).
 */

let audioCtx = null;
let sfxEnabled = false;
let bgmTimer = null;
let bgmStep = 0;

function getContext() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) {
      audioCtx = new AudioCtx();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

// Gentle GBA Littleroot-inspired pastoral town melody (F major, ~108 BPM)
// Each step = 280ms; [melodyHz, bassHz] (0 = rest/hold)
const TOWN_MELODY = [
  [523.25, 174.61], // C5 / F3
  [587.33, 0],      // D5
  [659.25, 0],      // E5
  [698.46, 261.63], // F5 / C4
  [880.0, 0],       // A5
  [783.99, 0],      // G5
  [698.46, 220.0],  // F5 / A3
  [659.25, 0],      // E5

  [587.33, 196.0],  // D5 / G3
  [659.25, 0],      // E5
  [698.46, 0],      // F5
  [587.33, 261.63], // D5 / C4
  [523.25, 0],      // C5
  [440.0, 0],       // A4
  [523.25, 174.61], // C5 / F3
  [0, 0],

  [523.25, 174.61], // C5 / F3
  [587.33, 0],      // D5
  [659.25, 0],      // E5
  [698.46, 233.08], // F5 / Bb3
  [783.99, 0],      // G5
  [880.0, 0],       // A5
  [932.33, 261.63], // Bb5 / C4
  [880.0, 0],       // A5

  [783.99, 196.0],  // G5 / G3
  [698.46, 0],      // F5
  [659.25, 261.63], // E5 / C4
  [587.33, 0],      // D5
  [523.25, 174.61], // C5 / F3
  [698.46, 0],      // F5
  [698.46, 0],      // F5 (hold)
  [0, 0],
];

function playBgmNote(freq, duration, type, volume) {
  if (!sfxEnabled || !freq) return;
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(volume, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function startBgm() {
  if (bgmTimer || !sfxEnabled) return;
  getContext();

  const tick = () => {
    if (!sfxEnabled) {
      stopBgm();
      return;
    }
    const [lead, bass] = TOWN_MELODY[bgmStep % TOWN_MELODY.length];
    if (lead) playBgmNote(lead, 0.25, 'triangle', 0.024);
    if (bass) playBgmNote(bass, 0.52, 'sine', 0.02);
    bgmStep = (bgmStep + 1) % TOWN_MELODY.length;
  };

  tick();
  bgmTimer = window.setInterval(tick, 270);
}

export function stopBgm() {
  if (bgmTimer) {
    window.clearInterval(bgmTimer);
    bgmTimer = null;
  }
  bgmStep = 0;
}

export function setSfxEnabled(enabled) {
  sfxEnabled = Boolean(enabled);
  if (sfxEnabled) {
    startBgm();
  } else {
    stopBgm();
  }
}

export function isSfxEnabled() {
  return sfxEnabled;
}

function playTone(freq, duration = 0.07, type = 'square', volume = 0.05, delay = 0) {
  if (!sfxEnabled) return;
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(volume, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration);
}

export function playBlip() {
  playTone(660, 0.05, 'square', 0.04);
}

export function playSelect() {
  playTone(523.25, 0.06, 'square', 0.05, 0);
  playTone(783.99, 0.09, 'square', 0.05, 0.05);
}

export function playSave() {
  playTone(523.25, 0.07, 'square', 0.045, 0);
  playTone(659.25, 0.07, 'square', 0.045, 0.07);
  playTone(783.99, 0.07, 'square', 0.045, 0.14);
  playTone(1046.5, 0.14, 'square', 0.05, 0.21);
}

/**
 * Signature 8-bit Pokémon attack sound effects
 */
export function playAttackSound(pokemonId) {
  if (!sfxEnabled) return;

  if (pokemonId === 'charizard') {
    const freqs = [440, 330, 392, 294, 349, 247, 294, 196, 220, 147];
    freqs.forEach((f, i) => {
      playTone(f, 0.055, i % 2 === 0 ? 'sawtooth' : 'square', 0.045, i * 0.04);
    });
    return;
  }

  if (pokemonId === 'greninja') {
    playTone(880, 0.04, 'triangle', 0.06, 0);
    playTone(1174.66, 0.04, 'square', 0.045, 0.04);
    playTone(1396.91, 0.05, 'triangle', 0.06, 0.08);
    playTone(987.77, 0.05, 'square', 0.04, 0.14);
    playTone(1567.98, 0.09, 'triangle', 0.055, 0.2);
    return;
  }

  if (pokemonId === 'lucario') {
    playTone(261.63, 0.07, 'sine', 0.06, 0);
    playTone(392.0, 0.07, 'sine', 0.06, 0.06);
    playTone(523.25, 0.08, 'square', 0.045, 0.12);
    playTone(783.99, 0.08, 'square', 0.05, 0.19);
    playTone(1046.5, 0.16, 'triangle', 0.065, 0.26);
    return;
  }

  playSelect();
}
