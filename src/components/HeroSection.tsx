import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Linkedin, Github, Mail, ArrowRight, FileText, ExternalLink, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export const HeroSection: React.FC = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 sm:pt-36 pb-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Avatar Graphic */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 flex justify-center order-1 lg:order-1 relative"
        >
          <div className="relative group animate-float-gentle">
            {/* Ambient Backlight Glow */}
            <div
              className="absolute -inset-6 rounded-full opacity-55 group-hover:opacity-85 transition-opacity duration-500 pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle, rgba(6,182,212,0.35) 0%, rgba(168,85,247,0.2) 50%, rgba(0,0,0,0) 75%)',
              }}
            />

            {/* Rotating Outer Dashed Ring */}
            <div className="absolute -inset-3.5 rounded-full border border-dashed border-cyan-400/40 dark:border-cyan-400/35 animate-spin-slow pointer-events-none" />

            {/* Executive Portrait Profile Frame */}
            <div className="relative z-10 w-64 sm:w-72 lg:w-80 aspect-square rounded-full p-[3px] bg-gradient-to-tr from-cyan-400 via-teal-300 to-purple-500 shadow-[0_0_50px_rgba(6,182,212,0.35)]">
              <div className="w-full h-full rounded-full overflow-hidden bg-slate-900 border-4 border-white dark:border-slate-950 relative flex items-center justify-center">
                <img
                  src={PERSONAL_INFO.profilePhoto}
                  alt={PERSONAL_INFO.fullName}
                  width={640}
                  height={676}
                  fetchPriority="high"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    if (PERSONAL_INFO.fallbackPhoto && e.currentTarget.src !== PERSONAL_INFO.fallbackPhoto) {
                      e.currentTarget.src = PERSONAL_INFO.fallbackPhoto;
                    }
                  }}
                  className="w-full h-full object-cover object-top relative z-10 transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>

            {/* Floating Analytics Status Pill */}
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 z-20">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.45 }}
                className="px-4 py-1.5 rounded-full glass-pill text-[11px] font-mono font-bold text-slate-800 dark:text-cyan-200 flex items-center gap-1.5 shadow-xl whitespace-nowrap"
              >
                <Sparkles className="w-3.5 h-3.5 text-cyan-500 dark:text-cyan-400 shrink-0" />
                <span>SQL • Power BI • Healthcare BI</span>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Right Content Column */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-2">
          {/* Role Sub-Badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-700 dark:text-cyan-300 text-xs font-mono font-bold tracking-wider uppercase mb-4 shadow-[0_0_15px_rgba(6,182,212,0.15)]"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500 dark:bg-cyan-400" />
            </span>
            {PERSONAL_INFO.badge}
          </motion.div>

          {/* Name Display */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold tracking-tight text-slate-900 dark:text-slate-100 mb-3 leading-tight"
          >
            Hi, I&apos;m{' '}
            <span className="bg-gradient-to-r from-slate-900 via-cyan-600 to-indigo-700 dark:from-white dark:via-cyan-300 dark:to-purple-400 bg-clip-text text-transparent">
              {PERSONAL_INFO.fullName}
            </span>
          </motion.h1>

          {/* Tagline with Vibrant Colorful Highlight */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="text-base sm:text-lg text-slate-700 dark:text-slate-300 max-w-2xl font-normal leading-relaxed mb-6"
          >
            Turning messy data into decisions —{' '}
            <span className="inline-block px-3 py-1 rounded-xl bg-gradient-to-r from-cyan-500/15 via-teal-500/15 to-purple-500/15 dark:from-cyan-500/25 dark:via-teal-500/25 dark:to-purple-500/25 border border-cyan-500/40 dark:border-cyan-400/50 shadow-sm dark:shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-transform duration-300 hover:scale-[1.03]">
              <span className="bg-gradient-to-r from-cyan-700 via-teal-700 to-indigo-700 dark:from-cyan-300 dark:via-teal-200 dark:to-amber-300 bg-clip-text text-transparent font-extrabold">
                SQL, Power BI &amp; analytics with a healthcare edge.
              </span>
            </span>
          </motion.p>

          {/* Professional Bio */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.32 }}
            className="glass-card p-4 sm:p-5 rounded-2xl text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed mb-8 max-w-2xl"
          >
            {PERSONAL_INFO.bio}
          </motion.div>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-8"
          >
            {/* Contact Me Button */}
            <motion.button
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => scrollToSection('contact')}
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-400 to-teal-300 hover:from-cyan-300 hover:to-teal-200 text-slate-950 font-bold text-sm tracking-wide shadow-[0_0_22px_rgba(6,182,212,0.42)] hover:shadow-[0_0_32px_rgba(6,182,212,0.65)] flex items-center gap-2 transition-shadow cursor-pointer"
              id="hero-contact-btn"
            >
              Contact Me
              <ArrowRight className="w-4 h-4" />
            </motion.button>

            {/* View Projects Button */}
            <motion.button
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => scrollToSection('projects')}
              className="px-6 py-3.5 rounded-xl bg-white dark:bg-slate-900/90 hover:bg-slate-100 dark:hover:bg-slate-800/90 text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-700/80 hover:border-cyan-500/50 font-semibold text-sm transition-colors shadow-sm hover:shadow-md cursor-pointer"
              id="hero-projects-btn"
            >
              View Projects
            </motion.button>

            {/* Resume Button */}
            <motion.a
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href={PERSONAL_INFO.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-teal-500/10 via-cyan-500/10 to-indigo-500/10 hover:from-teal-500/20 hover:via-cyan-500/20 hover:to-indigo-500/20 text-slate-800 dark:text-slate-200 border border-teal-500/30 dark:border-cyan-400/40 hover:border-cyan-400 font-semibold text-sm flex items-center gap-2 shadow-sm hover:shadow-[0_0_20px_rgba(6,182,212,0.25)] transition-colors group"
              id="hero-resume-btn"
            >
              <FileText className="w-4 h-4 text-cyan-600 dark:text-cyan-400 transition-transform group-hover:scale-110" />
              Resume
              <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-cyan-400 ml-0.5" />
            </motion.a>
          </motion.div>

          {/* Social Links Bar */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.48 }}
            className="flex items-center gap-3"
          >
            <span className="text-xs font-mono uppercase text-slate-500 dark:text-slate-400 tracking-wider mr-2 hidden sm:inline">
              Connect:
            </span>

            <motion.a
              whileHover={{ y: -3, scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
              href={PERSONAL_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 hover:border-cyan-500/60 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors shadow-sm hover:shadow-md dark:hover:shadow-[0_0_15px_rgba(6,182,212,0.3)]"
              aria-label="LinkedIn Profile"
              id="hero-social-linkedin"
            >
              <Linkedin className="w-5 h-5" />
            </motion.a>

            <motion.a
              whileHover={{ y: -3, scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 hover:border-cyan-500/60 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors shadow-sm hover:shadow-md dark:hover:shadow-[0_0_15px_rgba(6,182,212,0.3)]"
              aria-label="GitHub Profile"
              id="hero-social-github"
            >
              <Github className="w-5 h-5" />
            </motion.a>

            <motion.a
              whileHover={{ y: -3, scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
              href={PERSONAL_INFO.emailUrl}
              className="w-11 h-11 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 hover:border-cyan-500/60 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors shadow-sm hover:shadow-md dark:hover:shadow-[0_0_15px_rgba(6,182,212,0.3)]"
              aria-label="Send Email"
              id="hero-social-email"
            >
              <Mail className="w-5 h-5" />
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
