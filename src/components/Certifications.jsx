import DialogueBox from './DialogueBox';
import SectionHeading from './SectionHeading';

function PixelBadgeIcon({ icon }) {
  const colorMap = {
    sword: '#D94E41',
    bolt: '#38BDF8',
    star: '#FACC15',
    code: '#4ADE80',
    crown: '#F59E0B',
  };
  const accent = colorMap[icon] || '#FACC15';

  return (
    <svg
      viewBox="0 0 16 16"
      className="pixelated h-10 w-10 shrink-0"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="12" height="12" fill="#232B3E" />
      <rect x="4" y="1" width="8" height="1" fill={accent} />
      <rect x="4" y="14" width="8" height="1" fill={accent} />
      <rect x="1" y="4" width="1" height="8" fill={accent} />
      <rect x="14" y="4" width="1" height="8" fill={accent} />
      {/* Inner emblem */}
      <rect x="6" y="4" width="4" height="8" fill={accent} />
      <rect x="4" y="6" width="8" height="4" fill={accent} />
      <rect x="7" y="7" width="2" height="2" fill="#FFFDF5" />
    </svg>
  );
}

/**
 * Badge Case layout for Certifications & Achievements.
 */
export default function Certifications({ certifications }) {
  return (
    <section id="certifications" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-10 sm:px-6">
      <SectionHeading
        tag="BADGE CASE"
        title="Certifications & Achievements"
        subtitle="Earned gym badges & verified training"
      />

      <DialogueBox title="TRAINER BADGE CASE">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert) => (
            <div
              key={`${cert.title}-${cert.issuer}`}
              className="flex items-center gap-3 border-2 border-border bg-surface-muted p-3"
            >
              <PixelBadgeIcon icon={cert.icon} />
              <div>
                <h3 className="font-sans text-sm font-bold text-ink">
                  {cert.title}
                </h3>
                <p className="font-sans text-xs text-ink-muted">
                  {cert.issuer} • {cert.year}
                </p>
              </div>
            </div>
          ))}
        </div>
      </DialogueBox>
    </section>
  );
}
