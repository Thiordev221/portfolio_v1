import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, Printer, Download } from 'lucide-react';
import { PROFILE_DATA } from '../data/profile.js';
import { SKILL_CATEGORIES } from '../data/skills.js';
import { PROJECTS } from '../data/projects.js';
import { EASE_OUT_EXPO } from '../utils/motionPresets.js';

function buildCvTextContent() {
  const lines = [
    PROFILE_DATA.fullName,
    PROFILE_DATA.roleTitle,
    `${PROFILE_DATA.contact.location} | ${PROFILE_DATA.contact.email} | ${PROFILE_DATA.contact.phone}`,
    `GitHub : ${PROFILE_DATA.socials.github}`,
    `LinkedIn : ${PROFILE_DATA.socials.linkedin}`,
    '',
    'PROFIL',
    '------',
    ...PROFILE_DATA.about.paragraphs,
    '',
    'COMPÉTENCES TECHNIQUES',
    '----------------------',
    ...SKILL_CATEGORIES.map(
      (cat) => `${cat.title} : ${cat.items.map((i) => i.name).join(', ')}`
    ),
    '',
    'PROJETS PRINCIPAUX',
    '------------------',
    ...PROJECTS.flatMap((p) => [
      `${p.title} (${p.technologies.join(', ')})`,
      p.description,
      ...p.features.map((f) => `- ${f}`),
      `GitHub : ${p.githubUrl}`,
      '',
    ]),
    'FORMATION & CERTIFICATION',
    '-------------------------',
    `${PROFILE_DATA.education.degree.title} — ${PROFILE_DATA.education.degree.institution} (${PROFILE_DATA.education.degree.period})`,
    PROFILE_DATA.education.degree.specialization,
    `${PROFILE_DATA.education.certification.title} — ${PROFILE_DATA.education.certification.issuer} (${PROFILE_DATA.education.certification.date})`,
  ];

  return lines.join('\n');
}

export default function CvModal({ open, onClose }) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && open) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  const handlePrintPdf = () => {
    window.print();
  };

  const handleDownloadText = () => {
    const content = buildCvTextContent();
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'CV_Abdoulaye_Thior_Backend_Java.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Curriculum Vitae — Abdoulaye Thior"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#09090B]/85 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[88vh] flex flex-col rounded-2xl bg-[#161B22] border border-white/15 overflow-hidden shadow-2xl"
          >
            {/* Modal Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-white/10 bg-[#0D1117]">
              <div>
                <h2 className="text-base font-bold text-[#F8FAFC]">
                  Curriculum Vitae — {PROFILE_DATA.displayName}
                </h2>
                <p className="text-xs text-[#94A3B8]">
                  Version imprimable en PDF ou téléchargeable
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handlePrintPdf}
                  className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[38px] rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-xs font-semibold text-[#F8FAFC] transition-colors cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Imprimer / PDF</span>
                </button>

                <button
                  type="button"
                  onClick={handleDownloadText}
                  className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[38px] rounded-lg bg-[#161B22] hover:bg-[#1E2631] border border-white/10 text-xs font-medium text-[#E2E8F0] transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Télécharger (.txt)</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Fermer la fenêtre CV"
                  className="w-9 h-9 rounded-lg bg-[#161B22] border border-white/10 hover:border-[#2563EB]/50 flex items-center justify-center text-[#94A3B8] hover:text-[#F8FAFC] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Printable CV Content */}
            <div
              id="printable-cv"
              className="overflow-y-auto p-6 sm:p-8 space-y-6 bg-[#0D1117] text-[#F8FAFC] text-sm"
            >
              <header className="pb-5 border-b border-white/10">
                <h3 className="font-display text-2xl font-extrabold tracking-tight">
                  {PROFILE_DATA.fullName}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#2563EB]">
                  {PROFILE_DATA.roleTitle}
                </p>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#94A3B8]">
                  <span>{PROFILE_DATA.contact.location}</span>
                  <span>·</span>
                  <span>{PROFILE_DATA.contact.email}</span>
                  <span>·</span>
                  <span className="font-mono">{PROFILE_DATA.contact.phone}</span>
                </div>
              </header>

              <section className="space-y-2">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                  Profil
                </h4>
                <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                  {PROFILE_DATA.heroDescription}
                </p>
              </section>

              <section className="space-y-3">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                  Compétences Techniques
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {SKILL_CATEGORIES.map((cat) => (
                    <div key={cat.id} className="space-y-1">
                      <p className="text-xs font-semibold text-[#F8FAFC]">
                        {cat.title}
                      </p>
                      <p className="text-xs text-[#94A3B8]">
                        {cat.items.map((item) => item.name).join(' · ')}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              <section className="space-y-3">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                  Projets Principaux
                </h4>
                <div className="space-y-4">
                  {PROJECTS.map((project) => (
                    <div key={project.id} className="space-y-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="font-semibold text-[#F8FAFC]">
                          {project.title}
                        </p>
                        <span className="text-[11px] font-mono text-[#94A3B8]">
                          {project.technologies.join(' · ')}
                        </span>
                      </div>
                      <p className="text-xs text-[#CBD5E1]">
                        {project.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              <section className="space-y-2">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                  Formation &amp; Certification
                </h4>
                <div className="space-y-2 text-xs text-[#CBD5E1]">
                  <p>
                    <strong className="text-[#F8FAFC]">
                      {PROFILE_DATA.education.degree.title}
                    </strong>{' '}
                    — {PROFILE_DATA.education.degree.institution} (
                    {PROFILE_DATA.education.degree.period}).{' '}
                    {PROFILE_DATA.education.degree.specialization}
                  </p>
                  <p>
                    <strong className="text-[#F8FAFC]">
                      {PROFILE_DATA.education.certification.title}
                    </strong>{' '}
                    — {PROFILE_DATA.education.certification.issuer} (
                    {PROFILE_DATA.education.certification.date})
                  </p>
                </div>
              </section>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
