import { useEffect, useState } from 'react';

/**
 * Subtle tiled pixel-art background (meadow grass/clouds in Day, stars/hills in Night).
 * Respects prefers-reduced-motion by disabling scroll parallax.
 */
export default function ParallaxBackground({ isDark }) {
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return;

    let rafId = null;
    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        setOffsetY(window.scrollY * 0.08);
        rafId = null;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Base sky/canvas gradient */}
      <div
        className="absolute inset-0 transition-colors duration-300"
        style={{
          background: isDark
            ? 'linear-gradient(180deg, #141824 0%, #1D2436 65%, #16222E 100%)'
            : 'linear-gradient(180deg, #DDF3E4 0%, #E8F5E9 55%, #C8E6C9 100%)',
        }}
      />

      {/* Subtle tiled pixel grid / stars / grass tufts */}
      <svg
        className="pixelated absolute inset-0 h-full w-full opacity-25"
        style={{ transform: `translate3d(0, -${offsetY % 64}px, 0)` }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="pixel-meadow-pattern"
            width="64"
            height="64"
            patternUnits="userSpaceOnUse"
          >
            {isDark ? (
              <>
                <rect x="10" y="12" width="2" height="2" fill="#FACC15" />
                <rect x="44" y="22" width="2" height="2" fill="#94A3B8" />
                <rect x="26" y="48" width="2" height="2" fill="#FACC15" />
                <rect x="54" y="54" width="2" height="2" fill="#4ADE80" />
              </>
            ) : (
              <>
                <rect x="8" y="16" width="4" height="2" fill="#81C784" />
                <rect x="10" y="14" width="2" height="2" fill="#81C784" />
                <rect x="40" y="44" width="4" height="2" fill="#81C784" />
                <rect x="42" y="42" width="2" height="2" fill="#81C784" />
                <rect x="24" y="28" width="6" height="2" fill="#FFFFFF" />
              </>
            )}
          </pattern>
        </defs>
        <rect width="100%" height="120%" fill="url(#pixel-meadow-pattern)" />
      </svg>

      {/* Distant pixel mountain/cave silhouette along the bottom */}
      <svg
        className="pixelated absolute bottom-0 left-0 h-28 w-full opacity-20"
        preserveAspectRatio="none"
        viewBox="0 0 160 28"
        shapeRendering="crispEdges"
      >
        <path
          d="M0 28 L0 18 L12 18 L12 12 L24 12 L24 8 L36 8 L36 14 L52 14 L52 10 L68 10 L68 16 L88 16 L88 6 L104 6 L104 12 L122 12 L122 16 L138 16 L138 10 L152 10 L152 18 L160 18 L160 28 Z"
          fill={isDark ? '#334155' : '#66BB6A'}
        />
      </svg>
    </div>
  );
}
