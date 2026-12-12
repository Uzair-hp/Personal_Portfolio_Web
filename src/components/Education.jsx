import DialogueBox from './DialogueBox';
import SectionHeading from './SectionHeading';

/**
 * School and College represented as RPG Levels / Badges.
 */
export default function Education({ education, note }) {
  return (
    <section id="education" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-10 sm:px-6">
      <SectionHeading
        tag="LEVEL PROGRESSION"
        title="Education"
        subtitle="Academic milestones & foundations"
      />

      <div className="grid gap-5 md:grid-cols-3">
        {education.map((edu) => (
          <DialogueBox
            key={edu.level}
            title={edu.level}
            className="flex flex-col justify-between"
          >
            <div>
              <h3 className="font-sans text-base font-bold text-ink">
                {edu.degree}
              </h3>
              <p className="mt-1 font-sans text-sm text-ink-muted">
                {edu.institution}
              </p>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t-2 border-border pt-3 font-pixel-ui text-xs font-semibold">
              <span className="text-emerald">YEAR: {edu.year}</span>
              <span className="border border-border bg-surface-muted px-2 py-0.5 text-ink">
                {edu.score}
              </span>
            </div>
          </DialogueBox>
        ))}
      </div>

      {note && (
        <div className="mt-5 border-2 border-border bg-surface-muted px-4 py-3 font-pixel-ui text-sm font-semibold text-ink">
          <span className="mr-2 text-gold">★</span>
          {note}
        </div>
      )}
    </section>
  );
}
