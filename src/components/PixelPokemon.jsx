import { useEffect, useRef, useState } from 'react';
import { playAttackSound } from '../utils/sound';

export const MAIN_POKEMON = [
  {
    id: 'charizard',
    dexNum: 6,
    name: 'Charizard',
    dex: '#006',
    types: 'FIRE / FLYING',
    move: '🔥 FLAMETHROWER!',
    spriteUrl:
      'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/6.png',
  },
  {
    id: 'greninja',
    dexNum: 658,
    name: 'Greninja',
    dex: '#658',
    types: 'WATER / DARK',
    move: '💧 WATER SHURIKEN!',
    spriteUrl:
      'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/658.png',
  },
  {
    id: 'lucario',
    dexNum: 448,
    name: 'Lucario',
    dex: '#448',
    types: 'FIGHTING / STEEL',
    move: '✨ AURA SPHERE!',
    spriteUrl:
      'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/448.png',
  },
];

function FallbackSprite({ id }) {
  const color =
    id === 'charizard' ? '#E86A28' : id === 'greninja' ? '#1E3A8A' : '#2563EB';
  return (
    <svg
      viewBox="0 0 16 16"
      className="pixelated h-36 w-36"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="4" y="4" width="8" height="8" fill={color} />
      <rect x="6" y="6" width="2" height="2" fill="#FFFFFF" />
      <rect x="10" y="6" width="2" height="2" fill="#FFFFFF" />
    </svg>
  );
}

function PixelAttackOverlay({ pokemonId, attackFrame }) {
  if (pokemonId === 'charizard') {
    // Anchored directly to Charizard's open mouth (x ~24%, y ~55% of sprite),
    // shooting down-left along the jaw line.
    const reach = Math.min(attackFrame + 1, 4);
    const flicker = attackFrame % 2 === 0;
    return (
      <svg
        viewBox="0 0 52 36"
        className="pixelated pointer-events-none absolute right-[74%] top-[48%] z-10 h-20 w-28"
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        {/* Flame core inside mouth (top-right of SVG) */}
        <rect x="44" y="4" width="6" height="6" fill="#FEF08A" />
        <rect x="40" y="6" width="6" height="6" fill="#FACC15" />

        {reach >= 1 && (
          <>
            <rect x="32" y="8" width="10" height="8" fill="#F97316" />
            <rect x="34" y={flicker ? '10' : '9'} width="6" height="4" fill="#FEF08A" />
          </>
        )}
        {reach >= 2 && (
          <>
            <rect x="22" y="12" width="12" height="10" fill="#EF4444" />
            <rect x="24" y="14" width="8" height="6" fill="#F97316" />
            <rect x="26" y={flicker ? '8' : '22'} width="3" height="3" fill="#FACC15" />
          </>
        )}
        {reach >= 3 && (
          <>
            <rect x="10" y="16" width="14" height="12" fill="#DC2626" />
            <rect x="12" y="18" width="10" height="8" fill="#F97316" />
            <rect x="15" y="20" width="4" height="4" fill="#FACC15" />
          </>
        )}
        {reach >= 4 && (
          <>
            <rect x="2" y={flicker ? '18' : '20'} width="6" height="6" fill="#F97316" />
            <rect x="4" y={flicker ? '26' : '24'} width="6" height="6" fill="#EF4444" />
            <rect x="0" y="22" width="4" height="4" fill="#FACC15" />
          </>
        )}
      </svg>
    );
  }

  if (pokemonId === 'greninja') {
    // Water Shuriken launching from Greninja's front hand
    const xPos = Math.max(24 - attackFrame * 6, 0);
    const diag = attackFrame % 2 === 1;
    return (
      <svg
        viewBox="0 0 44 28"
        className="pixelated pointer-events-none absolute right-[68%] top-[44%] z-10 h-16 w-28"
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        {attackFrame >= 1 && (
          <>
            <rect x="32" y="13" width="8" height="2" fill="#7DD3FC" opacity="0.85" />
            <rect x="26" y="11" width="5" height="2" fill="#38BDF8" opacity="0.75" />
          </>
        )}
        <g transform={`translate(${xPos}, 6)`}>
          {diag ? (
            <>
              <rect x="4" y="4" width="8" height="8" fill="#0284C7" />
              <rect x="2" y="2" width="4" height="4" fill="#38BDF8" />
              <rect x="10" y="2" width="4" height="4" fill="#38BDF8" />
              <rect x="2" y="10" width="4" height="4" fill="#38BDF8" />
              <rect x="10" y="10" width="4" height="4" fill="#38BDF8" />
              <rect x="6" y="6" width="4" height="4" fill="#E0F2FE" />
            </>
          ) : (
            <>
              <rect x="2" y="6" width="12" height="4" fill="#38BDF8" />
              <rect x="6" y="2" width="4" height="12" fill="#38BDF8" />
              <rect x="6" y="6" width="4" height="4" fill="#E0F2FE" />
            </>
          )}
        </g>
      </svg>
    );
  }

  // Lucario: Aura Sphere charging & expanding between Lucario's hands
  const scaleGrow = attackFrame >= 2;
  const pulse = attackFrame % 2 === 0;
  return (
    <svg
      viewBox="0 0 36 28"
      className="pixelated pointer-events-none absolute left-1/2 top-[48%] z-10 h-16 w-20 -translate-x-1/2"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="2" y={pulse ? '8' : '18'} width="3" height="3" fill="#7DD3FC" />
      <rect x="31" y={pulse ? '18' : '8'} width="3" height="3" fill="#38BDF8" />
      <rect x="16" y={pulse ? '1' : '24'} width="3" height="3" fill="#BAE6FD" />

      <g transform={scaleGrow ? 'translate(8, 4)' : 'translate(10, 6)'}>
        <rect
          x="2"
          y="4"
          width={scaleGrow ? '16' : '12'}
          height={scaleGrow ? '10' : '8'}
          fill="#0284C7"
        />
        <rect
          x="4"
          y="2"
          width={scaleGrow ? '12' : '8'}
          height={scaleGrow ? '14' : '12'}
          fill="#0EA5E9"
        />
        <rect
          x="5"
          y="4"
          width={scaleGrow ? '10' : '6'}
          height={scaleGrow ? '10' : '8'}
          fill="#7DD3FC"
        />
        <rect
          x="7"
          y="6"
          width={scaleGrow ? '6' : '4'}
          height={scaleGrow ? '6' : '4'}
          fill="#FFFFFF"
        />
      </g>
    </svg>
  );
}

