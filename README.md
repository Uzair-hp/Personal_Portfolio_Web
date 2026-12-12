# Retro GBA RPG Developer Portfolio — Ujer Mansoori

A retro Game Boy Advance (FireRed/Emerald-inspired) pixel-art personal portfolio built with **React + Vite + Tailwind CSS**. Designed to stand out to recruiters while keeping all experience, skills, projects, and contact details fast to scan, accessible, and responsive down to `360px`.

## Features
- **Original Pixel Dragon Mascot (`PixelDragon.jsx`):** 4-frame idle animation with interactive hover/click fire-breath & wing-flap.
- **GBA Start Menu (`Navbar.jsx`):** Fixed navigation supporting mouse/touch, keyboard (`ArrowLeft`/`ArrowRight` + `Enter`), Day/Night theme toggle, and optional 8-bit Web Audio SFX (OFF by default).
- **Pokédex Skills & Quest Log:** Grouped HP-bar skill meters, gym-quest experience timeline, academic level cards, party-menu project cards, and a badge case for certifications.
- **Accessibility & Performance:** Semantic HTML, WCAG AA contrast in both Day and Night modes, `prefers-reduced-motion` support, lazy-loaded project images, and a tiny static bundle.

---

## Local Setup

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Build for production
npm run build
```

---

## Customizing Your Content

All personal data lives in a single file:
- [`src/data/portfolioData.js`](src/data/portfolioData.js)

Things you may want to update:
1. **Education Placeholders:** Add your College CGPA and HSC/SSC percentages in `education`.
2. **Project Links & Screenshots:** Update `githubUrl` with the exact repository URLs, add `liveUrl` if you deploy any project later, or add `screenshot: '/images/your-shot.png'` (placed in `public/images/`).
3. **Contact Form (Optional Formspree):**
   - Copy `.env.example` to `.env`
   - Set `VITE_FORMSPREE_ID=your_form_id`
   - Without a Formspree ID, the form automatically opens the visitor's email client (`mailto:`).

---

## Deployment

This is a 100% static Vite app (`npm run build` outputs to `dist/`).

### Option A: Vercel (Recommended)
1. Push this repository to GitHub.
2. Import the repo at [vercel.com](https://vercel.com).
3. Framework preset: **Vite** | Build command: `npm run build` | Output directory: `dist`.
4. (Optional) Add `VITE_FORMSPREE_ID` in Vercel Environment Variables.

### Option B: Netlify
1. Push to GitHub and connect the repo on [netlify.com](https://netlify.com).
2. Build command: `npm run build` | Publish directory: `dist`.

### Option C: GitHub Pages
1. Run `npm run build` (already configured with `base: './'` in `vite.config.js`).
2. Deploy the `dist/` folder via GitHub Actions or `gh-pages`:
   ```bash
   npx gh-pages -d dist
   ```
