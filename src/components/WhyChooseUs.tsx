import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  CalendarCheck2,
  Compass,
  Eye,
  Flower2,
  Layers,
  Palette,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const POINT_ICONS = [Compass, Palette, Eye, Flower2, Layers, CalendarCheck2];

export const WhyChooseUs: React.FC = () => {
  const { t, isRTL } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="why-us"
      className="w-full bg-[#FAF8F3] py-20 sm:py-28 lg:py-32 border-b border-[#E5E2DA]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl mb-14">
          <p
            className={`text-[#B8963E] mb-3 ${
              isRTL ? 'font-urdu text-sm' : 'text-xs uppercase tracking-[0.24em] font-medium'
            }`}
          >
            {t.whyUs.kicker}
          </p>
          <h2
            className={`text-[#0A0A0A] mb-4 ${
              isRTL
                ? 'font-urdu text-3xl sm:text-4xl leading-[1.8]'
                : 'font-display text-4xl sm:text-5xl leading-[1.1] font-normal'
            }`}
          >
            {t.whyUs.heading}
          </h2>
          <p
            className={`text-[#6B6B6B] ${
              isRTL ? 'font-urdu text-base leading-loose' : 'text-base leading-relaxed'
            }`}
          >
            {t.whyUs.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {t.whyUs.points.map((point, index) => {
            const Icon = POINT_ICONS[index % POINT_ICONS.length];
            return (
              <motion.article
                key={index}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className="bg-white border border-[#E5E2DA] p-7 sm:p-8 hover:border-[#B8963E]/60 transition-colors duration-200"
              >
                <div className="w-11 h-11 border border-[#B8963E]/40 flex items-center justify-center text-[#B8963E] mb-6">
                  <Icon className="w-5 h-5 stroke-[1.5]" />
                </div>

                <h3
                  className={`text-[#0A0A0A] mb-3 ${
                    isRTL
                      ? 'font-urdu text-xl leading-[1.8]'
                      : 'font-editorial text-xl font-medium'
                  }`}
                >
                  {point.title}
                </h3>

                <p
                  className={`text-[#6B6B6B] ${
                    isRTL ? 'font-urdu text-sm leading-loose' : 'text-sm leading-relaxed'
                  }`}
                >
                  {point.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
