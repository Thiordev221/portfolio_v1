import { motion } from 'motion/react';
import { Award, GraduationCap, Calendar, MapPin } from 'lucide-react';
import { PROFILE_DATA } from '../data/profile.js';
import SectionHeading from './SectionHeading.jsx';
import { EASE_OUT_EXPO, sectionReveal, viewportSettings } from '../utils/motionPresets.js';

export default function EducationSection() {
  const { degree, certification } = PROFILE_DATA.education;

  return (
    <section
      id="formation"
      className="py-20 sm:py-24 border-b border-white/[0.06] bg-[#09090B]/40"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="04"
          eyebrow="Parcours Académique"
          title="Formation & Certifications"
          description="Cursus universitaire en génie logiciel et certification dédiée au développement frontend moderne."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {/* Academic Degree */}
          <motion.article
            variants={sectionReveal}
            initial="hidden"
            whileInView="visible"
            viewport={viewportSettings}
            whileHover={{ y: -2 }}
            transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
            className="rounded-2xl bg-[#161B22] border border-white/10 hover:border-[#2563EB]/45 p-6 sm:p-8 flex flex-col justify-between transition-colors duration-200"
          >
            <div>
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/[0.08]">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-[#2563EB]/10 border border-[#2563EB]/25 flex items-center justify-center shrink-0">
                    <GraduationCap
                      className="w-5 h-5 text-[#2563EB]"
                      aria-hidden="true"
                    />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#2563EB]">
                      Formation universitaire
                    </p>
                    <h3 className="text-xl font-bold text-[#F8FAFC] mt-0.5">
                      {degree.title}
                    </h3>
                  </div>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <p className="flex items-center gap-2.5 text-sm sm:text-base font-medium text-[#E2E8F0]">
                  <MapPin
                    className="w-4 h-4 text-[#94A3B8] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{degree.institution}</span>
                </p>

                <p className="flex items-center gap-2.5 text-sm text-[#94A3B8] font-mono tabular-nums">
                  <Calendar
                    className="w-4 h-4 text-[#94A3B8] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{degree.period}</span>
                </p>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-white/[0.06]">
              <p className="text-sm text-[#CBD5E1]">{degree.specialization}</p>
            </div>
          </motion.article>

          {/* Certification */}
          <motion.article
            variants={sectionReveal}
            initial="hidden"
            whileInView="visible"
            viewport={viewportSettings}
            whileHover={{ y: -2 }}
            transition={{ duration: 0.25, delay: 0.06, ease: EASE_OUT_EXPO }}
            className="rounded-2xl bg-[#161B22] border border-white/10 hover:border-[#2563EB]/45 p-6 sm:p-8 flex flex-col justify-between transition-colors duration-200"
          >
            <div>
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/[0.08]">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-[#2563EB]/10 border border-[#2563EB]/25 flex items-center justify-center shrink-0">
                    <Award
                      className="w-5 h-5 text-[#2563EB]"
                      aria-hidden="true"
                    />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#2563EB]">
                      Certification
                    </p>
                    <h3 className="text-xl font-bold text-[#F8FAFC] mt-0.5">
                      {certification.title}
                    </h3>
                  </div>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <p className="text-sm sm:text-base font-medium text-[#E2E8F0]">
                  {certification.issuer}
                </p>

                <p className="flex items-center gap-2.5 text-sm text-[#94A3B8] font-mono tabular-nums">
                  <Calendar
                    className="w-4 h-4 text-[#94A3B8] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{certification.date}</span>
                </p>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-white/[0.06]">
              <p className="text-sm text-[#CBD5E1]">
                Fondamentaux Angular pour la conception d’interfaces web structurées et connectées aux API REST.
              </p>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
