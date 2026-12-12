import { useEffect, useRef, useState } from 'react';
import { playBlip, playSelect } from '../utils/sound';

/**
 * Fixed GBA Start Menu Navigation.
 * Supports keyboard ArrowLeft/ArrowRight + Enter to jump between sections,
 * crisp hover cursor & highlight, Day/Night toggle, and 8-bit SFX toggle.
 */
export default function Navbar({
  navItems,
  activeSection,
  isDark,
  onToggleTheme,
  sfxOn,
  onToggleSfx,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(0);
  const [brandError, setBrandError] = useState(false);
  const itemRefs = useRef([]);

  useEffect(() => {
    const idx = navItems.findIndex((item) => item.id === activeSection);
    if (idx !== -1) setFocusedIndex(idx);
  }, [activeSection, navItems]);

  const scrollToSection = (id) => {
    playSelect();
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      playBlip();
      const next = (index + 1) % navItems.length;
      setFocusedIndex(next);
      itemRefs.current[next]?.focus();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      playBlip();
      const prev = (index - 1 + navItems.length) % navItems.length;
      setFocusedIndex(prev);
      itemRefs.current[prev]?.focus();
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      scrollToSection(navItems[index].id);
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b-[3px] border-border bg-surface/95 backdrop-blur-sm">
      <nav
        aria-label="GBA Start Menu Navigation"
        className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-2.5 sm:px-6"
      >
        {/* Brand / Cartridge Title */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('hero');
          }}
          className="flex shrink-0 items-center gap-1.5 whitespace-nowrap font-pixel text-[10px] text-ink hover:text-emerald sm:gap-2 sm:text-xs"
        >
          {brandError ? (
            <svg
              viewBox="0 0 16 20"
              className="pixelated h-6 w-5 shrink-0"
              shapeRendering="crispEdges"
              aria-hidden="true"
            >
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
              alt=""
              aria-hidden="true"
              width={24}
              height={24}
              onError={() => setBrandError(true)}
              className="pixelated h-6 w-6 shrink-0 object-contain"
            />
          )}
          <span>UJER.DEV</span>
        </a>

        {/* Desktop GBA Start Menu */}
        <ul className="hidden items-center gap-1 lg:flex" role="menubar">
          {navItems.map((item, idx) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id} role="none">
                <a
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  href={`#${item.id}`}
                  role="menuitem"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.id);
                  }}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  onMouseEnter={() => playBlip()}
                  className={`group inline-flex items-center gap-1 border-2 px-2.5 py-1 font-pixel-ui text-sm font-semibold transition-colors ${
                    isActive
                      ? 'border-border bg-[#1E8449] text-white'
                      : 'border-transparent text-ink hover:border-border hover:bg-[#FACC15] hover:text-black'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`text-[10px] transition-opacity ${
                      isActive || focusedIndex === idx
                        ? 'opacity-100'
                        : 'opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100'
                    }`}
                  >
                    ▶
                  </span>
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Utility Toggles (Theme, SFX, Mobile Menu) */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => {
              playBlip();
              onToggleSfx();
            }}
            aria-pressed={sfxOn}
            title="Toggle 8-bit sound effects"
            className="pixel-btn whitespace-nowrap bg-surface-muted px-2 py-1 font-pixel-ui text-[11px] font-semibold text-ink hover:bg-gold hover:text-black sm:px-2.5 sm:text-xs"
          >
            {sfxOn ? '♪ ON' : '♪ OFF'}
          </button>

          <button
            type="button"
            onClick={() => {
              playBlip();
              onToggleTheme();
            }}
            aria-pressed={isDark}
            title="Toggle Day/Night theme"
            className="pixel-btn whitespace-nowrap bg-surface-muted px-2 py-1 font-pixel-ui text-[11px] font-semibold text-ink hover:bg-gold hover:text-black sm:px-2.5 sm:text-xs"
          >
            {isDark ? '☾ NIGHT' : '☀ DAY'}
          </button>

          <button
            type="button"
            onClick={() => {
              playBlip();
              setMobileOpen((prev) => !prev);
            }}
            aria-expanded={mobileOpen}
            aria-controls="mobile-start-menu"
            aria-label="Toggle navigation menu"
            className="pixel-btn whitespace-nowrap bg-[#1E8449] px-2 py-1 font-pixel text-[10px] text-white sm:px-2.5 lg:hidden"
          >
            {mobileOpen ? 'CLOSE' : 'MENU'}
          </button>
        </div>
      </nav>

      {/* Mobile Start Menu Drawer */}
      {mobileOpen && (
        <div
          id="mobile-start-menu"
          className="border-t-[3px] border-border bg-surface px-4 py-3 lg:hidden"
        >
          <ul className="grid grid-cols-2 gap-2">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.id);
                    }}
                    className={`flex items-center gap-1.5 border-2 border-border px-3 py-2 font-pixel-ui text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#1E8449] text-white'
                        : 'bg-surface-muted text-ink hover:bg-[#FACC15] hover:text-black'
                    }`}
                  >
                    <span aria-hidden="true">{isActive ? '▶' : '·'}</span>
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}
