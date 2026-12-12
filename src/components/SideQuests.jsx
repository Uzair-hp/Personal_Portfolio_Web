import DialogueBox from './DialogueBox';
import SectionHeading from './SectionHeading';

/**
 * Separate Side Quests section for Open Source contributions,
 * homelab self-hosting, and hardware/OS tinkering.
 */
export default function SideQuests({ sideQuests }) {
  return (
    <section id="side-quests" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-10 sm:px-6">
      <SectionHeading
        tag="BONUS EXPLORATION"
        title="Side Quests"
        subtitle="Open source, self-hosting & hardware tinkering for fun"
      />

      <div className="grid gap-6 md:grid-cols-2">
        {sideQuests.map((quest) => (
          <DialogueBox key={quest.id} title={quest.questTitle}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-sans text-base font-bold text-ink sm:text-lg">
                {quest.role}
              </h3>
              <span className="border-2 border-border bg-surface-muted px-2.5 py-0.5 font-pixel-ui text-xs font-semibold text-ink">
                {quest.period}
              </span>
            </div>

            <div className="mt-2 inline-block font-pixel-ui text-xs font-bold text-emerald">
              ★ Reward: {quest.badgeName}
            </div>

            <ul className="mt-3 list-disc space-y-2 pl-5 font-sans text-sm leading-relaxed text-ink">
              {quest.highlights.map((bullet, idx) => (
                <li key={idx}>{bullet}</li>
              ))}
            </ul>
          </DialogueBox>
        ))}
      </div>
    </section>
  );
}
