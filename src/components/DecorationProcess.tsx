import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { CheckCircle2, Flower2, MessageSquareText, Palette } from 'lucide-react';
import { businessConfig } from '../config/BusinessConfig';
import { useLanguage } from '../context/LanguageContext';

const STEP_ICONS = [MessageSquareText, Palette, CheckCircle2, Flower2];

export const DecorationProcess: React.FC = () => {
  const { t, isRTL } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  if (!businessConfig.processConfirmed) {
    return null;
  }

  return (
    <section
      id="process"
      className="w-full bg-[#0A0A0A] text-[#FAF8F3] py-20 sm:py-28 lg:py-32 border-b border-[#FAF8F3]/10"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p
            className={`text-[#D4B45C] mb-3 ${
              isRTL ? 'font-urdu text-sm' : 'text-xs uppercase tracking-[0.24em] font-medium'
            }`}
          >
            {t.process.kicker}
          </p>
          <h2
            className={`text-[#FAF8F3] mb-4 ${
              isRTL
                ? 'font-urdu text-3xl sm:text-4xl leading-[1.8]'
                : 'font-display text-4xl sm:text-5xl leading-[1.1] font-normal'
            }`}
          >
            {t.process.heading}
          </h2>
          <p
            className={`text-[#FAF8F3]/75 ${
              isRTL ? 'font-urdu text-base leading-loose' : 'text-base leading-relaxed'
            }`}
          >
            {t.process.subtitle}
          </p>
        </div>

        <div className="relative">
          {/* Delicate connecting gold line on desktop */}
          <motion.div
            aria-hidden="true"
            initial={prefersReducedMotion ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            style={{ originX: isRTL ? 1 : 0 }}
            className="hidden lg:block absolute top-10 left-[10%] right-[10%] h-[1px] bg-gradient-to-r from-[#B8963E]/25 via-[#D4B45C] to-[#B8963E]/25"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 relative z-10">
            {t.process.steps.map((step, index) => {
              const Icon = STEP_ICONS[index % STEP_ICONS.length];
              return (
                <motion.div
                  key={step.number}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex flex-col items-center text-center px-3"
                >
                  <div className="w-20 h-20 rounded-full bg-[#0A0A0A] border border-[#D4B45C]/65 flex flex-col items-center justify-center mb-6 shadow-md">
                    <Icon className="w-5 h-5 text-[#D4B45C] stroke-[1.5] mb-1" />
                    <span className="text-[11px] font-mono tabular-nums tracking-[0.18em] text-[#FAF8F3]/80">
                      {step.number}
                    </span>
                  </div>

                  <h3
                    className={`text-[#FAF8F3] mb-3 ${
                      isRTL
                        ? 'font-urdu text-xl leading-[1.8]'
                        : 'font-editorial text-xl font-normal'
                    }`}
                  >
                    {step.title}
                  </h3>

                  <p
                    className={`text-[#FAF8F3]/72 max-w-xs ${
                      isRTL ? 'font-urdu text-sm leading-loose' : 'text-sm leading-relaxed'
                    }`}
                  >
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
