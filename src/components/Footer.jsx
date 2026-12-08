import { Github, Linkedin } from 'lucide-react';
import { NAVIGATION_LINKS, PROFILE_DATA } from '../data/profile.js';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#09090B] py-12">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-white/[0.08]">
          {/* Brand / Name */}
          <div>
            <a
              href="#accueil"
              className="font-display text-lg font-bold text-[#F8FAFC] tracking-tight"
            >
              {PROFILE_DATA.displayName}
            </a>
            <p className="mt-1 text-xs sm:text-sm text-[#94A3B8]">
              {PROFILE_DATA.roleTitle}
            </p>
          </div>

          {/* Navigation Links */}
          <nav
            aria-label="Navigation pied de page"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#94A3B8]"
          >
            {NAVIGATION_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className="hover:text-[#F8FAFC] transition-colors duration-150 whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a
              href={PROFILE_DATA.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Profil GitHub d'Abdoulaye Thior"
              className="w-10 h-10 rounded-lg bg-[#161B22] border border-white/10 hover:border-[#2563EB]/50 flex items-center justify-center text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
            >
              <Github className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={PROFILE_DATA.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Profil LinkedIn d'Abdoulaye Thior"
              className="w-10 h-10 rounded-lg bg-[#161B22] border border-white/10 hover:border-[#2563EB]/50 flex items-center justify-center text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
            >
              <Linkedin className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#94A3B8]">
          <p>
            © <span className="tabular-nums">{currentYear}</span> {PROFILE_DATA.displayName}. Tous droits réservés.
          </p>
          <p>{PROFILE_DATA.contact.location}</p>
        </div>
      </div>
    </footer>
  );
}
