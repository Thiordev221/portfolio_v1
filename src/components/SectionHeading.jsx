import { motion } from 'motion/react';
import { sectionReveal, viewportSettings } from '../utils/motionPresets.js';

export default function SectionHeading({ index, eyebrow, title, description }) {
  return (
    <motion.div
      variants={sectionReveal}
      initial="hidden"
      whileInView="visible"
      viewport={viewportSettings}
      className="max-w-2xl mb-12 md:mb-14"
    >
      <div className="flex items-center gap-3 text-xs font-medium text-[#94A3B8] mb-3 tracking-wide">
        {index && (
          <span className="font-mono tabular-nums text-[#2563EB] font-semibold">
            {index}.
          </span>
        )}
        {eyebrow && <span>{eyebrow}</span>}
      </div>
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC] leading-tight">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base text-[#94A3B8] leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
}
