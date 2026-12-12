import { playBlip, playSelect } from '../utils/sound';

export default function Footer({ name }) {
  const scrollToTop = () => {
    playSelect();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="mt-10 border-t-[3px] border-border bg-surface py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
        <div className="text-center sm:text-left">
          <p className="font-pixel text-xs text-ink">THANKS FOR PLAYING!</p>
          <p className="mt-1 font-sans text-xs text-ink-muted">
            © {new Date().getFullYear()} {name}. Built with React, Vite &amp; Tailwind CSS.
          </p>
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          onMouseEnter={() => playBlip()}
          className="pixel-btn bg-surface-muted px-4 py-2 font-pixel text-[10px] text-ink hover:bg-gold hover:text-black"
        >
          ▲ BACK TO TOP
        </button>
      </div>
    </footer>
  );
}
