import { motion } from 'motion/react';
import { GraduationCap, Server, MapPin, Briefcase } from 'lucide-react';
import { PROFILE_DATA } from '../data/profile.js';
import SectionHeading from './SectionHeading.jsx';
import {
  sectionReveal,
  staggerContainer,
  staggerItem,
  viewportSettings,
} from '../utils/motionPresets.js';

const HIGHLIGHT_ICONS = {
  Formation: GraduationCap,
  Spécialisation: Server,
  Localisation: MapPin,
  Situation: Briefcase,
};

export default function AboutSection() {
  const { about } = PROFILE_DATA;

  return (
    <section
      id="a-propos"
      className="py-20 sm:py-24 border-b border-white/[0.06]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="01"
          eyebrow="Profil & Démarche"
          title={about.title}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Narrative Presentation */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportSettings}
            className="lg:col-span-7 space-y-5 text-base sm:text-[17px] text-[#CBD5E1] leading-[1.75]"
          >
            {about.paragraphs.map((paragraph, idx) => (
              <motion.p key={idx} variants={staggerItem}>
                {paragraph}
              </motion.p>
            ))}
          </motion.div>

          {/* Key Profile Facts */}
          <motion.aside
            variants={sectionReveal}
            initial="hidden"
            whileInView="visible"
            viewport={viewportSettings}
            aria-label="Informations clés"
            className="lg:col-span-5 rounded-2xl bg-[#161B22] border border-white/10 p-6 sm:p-7"
          >
            <h3 className="text-base font-semibold text-[#F8FAFC] pb-4 border-b border-white/[0.08]">
              Repères essentiels
            </h3>

            <dl className="divide-y divide-white/[0.06]">
              {about.highlights.map((item) => {
                const Icon = HIGHLIGHT_ICONS[item.label] || Briefcase;
                return (
                  <div
                    key={item.label}
                    className="py-4 first:pt-5 last:pb-1 flex items-start gap-4"
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#0D1117] border border-white/10 flex items-center justify-center shrink-0 mt-0.5">
                      <Icon
                        className="w-4 h-4 text-[#2563EB]"
                        aria-hidden="true"
                      />
                    </div>
                    <div className="min-w-0">
                      <dt className="text-xs font-medium text-[#94A3B8]">
                        {item.label}
                      </dt>
                      <dd className="mt-1 text-sm sm:text-base font-semibold text-[#F8FAFC]">
                        {item.value}
                      </dd>
                    </div>
                  </div>
                );
              })}
            </dl>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
