/**
 * Lightweight 8-bit Web Audio API sound effects.
 * OFF by default; only plays when the user explicitly enables SFX.
 */

let audioCtx = null;
let sfxEnabled = false;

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

export function setSfxEnabled(enabled) {
  sfxEnabled = Boolean(enabled);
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
    // 8-bit Flamethrower: rapid crackling descending fire burst
    const freqs = [440, 330, 392, 294, 349, 247, 294, 196, 220, 147];
    freqs.forEach((f, i) => {
      playTone(f, 0.055, i % 2 === 0 ? 'sawtooth' : 'square', 0.045, i * 0.04);
    });
    return;
  }

  if (pokemonId === 'greninja') {
    // 8-bit Water Shuriken: fast ninja throw + crisp water slices
    playTone(880, 0.04, 'triangle', 0.06, 0);
    playTone(1174.66, 0.04, 'square', 0.045, 0.04);
    playTone(1396.91, 0.05, 'triangle', 0.06, 0.08);
    playTone(987.77, 0.05, 'square', 0.04, 0.14);
    playTone(1567.98, 0.09, 'triangle', 0.055, 0.2);
    return;
  }

  if (pokemonId === 'lucario') {
    // 8-bit Aura Sphere: rising energy charge + resonant blast
    playTone(261.63, 0.07, 'sine', 0.06, 0);
    playTone(392.0, 0.07, 'sine', 0.06, 0.06);
    playTone(523.25, 0.08, 'square', 0.045, 0.12);
    playTone(783.99, 0.08, 'square', 0.05, 0.19);
    playTone(1046.5, 0.16, 'triangle', 0.065, 0.26);
    return;
  }

  playSelect();
}
