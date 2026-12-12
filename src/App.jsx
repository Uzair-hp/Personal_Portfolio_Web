import { useEffect, useState } from 'react';
import { portfolioData } from './data/portfolioData';
import { setBgmTrack, setSfxEnabled } from './utils/sound';
import ParallaxBackground from './components/ParallaxBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import SideQuests from './components/SideQuests';
import Education from './components/Education';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem('rpg-theme') === 'dark';
  });
  const [sfxOn, setSfxOn] = useState(false);
  const [bgmTrack, setBgmTrackState] = useState('littleroot');
  const [activeSection, setActiveSection] = useState('hero');

  // Sync dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('rpg-theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('rpg-theme', 'light');
    }
  }, [isDark]);

  const handleToggleSfx = () => {
    setSfxOn((prev) => {
      const next = !prev;
      setSfxEnabled(next);
      return next;
    });
  };

  const handleSelectTrack = (trackId) => {
    setBgmTrackState(trackId);
    setBgmTrack(trackId);
    if (!sfxOn) {
      setSfxEnabled(true);
      setSfxOn(true);
    }
  };

  // Highlight active section in GBA Start Menu on scroll
  useEffect(() => {
    const sections = portfolioData.navItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen text-ink">
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:border-2 focus:border-border focus:bg-gold focus:px-3 focus:py-2 focus:font-pixel focus:text-xs focus:text-black"
      >
        Skip to content
      </a>

      <ParallaxBackground isDark={isDark} />

      <Navbar
        navItems={portfolioData.navItems}
        activeSection={activeSection}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        sfxOn={sfxOn}
        onToggleSfx={handleToggleSfx}
      />

      <main className="overflow-x-clip">
        <Hero
          profile={portfolioData.profile}
          sfxOn={sfxOn}
          bgmTrack={bgmTrack}
          onSelectTrack={handleSelectTrack}
        />
        <About profile={portfolioData.profile} />
        <Skills skillCategories={portfolioData.skillCategories} />
        <Experience experience={portfolioData.experience} />
        <SideQuests sideQuests={portfolioData.sideQuests} />
        <Education
          education={portfolioData.education}
          note={portfolioData.educationNote}
        />
        <Projects projects={portfolioData.projects} />
        <Certifications certifications={portfolioData.certifications} />
        <Contact profile={portfolioData.profile} />
      </main>

      <Footer name={portfolioData.profile.name} />
    </div>
  );
}
