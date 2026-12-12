/**
 * Single source of truth for Ujer Mansoori's portfolio content.
 * Update your details, placeholders (CGPA, percentages, repo links), or add new
 * projects/certifications here without touching any React components.
 */

export const portfolioData = {
  profile: {
    name: 'Ujer Mansoori',
    trainerTitle: 'LV. 22 BACKEND DEV',
    role: 'Junior Backend Developer & BSc IT Graduate',
    tagline: 'Python • FastAPI • Django • React • Open Source Contributor',
    heroIntro:
      'Welcome to my portfolio! Explore my work below — I build, test, and ship reliable Python APIs, Dockerized workflows, and clean React web apps. Press Start or scroll down to view my projects, experience, and contact details.',
    bio: [
      'BSc IT graduate and Software Development Intern who builds, tests, and ships Python and React web applications.',
      'At BrightLant Software Solutions, I work on production business systems for attendance tracking, quotations, and invoicing — fixing calculation & PDF bugs, adding strict input validation, and verifying demo deployments before release.',
      'Beyond work, I am a hands-on technical enthusiast and open-source contributor who loves complex configurations over simple defaults — from running a self-hosted Emby server on a repurposed Galaxy J7 Nxt and configuring Stremio & LG TV setups to tweaking Android with Shizuku.',
    ],
    location: 'Mumbai, India',
    email: 'khmwujer@gmail.com',
    phone: '+91-9987788695',
    github: 'https://github.com/Uzair-hp',
    linkedin: 'https://linkedin.com/in/ujer-mansoori',
    resumeUrl: './Ujer_Resume.pdf',
    resumeFilename: 'Ujer_Mansoori_Resume.pdf',
    availability: 'Open to Junior Python Backend, Software Dev & App Support roles',
  },

  navItems: [
    { id: 'hero', label: 'START' },
    { id: 'about', label: 'ABOUT' },
    { id: 'skills', label: 'SKILLS' },
    { id: 'experience', label: 'QUESTS' },
    { id: 'education', label: 'LEVELS' },
    { id: 'projects', label: 'PARTY' },
    { id: 'certifications', label: 'BADGES' },
    { id: 'contact', label: 'SAVE' },
  ],

  skillCategories: [
    {
      category: 'Languages',
      dexCode: 'DEX #01',
      skills: [
        { name: 'Python', level: 92 },
        { name: 'SQL', level: 85 },
        { name: 'JavaScript', level: 80 },
        { name: 'HTML / CSS', level: 85 },
      ],
    },
    {
      category: 'Backend',
      dexCode: 'DEX #02',
      skills: [
        { name: 'FastAPI', level: 90 },
        { name: 'Django / DRF', level: 85 },
        { name: 'Flask & REST APIs', level: 85 },
        { name: 'JWT Auth & SQLAlchemy', level: 82 },
        { name: 'Swagger / OpenAPI', level: 88 },
      ],
    },
    {
      category: 'Frontend',
      dexCode: 'DEX #03',
      skills: [
        { name: 'React', level: 82 },
        { name: 'Vite', level: 80 },
        { name: 'Responsive UI Design', level: 84 },
      ],
    },
    {
      category: 'Databases',
      dexCode: 'DEX #04',
      skills: [
        { name: 'PostgreSQL', level: 85 },
        { name: 'MySQL', level: 80 },
        { name: 'SQLite', level: 88 },
      ],
    },
    {
      category: 'DevOps & Linux',
      dexCode: 'DEX #05',
      skills: [
        { name: 'Docker & Compose', level: 86 },
        { name: 'Git & GitHub Actions', level: 88 },
        { name: 'Linux & Shell Scripting', level: 82 },
        { name: 'Render / Vercel / Cron', level: 80 },
      ],
    },
    {
      category: 'Testing & Support',
      dexCode: 'DEX #06',
      skills: [
        { name: 'Functional Testing & Debugging', level: 90 },
        { name: 'Postman & Code Review', level: 86 },
        { name: 'Ruff & Pyright', level: 84 },
        { name: 'Deployment Verification', level: 88 },
      ],
    },
  ],

  experience: [
    {
      id: 'brightlant',
      questTitle: 'GYM QUEST 01: BrightLant Software Solutions',
      role: 'Software Development Intern',
      period: 'August 2026 – December 2026',
      badgeName: 'Production Shipper Badge',
      highlights: [
        'Built and improved a web-based attendance management system for a remote team, replacing WhatsApp reporting with structured check-in/check-out, leave management, calendar, announcements, and employee management (React, Flask, SQLite, JWT).',
        'Contributed to quotation and invoice management systems for day-to-day business workflows, fixing calculation, numeric-input, and PDF output bugs while adding validation for invalid quantities and rates.',
        'Deployed demo builds to a live environment to test applications end-to-end before final release, catching edge cases early and verifying post-deployment behavior.',
        'Redesigned a corporate website homepage using React and CSS, created product content and sample assets, and reviewed teammates’ code with linting and build checks.',
      ],
    },
  ],

  sideQuests: [
    {
      id: 'opensource',
      questTitle: 'SIDE QUEST 01: Open Source Community',
      role: 'Open Source Contributor',
      period: 'Ongoing',
      badgeName: 'Contributor Badge',
      highlights: [
        'Explore and contribute bug fixes, documentation improvements, and backend/tooling enhancements to open-source repositories on GitHub.',
        'Practice clean PR workflows: issue reproduction, Ruff/Pyright static checks, and clear commit histories.',
      ],
    },
    {
      id: 'homelab',
      questTitle: 'SIDE QUEST 02: Homelab & Device Tinkering',
      role: 'Technical Enthusiast & Self-Hoster',
      period: 'For Fun & Learning',
      badgeName: 'Tinkerer Badge',
      highlights: [
        'Repurposed a Samsung Galaxy J7 Nxt into a small self-hosted Emby media server and explored open-source media ecosystems like Stremio.',
        'Configured custom setups on my LG TV and used Shizuku on Android to unlock deeper system-level control rather than settling for stock defaults.',
        'Enjoy diving into complex configurations, Linux/Docker workflows, and learning how systems work under the hood.',
      ],
    },
  ],

  educationNote:
    "Note: Marks don't express skills — real engineering shows in curiosity, debugging, and what you build.",

  education: [
    {
      level: 'LV. 3 — GRADUATION',
      institution: 'K.H.M.W Degree College of Science and Commerce, Mumbai',
      degree: 'B.Sc. Information Technology',
      year: '2026',
      score: 'CGPA: 8.3',
    },
    {
      level: 'LV. 2 — HIGHER SECONDARY',
      institution: 'K.H.M.W Jr College of Science and Commerce',
      degree: 'HSC (Class XII)',
      year: '2022',
      score: 'Percentage: 52%',
    },
    {
      level: 'LV. 1 — SECONDARY',
      institution: 'HMW English High School',
      degree: 'SSC (Class X)',
      year: '2020',
      score: 'Percentage: 64%',
    },
  ],

  projects: [
    {
      id: 'ats-qis-demo',
      slot: 'PARTY #01',
      name: 'ATS Quotation & Invoice System',
      typeBadge: 'BUSINESS / PDF',
      description:
        'End-to-end quotation and invoice management system featuring GST calculation, client & item management, quotation-to-invoice conversion, PDF export, and an analytics dashboard.',
      techStack: ['JavaScript', 'React', 'GST Billing', 'PDF Export', 'Dashboard'],
      githubUrl: 'https://github.com/Uzair-hp/ATS_QIS_Demo',
      liveUrl: '',
      previewType: 'qis',
      screenshot: '',
    },
    {
      id: 'smart-pipeline',
      slot: 'PARTY #02',
      name: 'Smart ETL Pipeline',
      typeBadge: 'AUTOMATION / ETL',
      description:
        'Automated Python ETL data pipeline powered by FastAPI, scheduled background jobs, and database persistence — built for reliable data processing and operations workflows.',
      techStack: ['Python', 'FastAPI', 'Scheduler', 'ETL', 'SQL Database'],
      githubUrl: 'https://github.com/Uzair-hp/smart-pipeline',
      liveUrl: '',
      previewType: 'pipeline',
      screenshot: '',
    },
    {
      id: 'company-crawler',
      slot: 'PARTY #03',
      name: 'Company Crawler',
      typeBadge: 'FULL-STACK / AI',
      description:
        'Full-stack company research & crawling platform with AI-powered insights, structured data extraction, PDF report generation, and a live deployed web interface.',
      techStack: ['TypeScript', 'Next.js / React', 'AI Integration', 'PDF Export', 'Vercel'],
      githubUrl: 'https://github.com/Uzair-hp/Company_Crawler',
      liveUrl: 'https://company-crawler-umber.vercel.app',
      previewType: 'crawler',
      screenshot: '',
    },
    {
      id: 'fitness-studio-booking-api',
      slot: 'PARTY #04',
      name: 'Fitness Studio Booking API',
      typeBadge: 'FASTAPI / AUTH',
      description:
        'Clean, structured backend REST API built with FastAPI and PostgreSQL featuring JWT authentication, role/slot validation, and conflict-free class booking rules.',
      techStack: ['Python', 'FastAPI', 'PostgreSQL', 'JWT Auth', 'SQLAlchemy'],
      githubUrl: 'https://github.com/Uzair-hp/fitness-studio-booking-api',
      liveUrl: '',
      previewType: 'fitness',
      screenshot: '',
    },
  ],

  certifications: [
    {
      title: 'Software Development Intern',
      issuer: 'BrightLant Software Solutions',
      year: '2026',
      icon: 'sword',
    },
    {
      title: 'IBM Bob Hackathon',
      issuer: 'IBM',
      year: '2026',
      icon: 'bolt',
    },
    {
      title: 'Generative AI Certification',
      issuer: 'Google',
      year: '2025',
      icon: 'star',
    },
    {
      title: 'Python Development Course',
      issuer: 'CodeWithHarry',
      year: '2024',
      icon: 'code',
    },
    {
      title: 'Leadership & Management',
      issuer: 'Semrush',
      year: '2024',
      icon: 'crown',
    },
  ],
};
