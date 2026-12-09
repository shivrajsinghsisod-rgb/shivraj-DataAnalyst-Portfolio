import React, { useState, useEffect } from 'react';
import { Moon, Sun, Menu, X, Code2, FolderKanban, Wrench, UserCheck, Award, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
}

const navItems = [
  { id: 'home', label: 'Home', icon: Code2 },
  { id: 'projects', label: 'Projects', icon: FolderKanban },
  { id: 'skills', label: 'Skills', icon: Wrench },
  { id: 'about', label: 'About', icon: UserCheck },
  { id: 'certifications', label: 'Certifications', icon: Award },
  { id: 'contact', label: 'Contact', icon: Mail },
];

export const Navbar: React.FC<NavbarProps> = ({ darkMode, setDarkMode }) => {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-35% 0px -50% 0px',
        threshold: 0.05,
      }
    );

    navItems.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pt-4 px-4 sm:px-6 transition-all duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between lg:justify-center relative gap-3">
        {/* Mobile Brand Badge */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('home');
          }}
          className="lg:hidden px-3 py-1.5 rounded-full glass-pill text-xs font-mono font-bold text-cyan-600 dark:text-cyan-400"
        >
          &lt;/SS&gt;
        </a>

        {/* Desktop Nav Capsule */}
        <nav
          className={`hidden lg:flex items-center gap-1 glass-pill px-2.5 py-1.5 rounded-full transition-shadow duration-300 ${
            scrolled ? 'shadow-[0_12px_35px_rgba(6,182,212,0.16)]' : 'shadow-xl'
          }`}
          aria-label="Primary Navigation"
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`relative px-4 py-2 text-xs font-semibold rounded-full transition-colors duration-200 flex items-center gap-1.5 cursor-pointer ${
                  isActive
                    ? 'text-slate-950 font-bold'
                    : 'text-slate-600 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-300'
                }`}
                id={`nav-link-${item.id}`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-400 to-teal-300 shadow-[0_0_18px_rgba(6,182,212,0.55)] -z-10"
                  />
                )}
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-slate-950' : 'text-cyan-600 dark:text-cyan-400'}`} />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Theme Toggle & Mobile Menu Toggle */}
        <div className="flex items-center gap-2">
          <motion.button
            whileTap={{ scale: 0.92 }}
            whileHover={{ scale: 1.05 }}
            onClick={() => setDarkMode(!darkMode)}
            className="w-10 h-10 rounded-full bg-white dark:bg-slate-950/85 backdrop-blur-md border border-slate-200 dark:border-slate-800/80 hover:border-cyan-500/60 flex items-center justify-center text-slate-700 dark:text-cyan-400 hover:text-cyan-600 dark:hover:text-cyan-300 transition-colors shadow-md hover:shadow-[0_0_15px_rgba(6,182,212,0.3)] cursor-pointer"
            title={darkMode ? 'Switch to Light Mode (Day)' : 'Switch to Dark Mode (Night)'}
            aria-label="Toggle visual theme"
            id="theme-toggle-btn"
          >
            {darkMode ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-indigo-600" />
            )}
          </motion.button>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden w-10 h-10 rounded-full bg-white dark:bg-slate-950/85 backdrop-blur-md border border-slate-200 dark:border-slate-800/80 flex items-center justify-center text-slate-700 dark:text-slate-200 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors shadow-md cursor-pointer"
            aria-label="Toggle mobile menu"
            id="mobile-menu-toggle-btn"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-cyan-500" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="lg:hidden mt-3 max-w-md mx-auto glass-card border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-2xl bg-white/95 dark:bg-slate-900/95"
          >
            <div className="flex flex-col gap-1.5">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`w-full px-4 py-3 text-sm font-semibold rounded-xl flex items-center gap-3 transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-cyan-400 to-teal-300 text-slate-950 font-bold shadow-[0_0_15px_rgba(6,182,212,0.5)]'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70 hover:text-cyan-600 dark:hover:text-cyan-300'
                    }`}
                    id={`mobile-nav-link-${item.id}`}
                  >
                    <Icon className={`w-4 h-4 ${isActive ? 'text-slate-950' : 'text-cyan-600 dark:text-cyan-400'}`} />
                    {item.label}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
