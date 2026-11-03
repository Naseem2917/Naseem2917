import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, Github, Linkedin, Mail, FileText, ArrowUpRight, Home, User, FolderGit2, Cpu, GraduationCap } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { BrandLogo } from '../common/BrandLogo';

const SECTION_IDS = ['home', 'about', 'projects', 'skills', 'experience', 'contact'];

const NAV_ITEMS = [
  { label: 'Home', href: '#home', icon: Home },
  { label: 'About', href: '#about', icon: User },
  { label: 'Projects', href: '#projects', icon: FolderGit2 },
  { label: 'Stack', href: '#skills', icon: Cpu },
  { label: 'Timeline', href: '#experience', icon: GraduationCap },
  { label: 'Contact', href: '#contact', icon: Mail },
];

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const scrollPosition = window.scrollY + 180;
      for (let i = SECTION_IDS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTION_IDS[i]);
        if (el) {
          const top = el.offsetTop;
          if (scrollPosition >= top) {
            setActiveIndex(i);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const scrollToHref = (href: string) => {
    const targetId = href.replace('#', '');
    const targetEl = document.getElementById(targetId);

    if (targetEl) {
      if (targetId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const navbarOffset = 76;
        const targetTop = targetEl.getBoundingClientRect().top + window.scrollY - navbarOffset;
        window.scrollTo({ top: Math.max(targetTop, 0), behavior: 'smooth' });
      }
      window.history.pushState(null, '', href);
    }
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string, index: number) => {
    e.preventDefault();
    setActiveIndex(index);
    setMobileMenuOpen(false);
    scrollToHref(href);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-200 px-3 sm:px-6 lg:px-8 py-3">
      <div
        className={`max-w-7xl mx-auto rounded-2xl transition-all duration-200 px-4 sm:px-6 py-2.5 flex items-center justify-between border ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md border-slate-300 shadow-md'
            : 'bg-white/85 backdrop-blur-md border-slate-200/90 shadow-[0_2px_16px_-4px_rgba(15,23,42,0.05)]'
        }`}
      >
        {/* Monogram Brand */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home', 0)}
          className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 rounded-lg shrink-0"
          aria-label="Naseem Khan Home"
        >
          <BrandLogo size={32} className="group-hover:opacity-90 transition-opacity" />
          <div className="flex flex-col">
            <span className="font-display font-bold text-sm tracking-tight text-slate-900 flex items-center gap-1.5">
              NASEEM KHAN
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500" title="Available for opportunities" />
            </span>
            <span className="text-[10px] font-mono text-slate-500">B.Sc. IT &bull; Software Developer</span>
          </div>
        </a>

        {/* Center Liquid Glass Navigation Group (Clean designali-in Liquid Glass Button aesthetic) */}
        <nav
          className="hidden lg:flex items-center gap-1 p-1 rounded-full bg-slate-100/70 border border-slate-200/80 backdrop-blur-md relative"
          aria-label="Main Navigation"
        >
          {NAV_ITEMS.map((item, index) => {
            const isActive = activeIndex === index;
            const Icon = item.icon;

            return (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href, index)}
                className={`relative px-4 py-1.5 text-xs font-medium rounded-full transition-colors flex items-center gap-1.5 z-10 select-none ${
                  isActive
                    ? 'text-slate-900 font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {/* Fluid Liquid Glass Pill Gliding with Spring Physics */}
                {isActive && (
                  <motion.div
                    layoutId="liquidGlassNavActivePill"
                    transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-white/95 border border-slate-200/90 shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),0_2px_8px_-2px_rgba(15,23,42,0.08)] backdrop-blur-md"
                  >
                    {/* Top specular reflection rim */}
                    <span className="pointer-events-none absolute inset-x-2 top-0 h-[1px] bg-gradient-to-r from-transparent via-white to-transparent opacity-90" />
                  </motion.div>
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                </span>
              </a>
            );
          })}
        </nav>

        {/* Right Action Icons & Resume */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="hidden sm:flex items-center gap-1.5">
            <a
              href={portfolioData.personal.github}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100/80 transition-colors"
              aria-label="GitHub Profile"
              title="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={portfolioData.personal.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100/80 transition-colors"
              aria-label="LinkedIn Profile"
              title="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${portfolioData.personal.email}`}
              className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100/80 transition-colors"
              aria-label="Send Email"
              title="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
            
            <a
              href={portfolioData.personal.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-medium text-xs transition-colors shadow-sm"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Resume (.PDF)</span>
            </a>
          </div>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition-colors"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-2 max-w-7xl mx-auto rounded-xl border border-slate-200 p-4 shadow-xl bg-white/98 backdrop-blur-xl animate-in fade-in slide-in-from-top-2 duration-150">
          <div className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((link, index) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href, index)}
                  className="px-3.5 py-2.5 text-sm font-medium text-slate-700 hover:text-slate-900 hover:bg-slate-50 rounded-lg transition-colors flex items-center justify-between"
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4 text-slate-600" />
                    <span>{link.label}</span>
                  </div>
                  <span className="text-xs font-mono text-slate-400">&rarr;</span>
                </a>
              );
            })}

            <div className="h-px bg-slate-200 my-2" />

            <div className="flex items-center justify-between pt-1">
              <div className="flex gap-2">
                <a
                  href={portfolioData.personal.github}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-lg bg-slate-50 text-slate-700 hover:text-slate-900 border border-slate-200"
                  aria-label="GitHub"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={portfolioData.personal.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-lg bg-slate-50 text-slate-700 hover:text-slate-900 border border-slate-200"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={portfolioData.personal.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 flex items-center gap-1.5 text-xs font-medium"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Resume (.PDF)</span>
                </a>
              </div>
              <a
                href={`mailto:${portfolioData.personal.email}`}
                className="text-xs font-mono text-slate-700 hover:underline flex items-center gap-1 font-medium"
              >
                <span>{portfolioData.personal.email}</span>
                <ArrowUpRight className="w-3 h-3 text-slate-400" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
