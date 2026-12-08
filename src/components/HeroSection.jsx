import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowDownRight,
  FileDown,
  Github,
  Linkedin,
  Layers,
  ShieldCheck,
  Database,
  Server,
  Terminal,
} from 'lucide-react';
import { PROFILE_DATA } from '../data/profile.js';
import { EASE_OUT_EXPO } from '../utils/motionPresets.js';

const ARCHITECTURE_LAYERS = [
  {
    layer: '01',
    title: 'API REST & Contrôleurs',
    detail: 'Spring Web · Validation DTO · OpenAPI',
    icon: Server,
  },
  {
    layer: '02',
    title: 'Chaîne de Sécurité',
    detail: 'Spring Security · JWT RS256 · Refresh Rotation',
    icon: ShieldCheck,
  },
  {
    layer: '03',
    title: 'Logique Métier & Mapping',
    detail: 'Services · MapStruct · Tests Unitaires',
    icon: Layers,
  },
  {
    layer: '04',
    title: 'Persistance & Conteneurisation',
    detail: 'Spring Data JPA · PostgreSQL · Docker',
    icon: Database,
  },
];

export default function HeroSection({ onOpenCv }) {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="accueil"
      className="relative overflow-hidden border-b border-white/[0.06] bg-architectural-grid"
    >
      {/* Subtle architectural cobalt illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[520px] h-[520px] rounded-full bg-[#2563EB]/[0.08] blur-[120px]"
      />

      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Editorial Typography & Core Actions */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
            className="lg:col-span-7 flex flex-col justify-between gap-8"
          >
            <div className="space-y-6">
              <p className="text-sm sm:text-base font-medium text-[#94A3B8] tracking-wide">
                {PROFILE_DATA.roleTitle}
              </p>

              <h1 className="font-display text-4xl sm:text-5xl xl:text-[3.65rem] font-extrabold tracking-tight text-[#F8FAFC] leading-[1.08]">
                {PROFILE_DATA.fullName}
              </h1>

              <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed max-w-2xl">
                {PROFILE_DATA.heroDescription}
              </p>

              {/* Highlighted Catchphrase */}
              <div className="rounded-xl bg-[#161B22] border border-[#2563EB]/30 px-5 py-4 max-w-xl">
                <div className="flex items-start gap-3">
                  <Terminal
                    className="w-5 h-5 text-[#2563EB] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <p className="font-mono text-sm sm:text-base font-medium text-[#F8FAFC] tracking-tight">
                    “{PROFILE_DATA.tagline}”
                  </p>
                </div>
              </div>
            </div>

            {/* CTAs and Social Links */}
            <div className="space-y-6 pt-2">
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#projets"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] text-sm sm:text-base font-semibold text-[#F8FAFC] bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <span>Explorer mes projets</span>
                  <ArrowDownRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={onOpenCv}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] text-sm sm:text-base font-medium text-[#F8FAFC] bg-[#161B22] hover:bg-[#1E2631] border border-white/15 hover:border-[#2563EB]/50 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <FileDown className="w-4 h-4 text-[#2563EB] shrink-0" aria-hidden="true" />
                  <span>Télécharger mon CV</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-6 text-sm text-[#94A3B8]">
                <a
                  href={PROFILE_DATA.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 py-1.5 hover:text-[#F8FAFC] transition-colors duration-150 group"
                >
                  <Github
                    className="w-4 h-4 text-[#94A3B8] group-hover:text-[#2563EB] transition-colors"
                    aria-hidden="true"
                  />
                  <span>GitHub</span>
                </a>

                <span aria-hidden="true" className="text-white/20">
                  ·
                </span>

                <a
                  href={PROFILE_DATA.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 py-1.5 hover:text-[#F8FAFC] transition-colors duration-150 group"
                >
                  <Linkedin
                    className="w-4 h-4 text-[#94A3B8] group-hover:text-[#2563EB] transition-colors"
                    aria-hidden="true"
                  />
                  <span>LinkedIn</span>
                </a>

                <span aria-hidden="true" className="text-white/20 hidden sm:inline">
                  ·
                </span>

                <span className="hidden sm:inline text-xs sm:text-sm text-[#94A3B8]">
                  {PROFILE_DATA.contact.location}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Abstract Software Engineering Visual & Layered Stack Composition */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: EASE_OUT_EXPO }}
            className="lg:col-span-5 flex"
          >
            <div className="w-full rounded-2xl bg-[#161B22] border border-white/10 overflow-hidden flex flex-col justify-between">
              {/* Architectural 3D Hardware/Software Layers Image */}
              <div className="relative aspect-[4/3] w-full bg-[#09090B] overflow-hidden border-b border-white/10">
                {!imageError ? (
                  <img
                    src={PROFILE_DATA.heroImage}
                    alt="Représentation architecturale abstraite d'une infrastructure logicielle backend en couches"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-[#09090B] via-[#0D1117] to-[#161B22]">
                    <Layers className="w-10 h-10 text-[#2563EB] mb-3" aria-hidden="true" />
                    <p className="text-sm font-medium text-[#F8FAFC]">
                      Architecture Backend Java &amp; Spring Boot
                    </p>
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#161B22] via-transparent to-transparent opacity-80"
                />
              </div>

              {/* Clean Layered Software Engineering Schematic */}
              <div className="p-5 sm:p-6 space-y-3">
                <div className="flex items-center justify-between text-xs text-[#94A3B8] pb-2 border-b border-white/[0.06]">
                  <span className="font-medium text-[#F8FAFC]">
                    Architecture Applicative
                  </span>
                  <span className="font-mono text-[#2563EB]">Java · Spring Boot</span>
                </div>

                <div className="divide-y divide-white/[0.06]">
                  {ARCHITECTURE_LAYERS.map((item) => {
                    const LayerIcon = item.icon;
                    return (
                      <div
                        key={item.layer}
                        className="py-2.5 first:pt-1 last:pb-0 flex items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="font-mono tabular-nums text-xs text-[#2563EB] font-semibold shrink-0">
                            {item.layer}
                          </span>
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-[#F8FAFC] truncate">
                              {item.title}
                            </p>
                            <p className="text-xs text-[#94A3B8] truncate">
                              {item.detail}
                            </p>
                          </div>
                        </div>
                        <LayerIcon
                          className="w-4 h-4 text-[#94A3B8] shrink-0"
                          aria-hidden="true"
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
