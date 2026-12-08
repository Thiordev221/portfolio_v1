import { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { SKILL_CATEGORIES, SKILL_FILTERS } from '../data/skills.js';
import SectionHeading from './SectionHeading.jsx';
import IconRenderer from './IconRenderer.jsx';
import { EASE_OUT_EXPO, sectionReveal, viewportSettings } from '../utils/motionPresets.js';

export default function SkillsSection() {
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleCategories = useMemo(() => {
    if (activeFilter === 'all') {
      return SKILL_CATEGORIES;
    }
    const filterObj = SKILL_FILTERS.find((item) => item.id === activeFilter);
    if (!filterObj?.categories) {
      return SKILL_CATEGORIES;
    }
    return SKILL_CATEGORIES.filter((cat) =>
      filterObj.categories.includes(cat.id)
    );
  }, [activeFilter]);

  return (
    <section
      id="competences"
      className="py-20 sm:py-24 border-b border-white/[0.06] bg-[#09090B]/40"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 md:mb-14">
          <div className="max-w-2xl">
            <SectionHeading
              index="02"
              eyebrow="Environnement Technique"
              title="Compétences"
              description="Technologies, protocoles de sécurité et principes d’architecture que je mobilise pour concevoir des applications fiables."
            />
          </div>

          {/* Interactive Category Filter */}
          <div
            role="tablist"
            aria-label="Filtrer les catégories de compétences"
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#161B22] border border-white/10 self-start lg:self-end lg:mb-14"
          >
            {SKILL_FILTERS.map((filter) => {
              const isSelected = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`px-3.5 py-2 min-h-[38px] text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#2563EB] text-[#F8FAFC]'
                      : 'text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-white/[0.04]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleCategories.map((category, idx) => (
            <motion.article
              key={category.id}
              variants={sectionReveal}
              initial="hidden"
              whileInView="visible"
              viewport={viewportSettings}
              whileHover={{ y: -3 }}
              transition={{
                duration: 0.25,
                delay: idx * 0.04,
                ease: EASE_OUT_EXPO,
              }}
              className="rounded-2xl bg-[#161B22] border border-white/10 hover:border-[#2563EB]/45 p-6 flex flex-col justify-between transition-colors duration-200"
            >
              <div>
                {/* Card Header */}
                <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/[0.06]">
                  <div>
                    <p className="text-xs font-medium text-[#2563EB] mb-1">
                      {category.domain}
                    </p>
                    <h3 className="text-lg font-bold text-[#F8FAFC]">
                      {category.title}
                    </h3>
                  </div>

                  <div className="w-10 h-10 rounded-xl bg-[#2563EB]/10 border border-[#2563EB]/25 flex items-center justify-center shrink-0">
                    <IconRenderer
                      name={category.iconName}
                      className="w-5 h-5 text-[#2563EB]"
                    />
                  </div>
                </div>

                <p className="mt-4 text-sm text-[#94A3B8] leading-relaxed">
                  {category.description}
                </p>

                {/* Skill Items List (no invented percentages) */}
                <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {category.items.map((skill) => (
                    <li
                      key={skill.name}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-[#0D1117] border border-white/[0.07] text-xs sm:text-sm font-medium text-[#E2E8F0]"
                    >
                      <IconRenderer
                        name={skill.iconName}
                        className="w-4 h-4 text-[#2563EB] shrink-0"
                      />
                      <span className="truncate">{skill.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
