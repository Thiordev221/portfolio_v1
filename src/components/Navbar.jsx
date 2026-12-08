import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X, FileDown } from 'lucide-react';
import { NAVIGATION_LINKS, PROFILE_DATA } from '../data/profile.js';
import { EASE_OUT_EXPO } from '../utils/motionPresets.js';

export default function Navbar({ onOpenCv }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('accueil');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const scrollPosition = window.scrollY + 120;
      for (let i = NAVIGATION_LINKS.length - 1; i >= 0; i -= 1) {
        const link = NAVIGATION_LINKS[i];
        const element = document.getElementById(link.id);
        if (element && element.offsetTop <= scrollPosition) {
          setActiveSection(link.id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (id) => {
    setActiveSection(id);
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-[#0D1117]/90 backdrop-blur-md border-b border-white/10'
          : 'bg-[#0D1117]/80 backdrop-blur-sm border-b border-white/[0.06]'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#accueil"
          onClick={() => handleNavClick('accueil')}
          className="font-display text-xl font-extrabold tracking-tight text-[#F8FAFC] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded px-1 py-0.5"
          aria-label="Abdoulaye Thior — Accueil"
        >
          AT<span className="text-[#2563EB]">.</span>
        </a>

        {/* Zone 2: Desktop Navigation Links */}
        <nav aria-label="Navigation principale" className="hidden lg:flex items-center gap-7">
          {NAVIGATION_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => handleNavClick(item.id)}
                className={`relative py-2 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#F8FAFC]'
                    : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-underline"
                    transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                    className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#2563EB] rounded-full"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCv}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 min-h-[40px] text-sm font-medium text-[#F8FAFC] bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <FileDown className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Mon CV</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-white/10 bg-[#161B22] text-[#F8FAFC] hover:border-[#2563EB]/50 transition-colors duration-150 cursor-pointer"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
            className="lg:hidden overflow-hidden border-t border-white/10 bg-[#09090B]/95 backdrop-blur-lg"
          >
            <nav
              aria-label="Navigation mobile"
              className="max-w-[1200px] mx-auto px-4 sm:px-6 py-4 flex flex-col gap-1"
            >
              {NAVIGATION_LINKS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => handleNavClick(item.id)}
                    className={`flex items-center justify-between px-4 min-h-[44px] rounded-lg text-sm font-medium transition-colors duration-150 ${
                      isActive
                        ? 'bg-[#2563EB]/15 text-[#F8FAFC] border border-[#2563EB]/30'
                        : 'text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#161B22]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="text-xs font-mono text-[#2563EB]">Actif</span>
                    )}
                  </a>
                );
              })}

              <div className="pt-3 mt-2 border-t border-white/10 flex flex-col sm:hidden">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenCv();
                  }}
                  className="inline-flex items-center justify-center gap-2 px-4 min-h-[44px] text-sm font-medium text-[#F8FAFC] bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors duration-150 cursor-pointer"
                >
                  <FileDown className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Télécharger mon CV</span>
                </button>
              </div>

              <div className="pt-3 mt-2 border-t border-white/10 flex items-center justify-between px-2 text-xs text-[#94A3B8]">
                <span>{PROFILE_DATA.contact.location}</span>
                <div className="flex items-center gap-4">
                  <a
                    href={PROFILE_DATA.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#F8FAFC] transition-colors"
                  >
                    GitHub
                  </a>
                  <a
                    href={PROFILE_DATA.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#F8FAFC] transition-colors"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
