import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { businessConfig } from '../config/BusinessConfig';
import { useLanguage } from '../context/LanguageContext';

export const Testimonials: React.FC = () => {
  const { t, language, isRTL } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const items = businessConfig.testimonials;

  // Strictly hidden until genuine testimonials are provided by the owner
  if (!businessConfig.testimonialsConfirmed || items.length === 0) {
    return null;
  }

  const current = items[activeIndex] ?? items[0];

  return (
    <section
      id="testimonials"
      className="w-full bg-[#FAF8F3] py-20 sm:py-28 border-b border-[#E5E2DA]"
    >
      <div className="max-w-[960px] mx-auto px-5 sm:px-8 lg:px-12 text-center">
        <p
          className={`text-[#B8963E] mb-3 ${
            isRTL ? 'font-urdu text-sm' : 'text-xs uppercase tracking-[0.24em] font-medium'
          }`}
        >
          {t.testimonials.kicker}
        </p>
        <h2
          className={`text-[#0A0A0A] mb-12 ${
            isRTL
              ? 'font-urdu text-3xl sm:text-4xl leading-[1.8]'
              : 'font-display text-4xl sm:text-5xl leading-[1.1] font-normal'
          }`}
        >
          {t.testimonials.heading}
        </h2>

        <div className="bg-white border border-[#E5E2DA] p-8 sm:p-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              {current.rating > 0 && (
                <div className="flex items-center justify-center gap-1 mb-5" aria-label={`Rated ${current.rating} out of 5`}>
                  {Array.from({ length: Math.min(5, current.rating) }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#B8963E] text-[#B8963E]" />
                  ))}
                </div>
              )}

              <blockquote
                className={`text-[#0A0A0A] mb-7 ${
                  isRTL
                    ? 'font-urdu text-xl leading-[2.1]'
                    : 'font-editorial italic text-xl sm:text-2xl leading-relaxed'
                }`}
              >
                &ldquo;{current.review[language]}&rdquo;
              </blockquote>

              <div className="text-sm text-[#6B6B6B]">
                <span className="font-medium text-[#0A0A0A]">{current.customerName}</span>
                <span className="mx-2 text-[#B8963E]" aria-hidden="true">
                  ·
                </span>
                <span>{current.eventType[language]}</span>
              </div>
            </motion.div>
          </AnimatePresence>

          {items.length > 1 && (
            <div className="mt-8 pt-6 border-t border-[#E5E2DA] flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) => (prev - 1 + items.length) % items.length)
                }
                aria-label="Previous testimonial"
                className="w-10 h-10 border border-[#E5E2DA] flex items-center justify-center hover:border-[#B8963E] transition-colors cursor-pointer"
              >
                <ChevronLeft className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
              </button>
              <span className="text-xs font-mono tabular-nums text-[#6B6B6B]">
                {activeIndex + 1} / {items.length}
              </span>
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => (prev + 1) % items.length)}
                aria-label="Next testimonial"
                className="w-10 h-10 border border-[#E5E2DA] flex items-center justify-center hover:border-[#B8963E] transition-colors cursor-pointer"
              >
                <ChevronRight className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