/**
 * Interactive GBA Pixel Pokémon Mascot displaying Ujer's 3 mains:
 * Charizard (#006), Greninja (#658), and Lucario (#448)
 * using crisp pixelated game sprites with multi-frame pixel attacks & 8-bit SFX.
 */
export default function PixelPokemon({ activePokemonId = 'charizard' }) {
  const [frame, setFrame] = useState(0);
  const [isAttacking, setIsAttacking] = useState(false);
  const [attackFrame, setAttackFrame] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [imgError, setImgError] = useState({});
  const attackTimerRef = useRef(null);

  const current =
    MAIN_POKEMON.find((p) => p.id === activePokemonId) || MAIN_POKEMON[0];

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const interval = window.setInterval(() => {
      setFrame((prev) => (prev + 1) % 4);
    }, 320);
    return () => window.clearInterval(interval);
  }, [reducedMotion]);

  useEffect(() => {
    if (!isAttacking) {
      setAttackFrame(0);
      return;
    }
    if (reducedMotion) {
      setAttackFrame(3);
      return;
    }
    const anim = window.setInterval(() => {
      setAttackFrame((prev) => (prev + 1) % 5);
    }, 110);
    return () => window.clearInterval(anim);
  }, [isAttacking, reducedMotion]);

  useEffect(() => {
    return () => {
      if (attackTimerRef.current) window.clearTimeout(attackTimerRef.current);
    };
  }, []);

  const triggerAttack = () => {
    playAttackSound(current.id);
    setIsAttacking(true);
    if (attackTimerRef.current) window.clearTimeout(attackTimerRef.current);
    attackTimerRef.current = window.setTimeout(() => {
      setIsAttacking(false);
    }, 950);
  };

  const bobPx = reducedMotion ? 0 : frame === 1 ? -3 : frame === 3 ? 2 : 0;
  const lungePx = !reducedMotion && isAttacking ? -6 : 0;

  return (
    <div className="flex flex-col items-center">
      <button
        type="button"
        onClick={triggerAttack}
        onMouseEnter={() => setIsAttacking(true)}
        onMouseLeave={() => setIsAttacking(false)}
        aria-label={`${current.name} pixel sprite. Click or hover to use ${current.move}`}
        className="group relative flex flex-col items-center border-2 border-transparent p-2 focus-visible:border-gold"
      >
        <div className="relative flex h-40 w-52 items-center justify-center sm:h-44 sm:w-56">
          {/* Ground shadow */}
          <div
            aria-hidden="true"
            className="absolute bottom-3 h-3 w-24 rounded-full bg-black/25"
          />

          {/* Aura Glow on Attack */}
          {isAttacking && (
            <div
              aria-hidden="true"
              className={`absolute h-28 w-28 rounded-full opacity-25 blur-md ${
                current.id === 'charizard'
                  ? 'bg-orange-500'
                  : current.id === 'greninja'
                  ? 'bg-sky-400'
                  : 'bg-blue-400'
              }`}
            />
          )}

          {/* Sprite + Attack Overlay share exact coordinate space */}
          <div
            className="relative h-36 w-36 sm:h-40 sm:w-40"
            style={{
              transform: `translate(${lungePx}px, ${bobPx}px) scale(${
                isAttacking ? 1.06 : 1
              })`,
              transition: 'transform 100ms steps(2)',
            }}
          >
            {imgError[current.id] ? (
              <FallbackSprite id={current.id} />
            ) : (
              <img
                src={current.spriteUrl}
                alt={`${current.name} pixelated sprite`}
                width={160}
                height={160}
                onError={() =>
                  setImgError((prev) => ({ ...prev, [current.id]: true }))
                }
                className="pixelated h-full w-full object-contain"
              />
            )}

            {isAttacking && (
              <PixelAttackOverlay
                pokemonId={current.id}
                attackFrame={attackFrame}
              />
            )}
          </div>
        </div>

        <div className="mt-1 flex flex-col items-center gap-0.5">
          <span className="font-pixel text-xs uppercase text-ink">
            {current.dex} {current.name}
          </span>
          <span className="font-pixel-ui text-xs font-semibold text-ink-muted">
            {isAttacking ? current.move : `Click ${current.name} to attack`}
          </span>
        </div>
      </button>
    </div>
  );
}
