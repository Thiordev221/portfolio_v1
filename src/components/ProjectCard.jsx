import { useState } from 'react';
import { motion } from 'motion/react';
import {
  CheckCircle2,
  ExternalLink,
  Github,
  Layers,
  Maximize2,
} from 'lucide-react';
import { EASE_OUT_EXPO, sectionReveal, viewportSettings } from '../utils/motionPresets.js';

export default function ProjectCard({ project, reverse = false, onPreviewImage }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <motion.article
      variants={sectionReveal}
      initial="hidden"
      whileInView="visible"
      viewport={viewportSettings}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
      className="rounded-2xl bg-[#161B22] border border-white/10 hover:border-[#2563EB]/45 overflow-hidden transition-colors duration-200"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Visual Showcase Column */}
        <div
          className={`lg:col-span-5 flex flex-col justify-between bg-[#09090B] border-b lg:border-b-0 border-white/10 ${
            reverse ? 'lg:order-2 lg:border-l' : 'lg:order-1 lg:border-r'
          }`}
        >
          <div className="relative flex-1 min-h-[230px] sm:min-h-[270px] overflow-hidden group">
            {!imageFailed ? (
              <img
                src={project.image}
                alt={project.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImageFailed(true)}
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            ) : (
              <div className="w-full h-full min-h-[240px] flex flex-col items-center justify-center p-6 bg-gradient-to-br from-[#09090B] via-[#0D1117] to-[#161B22]">
                <Layers className="w-10 h-10 text-[#2563EB] mb-3" aria-hidden="true" />
                <p className="text-sm font-semibold text-[#F8FAFC] text-center">
                  {project.title}
                </p>
              </div>
            )}

            {/* Measured subtle bottom scrim */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/20 to-transparent opacity-80"
            />

            {/* Lightbox Expand Button */}
            {!imageFailed && (
              <button
                type="button"
                onClick={() => onPreviewImage(project)}
                aria-label={`Agrandir l'illustration de ${project.title}`}
                className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-lg bg-[#0D1117]/85 hover:bg-[#2563EB] border border-white/15 text-xs font-medium text-[#F8FAFC] backdrop-blur-sm transition-colors duration-150 cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Aperçu</span>
              </button>
            )}
          </div>

          {/* Distinct Engineering Highlights Strip */}
          <dl className="grid grid-cols-3 divide-x divide-white/[0.08] border-t border-white/10 bg-[#0D1117]/70">
            {project.architectureSummary.map((spec) => (
              <div key={spec.label} className="p-3.5 min-w-0">
                <dt className="text-[11px] font-medium text-[#94A3B8] truncate">
                  {spec.label}
                </dt>
                <dd className="mt-1 text-xs font-mono font-medium text-[#F8FAFC] truncate">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Project Details Column */}
        <div
          className={`lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-7 ${
            reverse ? 'lg:order-1' : 'lg:order-2'
          }`}
        >
          <div className="space-y-5">
            {/* Unboxed Project Index & Category */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#94A3B8]">
              <span className="font-mono tabular-nums text-[#2563EB] font-semibold">
                Projet {project.index}
              </span>
              <span aria-hidden="true">·</span>
              <span>{project.category}</span>
            </div>

            <h3 className="font-display text-2xl sm:text-[1.75rem] font-bold tracking-tight text-[#F8FAFC] leading-snug">
              {project.title}
            </h3>

            <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
              {project.description}
            </p>

            {/* Key Features */}
            <div className="pt-1">
              <h4 className="text-xs font-semibold tracking-wide text-[#94A3B8] mb-3">
                Fonctionnalités principales
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2.5">
                {project.features.map((feature, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-[#E2E8F0] leading-snug"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Technologies Badges & GitHub Action */}
          <div className="pt-5 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-end justify-between gap-5">
            <div>
              <h4 className="text-xs font-semibold tracking-wide text-[#94A3B8] mb-2.5">
                Technologies utilisées
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center px-2.5 py-1 rounded-md bg-[#0D1117] border border-[#2563EB]/30 text-xs font-mono font-medium text-[#93C5FD] whitespace-nowrap"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-sm font-semibold text-[#F8FAFC] transition-colors duration-150 whitespace-nowrap shrink-0 self-start sm:self-end"
            >
              <Github className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Code sur GitHub</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
