/**
 * Shared section header with GBA-style tag + crisp pixel heading.
 */
export default function SectionHeading({ tag, title, subtitle }) {
  return (
    <div className="mb-6">
      <span className="inline-block border-2 border-border bg-gold px-2.5 py-0.5 font-pixel text-[9px] uppercase text-black">
        {tag}
      </span>
      <h2 className="mt-2 font-pixel text-lg text-ink sm:text-xl">{title}</h2>
      {subtitle && (
        <p className="mt-1 font-sans text-sm text-ink-muted">{subtitle}</p>
      )}
    </div>
  );
}
