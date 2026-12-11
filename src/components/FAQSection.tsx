import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Minus, Plus } from 'lucide-react';
import { businessConfig } from '../config/BusinessConfig';
import { useLanguage } from '../context/LanguageContext';

export const FAQSection: React.FC = () => {
  const { t, language, isRTL } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [openId, setOpenId] = useState<string | null>(businessConfig.faqs[0]?.id ?? null);

  return (
    <section
      id="faq"
      className="w-full bg-[#FAF8F3] py-20 sm:py-28 lg:py-32 border-b border-[#E5E2DA]"
    >
      <div className="max-w-[960px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p
            className={`text-[#B8963E] mb-3 ${
              isRTL ? 'font-urdu text-sm' : 'text-xs uppercase tracking-[0.24em] font-medium'
            }`}
          >
            {t.faq.kicker}
          </p>
          <h2
            className={`text-[#0A0A0A] mb-4 ${
              isRTL
                ? 'font-urdu text-3xl sm:text-4xl leading-[1.8]'
                : 'font-display text-4xl sm:text-5xl leading-[1.1] font-normal'
            }`}
          >
            {t.faq.heading}
          </h2>
          <p
            className={`text-[#6B6B6B] ${
              isRTL ? 'font-urdu text-base leading-loose' : 'text-base leading-relaxed'
            }`}
          >
            {t.faq.subtitle}
          </p>
        </div>

        <div className="bg-white border border-[#E5E2DA] divide-y divide-[#E5E2DA]">
          {businessConfig.faqs.map((item, idx) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <div key={item.id}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="w-full px-6 sm:px-8 py-5 sm:py-6 flex items-center justify-between gap-4 text-start hover:bg-[#FAF8F3]/60 transition-colors cursor-pointer focus-ring-gold"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="text-xs font-mono tabular-nums text-[#B8963E] shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span
                        className={`text-[#0A0A0A] ${
                          isRTL
                            ? 'font-urdu text-lg leading-[1.9]'
                            : 'font-editorial text-lg sm:text-xl font-normal'
                        }`}
                      >
                        {item.question[language]}
                      </span>
                    </div>

                    <span className="w-8 h-8 border border-[#E5E2DA] flex items-center justify-center text-[#B8963E] shrink-0">
                      {isOpen ? (
                        <Minus className="w-4 h-4" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { opacity: 0, height: 0 }
                      }
                      animate={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { opacity: 1, height: 'auto' }
                      }
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, height: 0 }
                      }
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden"
                    >
                      <div
                        className={`px-6 sm:px-8 pb-6 pt-1 text-[#6B6B6B] ${
                          isRTL
                            ? 'font-urdu text-base leading-loose pr-14'
                            : 'text-[15px] leading-relaxed pl-14'
                        }`}
                      >
                        {item.answer[language]}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
