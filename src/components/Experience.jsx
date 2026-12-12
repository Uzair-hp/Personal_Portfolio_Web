import DialogueBox from './DialogueBox';
import SectionHeading from './SectionHeading';

/**
 * Quest Log / Gym-Badge Progression timeline for Work Experience & Open Source.
 */
export default function Experience({ experience }) {
  return (
    <section id="experience" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-10 sm:px-6">
      <SectionHeading
        tag="QUEST LOG"
        title="Experience"
        subtitle="Completed & ongoing engineering quests"
      />

      <div className="relative space-y-6 border-l-4 border-border pl-5 sm:pl-7">
        {experience.map((item) => (
          <div key={item.id} className="relative">
            {/* Pixel timeline node */}
            <span
              aria-hidden="true"
              className="absolute -left-[29px] top-6 h-4 w-4 border-2 border-border bg-firered sm:-left-[37px]"
            />

            <DialogueBox title={item.questTitle}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-sans text-base font-bold text-ink sm:text-lg">
                  {item.role}
                </h3>
                <span className="border-2 border-border bg-surface-muted px-2.5 py-0.5 font-pixel-ui text-xs font-semibold text-ink">
                  {item.period}
                </span>
              </div>

              <div className="mt-2 inline-block font-pixel-ui text-xs font-bold text-emerald">
                ★ Reward: {item.badgeName}
              </div>

              <ul className="mt-3 list-disc space-y-2 pl-5 font-sans text-sm leading-relaxed text-ink">
                {item.highlights.map((bullet, idx) => (
                  <li key={idx}>{bullet}</li>
                ))}
              </ul>
            </DialogueBox>
          </div>
        ))}
      </div>
    </section>
  );
}
