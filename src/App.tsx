import React, { useState, useEffect } from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'motion/react';
import { BackgroundParticles } from './components/BackgroundParticles';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { AboutSection } from './components/AboutSection';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('portfolio_theme');
    return saved !== null ? saved === 'dark' : true;
  });

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      root.classList.remove('light');
      localStorage.setItem('portfolio_theme', 'dark');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
      localStorage.setItem('portfolio_theme', 'light');
    }
  }, [darkMode]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#f4f8fc] dark:bg-[#060913] text-slate-900 dark:text-slate-100 transition-colors duration-300 relative selection:bg-cyan-500/30 selection:text-cyan-900 dark:selection:text-cyan-200">
        {/* Top Scroll Progress Indicator */}
        <motion.div
          className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-cyan-400 via-teal-400 to-purple-500 origin-left z-[60] pointer-events-none shadow-[0_0_12px_rgba(6,182,212,0.7)]"
          style={{ scaleX }}
        />

        {/* Background Grid, Aurora & Optimized Particles */}
        <BackgroundParticles />

        {/* Navigation Bar */}
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

        {/* Main Portfolio Sections */}
        <main className="relative z-10">
          <HeroSection />
          <ProjectsSection />
          <SkillsSection />
          <AboutSection />
          <CertificationsSection />
          <ContactSection />
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </MotionConfig>
  );
}
