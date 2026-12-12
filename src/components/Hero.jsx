import { useEffect, useState } from 'react';
import DialogueBox from './DialogueBox';
import PixelPokemon, { MAIN_POKEMON } from './PixelPokemon';
import { BGM_TRACKS, playBlip, playSelect, playStart } from '../utils/sound';

/**
 * Title Screen / Hero Section
 * Features trainer title, interactive 3-main Pokémon party (Charizard, Greninja, Lucario),
 * skippable typewriter intro, "PRESS START" CTA, and "Download Resume" button.
 */
export default function Hero({ profile, sfxOn, bgmTrack, onSelectTrack }) {
  const fullText = profile.heroIntro;
  const [displayedText, setDisplayedText] = useState('');
  const [isDone, setIsDone] = useState(false);
  const [selectedPokemon, setSelectedPokemon] = useState('charizard');
  const [trainerError, setTrainerError] = useState(false);

  const activeMon =
    MAIN_POKEMON.find((p) => p.id === selectedPokemon) || MAIN_POKEMON[0];

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      setDisplayedText(fullText);
      setIsDone(true);
      return;
    }

    let index = 0;
    const timer = window.setInterval(() => {
      index += 1;
      setDisplayedText(fullText.slice(0, index));
      if (index >= fullText.length) {
        window.clearInterval(timer);
        setIsDone(true);
      }
    }, 26);

    return () => window.clearInterval(timer);
  }, [fullText]);

  const handleSkip = () => {
    playSelect();
    setDisplayedText(fullText);
    setIsDone(true);
  };

  const handlePressStart = () => {
    playStart();
    const target = document.getElementById('projects') || document.getElementById('about');
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      className="mx-auto max-w-6xl px-4 pb-12 pt-8 sm:px-6 sm:pt-14"
    >
      <div className="grid items-center gap-8 lg:grid-cols-12">
        {/* Left Column: Title & Intro */}
        <div className="lg:col-span-7">
          <div className="mb-3 inline-flex items-center gap-2 border-2 border-border bg-surface px-3 py-1 font-pixel text-[10px] text-emerald">
            <span className="inline-block h-2 w-2 bg-emerald" />
            {profile.trainerTitle} • {profile.location}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <h1 className="font-pixel text-2xl leading-snug text-ink sm:text-4xl">
              {profile.name}
            </h1>
            {trainerError ? (
              <svg
                viewBox="0 0 16 20"
                className="pixelated h-14 w-12 shrink-0 sm:h-16 sm:w-14"
                shapeRendering="crispEdges"
                role="img"
                aria-label="Trainer Red pixel sprite"
              >
                {/* Fallback pixel Trainer Red */}
                <rect x="4" y="1" width="8" height="3" fill="#D94E41" />
                <rect x="6" y="2" width="4" height="1" fill="#FFFFFF" />
                <rect x="3" y="4" width="10" height="1" fill="#141824" />
                <rect x="4" y="5" width="8" height="4" fill="#FDE68A" />
                <rect x="5" y="6" width="1" height="2" fill="#141824" />
                <rect x="10" y="6" width="1" height="2" fill="#141824" />
                <rect x="4" y="9" width="8" height="6" fill="#D94E41" />
                <rect x="7" y="9" width="2" height="6" fill="#FFFFFF" />
                <rect x="4" y="15" width="3" height="4" fill="#2563EB" />
                <rect x="9" y="15" width="3" height="4" fill="#2563EB" />
              </svg>
            ) : (
              <img
                src="https://play.pokemonshowdown.com/sprites/trainers/red-gen3.png"
                alt="Pokemon Trainer Red pixel sprite"
                title="Pokemon Trainer Red"
                width={64}
                height={64}
                onError={() => setTrainerError(true)}
                className="pixelated h-14 w-14 shrink-0 object-contain sm:h-16 sm:w-16"
              />
            )}
          </div>

          <p className="mt-3 font-pixel-ui text-lg font-bold text-firered sm:text-xl">
            {profile.role}
          </p>
          <p className="mt-1 font-pixel-ui text-sm text-ink-muted sm:text-base">
            {profile.tagline}
          </p>

          {/* Typewriter Dialogue Box */}
          <DialogueBox showCursor={isDone} className="mt-6">
            <div className="flex items-start justify-between gap-3">
              <p className="min-h-[4.5rem] font-sans text-sm leading-relaxed text-ink sm:text-base">
                {displayedText}
                {!isDone && (
                  <span aria-hidden="true" className="ml-0.5 inline-block h-4 w-2 animate-blink bg-ink align-middle" />
                )}
              </p>

              {!isDone && (
                <button
                  type="button"
                  onClick={handleSkip}
                  onMouseEnter={() => playBlip()}
                  className="shrink-0 border-2 border-border bg-surface-muted px-2 py-1 font-pixel text-[9px] text-ink hover:bg-gold hover:text-black"
                >
                  SKIP ▶
                </button>
              )}
            </div>
          </DialogueBox>

          {/* Primary CTAs */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handlePressStart}
              onMouseEnter={() => playBlip()}
              className="pixel-btn bg-[#C0392B] px-5 py-3 font-pixel text-xs text-white hover:bg-[#A93226]"
            >
              ▶ PRESS START
            </button>

            <a
              href={profile.resumeUrl}
              download={profile.resumeFilename}
              onClick={() => playSelect()}
              onMouseEnter={() => playBlip()}
              className="pixel-btn bg-[#1E8449] px-5 py-3 font-pixel text-xs text-white hover:bg-[#196F3D]"
            >
              ↓ DOWNLOAD RESUME
            </a>
          </div>

          {/* GBA Sound Test / Emerald BGM Jukebox */}
          <div className="mt-4 flex flex-wrap items-center gap-2 border-2 border-border bg-surface px-3 py-2">
            <label
              htmlFor="gba-bgm-select"
              className="font-pixel-ui text-xs font-bold text-ink"
            >
              ♫ GBA BGM {sfxOn ? '(PLAYING)' : '(OFF)'}:
            </label>
            <select
              id="gba-bgm-select"
              value={bgmTrack}
              onChange={(e) => onSelectTrack(e.target.value)}
              className="border-2 border-border bg-surface-muted px-2 py-1 font-pixel-ui text-xs font-semibold text-ink"
            >
              {BGM_TRACKS.map((track) => (
                <option key={track.id} value={track.id}>
                  {track.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Right Column: Main Pokémon Party Switcher */}
        <div className="flex justify-center lg:col-span-5">
          <DialogueBox
            title={`MAIN PARTY • ${activeMon.dex} ${activeMon.name.toUpperCase()}`}
            className="w-full max-w-sm text-center"
          >
            {/* Party Tabs: Charizard, Greninja, Lucario */}
            <div
              className="mb-2 flex flex-wrap justify-center gap-1.5"
              role="tablist"
              aria-label="Select main Pokémon"
            >
              {MAIN_POKEMON.map((mon) => {
                const isSelected = mon.id === selectedPokemon;
                return (
                  <button
                    key={mon.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => {
                      playSelect();
                      setSelectedPokemon(mon.id);
                    }}
                    onMouseEnter={() => playBlip()}
                    className={`border-2 border-border px-2.5 py-1 font-pixel-ui text-xs font-bold transition-colors ${
                      isSelected
                        ? 'bg-[#1E8449] text-white'
                        : 'bg-[#E2DCC8] text-[#1B2632] hover:bg-[#FACC15] hover:text-black dark:bg-[#334155] dark:text-[#F4F6FA] dark:hover:bg-[#FACC15] dark:hover:text-black'
                    }`}
                  >
                    {isSelected ? `▶ ${mon.name}` : mon.name}
                  </button>
                );
              })}
            </div>

            <PixelPokemon activePokemonId={selectedPokemon} />

            <div className="mt-2 flex items-center justify-between border-t-2 border-border pt-2 font-pixel-ui text-xs text-ink-muted">
              <span>TYPE: {activeMon.types}</span>
              <span className="font-bold text-emerald">READY</span>
            </div>
          </DialogueBox>
        </div>
      </div>
    </section>
  );
}
