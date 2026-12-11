import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { IMAGES } from '../config/BusinessConfig';
import { useLanguage } from '../context/LanguageContext';
import { ResilientImage } from './ResilientImage';

interface AboutSectionProps {
  onPlanClick: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onPlanClick }) => {
  const { t, language, isRTL } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="w-full bg-[#FAF8F3] py-20 sm:py-28 lg:py-32 border-b border-[#E5E2DA]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Editorial Photography Composition */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 relative"
          >
            {/* Architectural gold border offset frame */}
            <div className="relative p-3 sm:p-4 border border-[#B8963E]/45 bg-white">
              <div className="aspect-[4/5] sm:aspect-[4/4.4] overflow-hidden">
                <ResilientImage
                  src={IMAGES.nikkahEntrance}
                  alt={
                    language === 'ur'
                      ? 'آر ایس ایونٹس کی نفیس پھولوں اور پردوں والی سجاوٹ کا انداز'
                      : 'Nikkah and celebration entrance floral arch styling reference by RS Events'
                  }
                  fallbackTitle="RS Events Styling"
                  className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>

              {/* Subtle decorative corner botanical line art SVG */}
              <svg
                viewBox="0 0 80 80"
                fill="none"
                aria-hidden="true"
                className="hidden sm:block absolute -bottom-7 -right-7 w-20 h-20 text-[#B8963E] pointer-events-none"
              >
                <path
                  d="M74 6C74 43.5554 43.5554 74 6 74"
                  stroke="currentColor"
                  strokeWidth="0.9"
                />
                <path
                  d="M54 32C48 44 38 52 26 56"
                  stroke="currentColor"
                  strokeWidth="0.8"
                  strokeDasharray="3 3"
                />
                <circle cx="74" cy="6" r="2.5" stroke="currentColor" strokeWidth="1" />
                <circle cx="6" cy="74" r="2.5" stroke="currentColor" strokeWidth="1" />
              </svg>
            </div>
          </motion.div>

          {/* Editorial Storytelling Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <p
              className={`text-[#B8963E] mb-4 ${
                isRTL ? 'font-urdu text-sm' : 'text-xs uppercase tracking-[0.24em] font-medium'
              }`}
            >
              {t.about.kicker}
            </p>

            <h2
              className={`text-[#0A0A0A] mb-7 ${
                isRTL
                  ? 'font-urdu text-3xl sm:text-4xl leading-[1.8]'
                  : 'font-display text-4xl sm:text-5xl lg:text-[3.35rem] leading-[1.1] font-normal'
              }`}
            >
              {t.about.heading}
            </h2>

            <div className="space-y-4 text-[#6B6B6B] mb-9">
              <p className={isRTL ? 'font-urdu text-base leading-loose' : 'text-[15.5px] leading-relaxed'}>
                {t.about.p1}
              </p>
              <p className={isRTL ? 'font-urdu text-base leading-loose' : 'text-[15.5px] leading-relaxed'}>
                {t.about.p2}
              </p>
              <p className={isRTL ? 'font-urdu text-base leading-loose' : 'text-[15.5px] leading-relaxed'}>
                {t.about.p3}
              </p>
            </div>

            {/* Editorial Pillars separated by hairline dividers */}
            <div className="border-t border-[#E5E2DA] divide-y divide-[#E5E2DA] mb-9">
              {t.about.pillars.map((pillar, index) => (
                <div key={index} className="py-4 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-5">
                  <span
                    className={`text-[#0A0A0A] shrink-0 sm:w-48 ${
                      isRTL ? 'font-urdu text-base font-semibold' : 'font-editorial text-base font-medium'
                    }`}
                  >
                    {pillar.title}
                  </span>
                  <span
                    className={`text-[#6B6B6B] ${
                      isRTL ? 'font-urdu text-sm leading-loose' : 'text-sm leading-relaxed'
                    }`}
                  >
                    {pillar.detail}
                  </span>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={onPlanClick}
              className={`px-7 py-3.5 bg-[#0A0A0A] text-[#FAF8F3] hover:bg-[#B8963E] hover:text-[#0A0A0A] transition-colors duration-200 cursor-pointer whitespace-nowrap focus-ring-gold ${
                isRTL ? 'font-urdu text-base py-2' : 'text-xs uppercase tracking-[0.18em] font-medium'
              }`}
            >
              {t.about.cta}
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
