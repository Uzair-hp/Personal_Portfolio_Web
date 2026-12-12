/**
 * GBA-style Dialogue Box card with thick pixel borders, notched corners,
 * optional label badge, and blinking "▼" prompt indicator.
 */
export default function DialogueBox({
  children,
  title,
  showCursor = false,
  className = '',
  as: Component = 'div',
  ...props
}) {
  return (
    <Component className={`pixel-box p-5 sm:p-6 ${className}`} {...props}>
      {title && (
        <div className="mb-3 inline-block border-2 border-border bg-surface-muted px-2.5 py-1 font-pixel text-[10px] uppercase tracking-wider text-ink">
          {title}
        </div>
      )}

      {children}

      {showCursor && (
        <span
          aria-hidden="true"
          className="animate-blink absolute bottom-2.5 right-3.5 font-pixel text-xs text-firered"
        >
          ▼
        </span>
      )}
    </Component>
  );
}
