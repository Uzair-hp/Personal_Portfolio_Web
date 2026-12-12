import { useState } from 'react';
import DialogueBox from './DialogueBox';
import SectionHeading from './SectionHeading';

const DEVICON_BASE = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons';

const SKILL_ICON_MAP = {
  Python: `${DEVICON_BASE}/python/python-original.svg`,
  SQL: `${DEVICON_BASE}/azuresqldatabase/azuresqldatabase-original.svg`,
  JavaScript: `${DEVICON_BASE}/javascript/javascript-original.svg`,
  'HTML / CSS': `${DEVICON_BASE}/html5/html5-original.svg`,
  FastAPI: `${DEVICON_BASE}/fastapi/fastapi-original.svg`,
  'Django / DRF': `${DEVICON_BASE}/django/django-plain.svg`,
  'Flask & REST APIs': `${DEVICON_BASE}/flask/flask-original.svg`,
  'JWT Auth & SQLAlchemy': `${DEVICON_BASE}/sqlalchemy/sqlalchemy-original.svg`,
  'Swagger / OpenAPI': `${DEVICON_BASE}/swagger/swagger-original.svg`,
  React: `${DEVICON_BASE}/react/react-original.svg`,
  Vite: `${DEVICON_BASE}/vitejs/vitejs-original.svg`,
  PostgreSQL: `${DEVICON_BASE}/postgresql/postgresql-original.svg`,
  MySQL: `${DEVICON_BASE}/mysql/mysql-original.svg`,
  SQLite: `${DEVICON_BASE}/sqlite/sqlite-original.svg`,
  'Docker & Compose': `${DEVICON_BASE}/docker/docker-original.svg`,
  'Git & GitHub Actions': `${DEVICON_BASE}/githubactions/githubactions-original.svg`,
  'Linux & Shell Scripting': `${DEVICON_BASE}/linux/linux-original.svg`,
  'Render / Vercel / Cron': `${DEVICON_BASE}/vercel/vercel-original.svg`,
  'Postman & Code Review': `${DEVICON_BASE}/postman/postman-original.svg`,
};

function SkillIcon({ name }) {
  const [failed, setFailed] = useState(false);
  const src = SKILL_ICON_MAP[name];

  if (!src || failed) {
    return (
      <span
        aria-hidden="true"
        className="inline-flex h-5 w-5 shrink-0 items-center justify-center border border-border bg-surface-muted font-pixel text-[8px] text-emerald"
      >
        ★
      </span>
    );
  }

  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      width={20}
      height={20}
      loading="lazy"
      onError={() => setFailed(true)}
      className="h-5 w-5 shrink-0 object-contain"
    />
  );
}

/**
 * Pokédex / Status Screen style Skills grouped by category with skill icons & HP-bar meters.
 */
export default function Skills({ skillCategories }) {
  return (
    <section id="skills" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-10 sm:px-6">
      <SectionHeading
        tag="POKÉDEX STATS"
        title="Technical Skills"
        subtitle="Grouped by stack with proficiency HP bars"
      />

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((group) => (
          <DialogueBox key={group.category} title={`${group.dexCode} • ${group.category}`}>
            <ul className="space-y-3">
              {group.skills.map((skill) => {
                const barColor =
                  skill.level >= 85
                    ? 'bg-emerald'
                    : skill.level >= 75
                    ? 'bg-gold'
                    : 'bg-firered';

                return (
                  <li key={skill.name}>
                    <div className="mb-1 flex items-center justify-between gap-2">
                      <span className="flex items-center gap-2 font-sans text-sm font-semibold text-ink">
                        <SkillIcon name={skill.name} />
                        <span>{skill.name}</span>
                      </span>
                      <span className="shrink-0 font-pixel-ui text-xs font-bold text-ink-muted">
                        HP {skill.level}/100
                      </span>
                    </div>

                    {/* GBA HP Bar */}
                    <div
                      className="h-3 w-full border-2 border-border bg-surface-muted p-[1px]"
                      role="progressbar"
                      aria-valuenow={skill.level}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={`${skill.name} proficiency ${skill.level} percent`}
                    >
                      <div
                        className={`h-full ${barColor}`}
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </li>
                );
              })}
            </ul>
          </DialogueBox>
        ))}
      </div>
    </section>
  );
}
