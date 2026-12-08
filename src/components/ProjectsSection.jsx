import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, Github, ExternalLink } from 'lucide-react';
import { PROJECTS } from '../data/projects.js';
import SectionHeading from './SectionHeading.jsx';
import ProjectCard from './ProjectCard.jsx';
import { EASE_OUT_EXPO } from '../utils/motionPresets.js';

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && selectedProject) {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  return (
    <section
      id="projets"
      className="py-20 sm:py-24 border-b border-white/[0.06]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="03"
          eyebrow="Réalisations Techniques"
          title="Projets phares"
          description="Trois applications backend et fullstack illustrant ma pratique de Spring Boot, de la sécurité JWT, de la modélisation relationnelle et des tests unitaires."
        />

        <div className="space-y-8 lg:space-y-10">
          {PROJECTS.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              reverse={idx % 2 === 1}
              onPreviewImage={setSelectedProject}
            />
          ))}
        </div>
      </div>

      {/* Lightbox Modal for Project Architectural Visual */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`Aperçu visuel — ${selectedProject.title}`}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#09090B]/90 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl rounded-2xl bg-[#161B22] border border-white/15 overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-white/10">
                <div className="min-w-0">
                  <p className="text-xs font-mono text-[#2563EB]">
                    Projet {selectedProject.index} · {selectedProject.category}
                  </p>
                  <h3 className="text-lg font-bold text-[#F8FAFC] truncate">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Fermer l'aperçu"
                  className="w-10 h-10 rounded-lg bg-[#0D1117] border border-white/10 hover:border-[#2563EB]/50 flex items-center justify-center text-[#94A3B8] hover:text-[#F8FAFC] transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <div className="bg-[#09090B] aspect-video w-full overflow-hidden">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="px-5 py-4 flex flex-wrap items-center justify-between gap-4 bg-[#161B22] border-t border-white/10">
                <p className="text-sm text-[#94A3B8] max-w-xl">
                  {selectedProject.description}
                </p>
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-sm font-semibold text-[#F8FAFC] transition-colors whitespace-nowrap shrink-0"
                >
                  <Github className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Ouvrir sur GitHub</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
