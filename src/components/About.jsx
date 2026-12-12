import DialogueBox from './DialogueBox';
import SectionHeading from './SectionHeading';

export default function About({ profile }) {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-10 sm:px-6">
      <SectionHeading
        tag="TRAINER ID: #20260"
        title="About Me"
        subtitle="Quick overview for recruiters & engineering teams"
      />

      <DialogueBox title="BIOGRAPHY" showCursor>
        <div className="space-y-3 font-sans text-sm leading-relaxed text-ink sm:text-base">
          {profile.bio.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap gap-3 border-t-2 border-border pt-4 font-pixel-ui text-xs sm:text-sm">
          <span className="border-2 border-border bg-surface-muted px-3 py-1 text-ink">
            📍 {profile.location}
          </span>
          <span className="border-2 border-border bg-surface-muted px-3 py-1 text-emerald font-semibold">
            ✓ {profile.availability}
          </span>
        </div>
      </DialogueBox>
    </section>
  );
}
