import DialogueBox from './DialogueBox';
import SectionHeading from './SectionHeading';
import { playBlip, playSelect } from '../utils/sound';

function PixelProjectArtwork({ type, name }) {
  return (
    <svg
      viewBox="0 0 120 60"
      className="pixelated h-full w-full"
      shapeRendering="crispEdges"
      role="img"
      aria-label={`${name} pixel preview`}
    >
      <rect width="120" height="60" fill="#141824" />
      <rect x="4" y="4" width="112" height="52" fill="#1D2436" stroke="#8D99AE" strokeWidth="2" />

      {type === 'crawler' && (
        <>
          {/* Spider / Web nodes + AI & PDF badge */}
          <rect x="18" y="16" width="22" height="28" fill="#FFFDF5" />
          <rect x="18" y="16" width="22" height="6" fill="#C0392B" />
          <rect x="22" y="26" width="14" height="3" fill="#2B2D42" />
          <rect x="22" y="32" width="10" height="3" fill="#4ADE80" />
          <rect x="44" y="28" width="14" height="4" fill="#38BDF8" />
          <rect x="62" y="14" width="40" height="32" fill="#232B3E" stroke="#4ADE80" strokeWidth="2" />
          <rect x="68" y="20" width="28" height="4" fill="#FACC15" />
          <rect x="68" y="28" width="20" height="4" fill="#38BDF8" />
          <rect x="68" y="36" width="24" height="4" fill="#4ADE80" />
        </>
      )}

      {type === 'fitness' && (
        <>
          {/* API Endpoints + JWT Lock + Booking Slots */}
          <rect x="16" y="14" width="34" height="32" fill="#232B3E" stroke="#38BDF8" strokeWidth="2" />
          <rect x="22" y="20" width="22" height="4" fill="#4ADE80" />
          <rect x="22" y="28" width="18" height="4" fill="#FACC15" />
          <rect x="22" y="36" width="22" height="4" fill="#38BDF8" />
          {/* JWT Shield */}
          <rect x="60" y="18" width="16" height="20" fill="#FACC15" />
          <rect x="64" y="22" width="8" height="10" fill="#141824" />
          {/* Checkmark */}
          <rect x="86" y="22" width="18" height="16" fill="#1E8449" />
          <rect x="90" y="30" width="4" height="4" fill="#FFFFFF" />
          <rect x="94" y="26" width="4" height="4" fill="#FFFFFF" />
        </>
      )}

      {type === 'pipeline' && (
        <>
          {/* ETL Stages + Scheduler */}
          <rect x="12" y="20" width="22" height="20" fill="#38BDF8" />
          <rect x="36" y="28" width="10" height="4" fill="#FACC15" />
          <rect x="48" y="20" width="24" height="20" fill="#4ADE80" />
          <rect x="74" y="28" width="10" height="4" fill="#FACC15" />
          <rect x="86" y="18" width="22" height="24" fill="#232B3E" stroke="#FACC15" strokeWidth="2" />
          <rect x="92" y="24" width="10" height="4" fill="#4ADE80" />
          <rect x="92" y="32" width="10" height="4" fill="#38BDF8" />
        </>
      )}

      {type === 'qis' && (
        <>
          {/* Quotation/Invoice PDF + Dashboard bars */}
          <rect x="16" y="12" width="36" height="36" fill="#FFFDF5" />
          <rect x="16" y="12" width="36" height="8" fill="#1E8449" />
          <rect x="22" y="24" width="24" height="3" fill="#2B2D42" />
          <rect x="22" y="30" width="18" height="3" fill="#2B2D42" />
          <rect x="22" y="38" width="24" height="4" fill="#C0392B" />
          {/* Dashboard */}
          <rect x="62" y="14" width="42" height="32" fill="#232B3E" stroke="#8D99AE" strokeWidth="2" />
          <rect x="68" y="32" width="6" height="10" fill="#4ADE80" />
          <rect x="78" y="26" width="6" height="16" fill="#FACC15" />
          <rect x="88" y="20" width="6" height="22" fill="#38BDF8" />
        </>
      )}
    </svg>
  );
}

/**
 * Projects styled as GBA Party Menu / Trading Cards.
 * Displays 4 featured projects in a balanced 2x2 grid.
 */
export default function Projects({ projects }) {
  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-10 sm:px-6">
      <SectionHeading
        tag="ACTIVE PARTY"
        title="Projects"
        subtitle="Full-stack, backend API, ETL automation & business systems"
      />

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <DialogueBox
            key={project.id}
            as="article"
            className="flex flex-col justify-between"
          >
            <div>
              {/* Card Header */}
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="border-2 border-border bg-surface-muted px-2 py-0.5 font-pixel text-[9px] text-ink">
                  {project.slot}
                </span>
                <span className="border-2 border-border bg-[#1E8449] px-2 py-0.5 font-pixel-ui text-xs font-bold text-white">
                  {project.typeBadge}
                </span>
              </div>

              {/* Pixel Screenshot / Illustration Frame */}
              <div className="mb-4 aspect-[2/1] w-full overflow-hidden border-[3px] border-border bg-surface-muted">
                {project.screenshot ? (
                  <img
                    src={project.screenshot}
                    alt={`${project.name} screenshot`}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <PixelProjectArtwork type={project.previewType} name={project.name} />
                )}
              </div>

              <h3 className="font-sans text-lg font-bold text-ink">
                {project.name}
              </h3>

              <p className="mt-2 font-sans text-sm leading-relaxed text-ink-muted">
                {project.description}
              </p>

              {/* Tech Stack Tags */}
              <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tech stack">
                {project.techStack.map((tech) => (
                  <li
                    key={tech}
                    className="border border-border bg-surface-muted px-2 py-0.5 font-pixel-ui text-xs font-semibold text-ink"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            {/* Links */}
            <div className="mt-5 flex flex-wrap gap-2 border-t-2 border-border pt-4">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playSelect()}
                  onMouseEnter={() => playBlip()}
                  className="pixel-btn inline-flex items-center gap-1.5 bg-surface-muted px-3 py-1.5 font-pixel-ui text-xs font-bold text-ink hover:bg-[#FACC15] hover:text-black"
                >
                  <span>&lt;/&gt;</span> GITHUB REPO
                </a>
              )}

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playSelect()}
                  onMouseEnter={() => playBlip()}
                  className="pixel-btn inline-flex items-center gap-1.5 bg-[#C0392B] px-3 py-1.5 font-pixel-ui text-xs font-bold text-white hover:bg-[#A93226]"
                >
                  ▶ LIVE DEMO
                </a>
              )}
            </div>
          </DialogueBox>
        ))}
      </div>
    </section>
  );
}
