/**
 * Lightweight 8-bit Web Audio API sound effects + 5 GBA Emerald-inspired BGM tracks.
 * OFF by default; plays when the user enables SFX (♪ ON).
 */

let audioCtx = null;
let bgmGain = null;
let sfxEnabled = false;
let bgmTimer = null;
let bgmStep = 0;
let currentTrackId = 'littleroot';

function getContext() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) {
      audioCtx = new AudioCtx();
    }
  }
  if (audioCtx && sfxEnabled && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function getBgmGain(ctx) {
  if (!ctx) return null;
  if (!bgmGain) {
    bgmGain = ctx.createGain();
    bgmGain.connect(ctx.destination);
  }
  bgmGain.gain.setValueAtTime(1, ctx.currentTime);
  return bgmGain;
}

export const BGM_TRACKS = [
  {
    id: 'littleroot',
    name: 'Littleroot Town (Emerald)',
    tempoMs: 250,
    leadType: 'triangle',
    notes: [
      // Phrase 1: C5 - F5 - G5 - A5 - G5 A5 G5 F5 - E5 F5 G5 C5
      [523.25, 174.61], [0, 0], [698.46, 261.63], [783.99, 0],
      [880.0, 220.0], [0, 0], [783.99, 0], [880.0, 261.63],
      [783.99, 174.61], [698.46, 0], [659.25, 261.63], [698.46, 0],
      [783.99, 196.0], [0, 0], [523.25, 261.63], [0, 0],

      // Phrase 2: D5 - E5 - F5 - G5 - A5 - Bb5 - A5 G5 F5
      [587.33, 233.08], [0, 0], [659.25, 0], [698.46, 174.61],
      [783.99, 0], [880.0, 220.0], [932.33, 0], [880.0, 261.63],
      [783.99, 196.0], [698.46, 0], [659.25, 261.63], [587.33, 0],
      [523.25, 174.61], [0, 0], [698.46, 174.61], [0, 0],
    ],
  },
  {
    id: 'route101',
    name: 'Route 101 (Emerald)',
    tempoMs: 190,
    leadType: 'square',
    notes: [
      [523.25, 130.81], [659.25, 0], [783.99, 196.0], [659.25, 0],
      [698.46, 174.61], [880.0, 0], [783.99, 130.81], [659.25, 0],
      [523.25, 130.81], [587.33, 0], [659.25, 196.0], [783.99, 0],
      [698.46, 174.61], [659.25, 0], [587.33, 196.0], [0, 0],

      [587.33, 196.0], [698.46, 0], [880.0, 220.0], [783.99, 0],
      [698.46, 174.61], [659.25, 0], [587.33, 196.0], [523.25, 0],
      [587.33, 196.0], [659.25, 0], [783.99, 196.0], [659.25, 0],
      [523.25, 130.81], [0, 0], [523.25, 130.81], [0, 0],
    ],
  },
  {
    id: 'petalburg',
    name: 'Petalburg City (Emerald)',
    tempoMs: 240,
    leadType: 'triangle',
    notes: [
      [440.0, 146.83], [587.33, 0], [739.99, 220.0], [880.0, 0],
      [783.99, 196.0], [739.99, 0], [659.25, 220.0], [587.33, 0],
      [659.25, 164.81], [739.99, 0], [587.33, 146.83], [0, 0],
      [493.88, 196.0], [587.33, 0], [659.25, 220.0], [0, 0],

      [440.0, 146.83], [587.33, 0], [739.99, 220.0], [880.0, 0],
      [987.77, 196.0], [880.0, 0], [783.99, 220.0], [739.99, 0],
      [659.25, 164.81], [739.99, 0], [783.99, 220.0], [659.25, 0],
      [587.33, 146.83], [0, 0], [587.33, 146.83], [0, 0],
    ],
  },
  {
    id: 'pokecenter',
    name: 'Pokémon Center (Emerald)',
    tempoMs: 205,
    leadType: 'triangle',
    notes: [
      [659.25, 130.81], [659.25, 0], [783.99, 196.0], [659.25, 0],
      [587.33, 174.61], [523.25, 0], [587.33, 196.0], [0, 0],
      [587.33, 146.83], [587.33, 0], [698.46, 196.0], [587.33, 0],
      [523.25, 130.81], [493.88, 0], [523.25, 130.81], [0, 0],

      [659.25, 130.81], [783.99, 0], [880.0, 220.0], [783.99, 0],
      [698.46, 174.61], [659.25, 0], [587.33, 196.0], [0, 0],
      [523.25, 174.61], [587.33, 0], [659.25, 196.0], [783.99, 0],
      [523.25, 130.81], [0, 0], [523.25, 130.81], [0, 0],
    ],
  },
  {
    id: 'gym',
    name: 'Battle! (Emerald)',
    tempoMs: 145,
    leadType: 'square',
    notes: [
      [440.0, 110.0], [466.16, 0], [493.88, 123.47], [523.25, 0],
      [587.33, 146.83], [523.25, 0], [493.88, 123.47], [440.0, 0],
      [659.25, 164.81], [659.25, 0], [783.99, 196.0], [659.25, 0],
      [587.33, 146.83], [523.25, 0], [493.88, 123.47], [440.0, 0],

      [659.25, 164.81], [783.99, 0], [880.0, 220.0], [783.99, 0],
      [698.46, 174.61], [659.25, 0], [587.33, 146.83], [523.25, 0],
      [587.33, 146.83], [659.25, 0], [523.25, 130.81], [493.88, 0],
      [440.0, 110.0], [0, 0], [440.0, 110.0], [0, 0],
    ],
  },
];

function playBgmNote(freq, duration, type, volume) {
  if (!sfxEnabled || !freq) return;
  const ctx = getContext();
  const master = getBgmGain(ctx);
  if (!ctx || !master) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(volume, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(master);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function startBgm() {
  if (bgmTimer || !sfxEnabled) return;
  getContext();

  const track =
    BGM_TRACKS.find((t) => t.id === currentTrackId) || BGM_TRACKS[0];
  const leadVol = track.leadType === 'square' ? 0.014 : 0.024;

  const tick = () => {
    if (!sfxEnabled) {
      stopBgm();
      return;
    }
    const [lead, bass] = track.notes[bgmStep % track.notes.length];
    if (lead) playBgmNote(lead, (track.tempoMs / 1000) * 0.9, track.leadType, leadVol);
    if (bass) playBgmNote(bass, (track.tempoMs / 1000) * 1.8, 'sine', 0.02);
    bgmStep = (bgmStep + 1) % track.notes.length;
  };

  tick();
  bgmTimer = window.setInterval(tick, track.tempoMs);
}

export function stopBgm() {
  if (bgmTimer) {
    window.clearInterval(bgmTimer);
    bgmTimer = null;
  }
  bgmStep = 0;
  if (bgmGain) {
    try {
      bgmGain.disconnect();
    } catch {
      // ignore
    }
    bgmGain = null;
  }
  if (audioCtx) {
    const ctxToClose = audioCtx;
    audioCtx = null;
    ctxToClose.close().catch(() => {});
  }
}

export function setBgmTrack(trackId) {
  currentTrackId = trackId;
  if (sfxEnabled) {
    stopBgm();
    startBgm();
  }
}

export function getBgmTrack() {
  return currentTrackId;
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

export function playStart() {
  playTone(523.25, 0.06, 'square', 0.05, 0);
  playTone(659.25, 0.06, 'square', 0.05, 0.05);
  playTone(783.99, 0.12, 'square', 0.055, 0.1);
}

export function playSave() {
  playTone(523.25, 0.07, 'square', 0.045, 0);
  playTone(659.25, 0.07, 'square', 0.045, 0.07);
  playTone(783.99, 0.07, 'square', 0.045, 0.14);
  playTone(1046.5, 0.16, 'square', 0.055, 0.21);
}

export function playError() {
  playTone(220, 0.09, 'sawtooth', 0.045, 0);
  playTone(164.81, 0.14, 'sawtooth', 0.045, 0.09);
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
