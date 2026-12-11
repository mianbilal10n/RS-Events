import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { PortfolioItem, businessConfig } from '../config/BusinessConfig';
import { useLanguage } from '../context/LanguageContext';
import { ResilientImage } from './ResilientImage';

interface PortfolioGalleryProps {
  onRequestCategoryQuote: (category: string) => void;
}

export const PortfolioGallery: React.FC<PortfolioGalleryProps> = ({
  onRequestCategoryQuote,
}) => {
  const { t, language, isRTL } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const horizontalTrackRef = useRef<HTMLDivElement>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return businessConfig.portfolio;
    return businessConfig.portfolio.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const currentLightboxItem: PortfolioItem | null =
    lightboxIndex !== null && filteredItems[lightboxIndex]
      ? filteredItems[lightboxIndex]
      : null;

  useEffect(() => {
    if (lightboxIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const getCategoryLabel = (key: string) =>
    t.portfolio.categories.find((c) => c.key === key)?.label ?? key;

  const scrollHorizontalTrack = (direction: 'prev' | 'next') => {
    const el = horizontalTrackRef.current;
    if (!el) return;
    const offset = direction === 'next' ? 460 : -460;
    el.scrollBy({
      left: isRTL ? -offset : offset,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <section
      id="portfolio"
      className="w-full bg-[#FAF8F3] py-20 sm:py-28 lg:py-32 border-b border-[#E5E2DA]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header & Category Filters */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p
              className={`text-[#B8963E] mb-3 ${
                isRTL ? 'font-urdu text-sm' : 'text-xs uppercase tracking-[0.24em] font-medium'
              }`}
            >
              {t.portfolio.kicker}
            </p>
            <h2
              className={`text-[#0A0A0A] mb-4 ${
                isRTL
                  ? 'font-urdu text-3xl sm:text-4xl leading-[1.8]'
                  : 'font-display text-4xl sm:text-5xl leading-[1.1] font-normal'
              }`}
            >
              {t.portfolio.heading}
            </h2>
            <p
              className={`text-[#6B6B6B] mb-3 ${
                isRTL ? 'font-urdu text-base leading-loose' : 'text-base leading-relaxed'
              }`}
            >
              {t.portfolio.subtitle}
            </p>
            <p
              className={`text-xs text-[#6B6B6B] italic ${
                isRTL ? 'font-urdu text-sm not-italic leading-loose' : ''
              }`}
            >
              {t.portfolio.referenceNotice}
            </p>
          </div>

          {/* Desktop horizontal scroll controls */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => scrollHorizontalTrack('prev')}
              aria-label={t.portfolio.lightboxPrev}
              className="w-11 h-11 border border-[#E5E2DA] bg-white flex items-center justify-center text-[#0A0A0A] hover:border-[#B8963E] hover:text-[#B8963E] transition-colors cursor-pointer focus-ring-gold"
            >
              <ChevronLeft className={`w-5 h-5 ${isRTL ? 'rotate-180' : ''}`} />
            </button>
            <button
              type="button"
              onClick={() => scrollHorizontalTrack('next')}
              aria-label={t.portfolio.lightboxNext}
              className="w-11 h-11 border border-[#E5E2DA] bg-white flex items-center justify-center text-[#0A0A0A] hover:border-[#B8963E] hover:text-[#B8963E] transition-colors cursor-pointer focus-ring-gold"
            >
              <ChevronRight className={`w-5 h-5 ${isRTL ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </div>

        {/* Category Filter Buttons */}
        <div
          role="tablist"
          aria-label="Decoration portfolio categories"
          className="flex flex-wrap items-center gap-2 mb-10 border-b border-[#E5E2DA] pb-5"
        >
          {t.portfolio.categories.map((cat) => {
            const active = activeCategory === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveCategory(cat.key);
                  setLightboxIndex(null);
                }}
                className={`px-4 py-2 border transition-colors cursor-pointer whitespace-nowrap focus-ring-gold ${
                  isRTL ? 'font-urdu text-sm py-1.5' : 'text-xs uppercase tracking-[0.14em]'
                } ${
                  active
                    ? 'bg-[#0A0A0A] text-[#FAF8F3] border-[#0A0A0A]'
                    : 'bg-white text-[#6B6B6B] border-[#E5E2DA] hover:border-[#B8963E] hover:text-[#0A0A0A]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Desktop Horizontal Editorial Portfolio Experience */}
        <div
          ref={horizontalTrackRef}
          className="hidden lg:flex items-stretch gap-7 overflow-x-auto pb-6 snap-x snap-mandatory"
          style={{ scrollbarWidth: 'thin' }}
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.article
                key={item.id}
                layout
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
                className={`shrink-0 snap-start bg-white border border-[#E5E2DA] flex flex-col justify-between group ${
                  item.aspect === 'portrait'
                    ? 'w-[340px]'
                    : item.aspect === 'square'
                    ? 'w-[400px]'
                    : 'w-[480px]'
                }`}
              >
                <div className="relative h-[340px] overflow-hidden bg-[#F6F4EF]">
                  <ResilientImage
                    src={item.image}
                    alt={item.imageAlt[language]}
                    fallbackTitle={item.title[language]}
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`View ${item.title[language]} fullscreen`}
                    className="absolute top-3.5 right-3.5 w-10 h-10 bg-[#0A0A0A]/75 text-[#FAF8F3] flex items-center justify-center opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity cursor-pointer"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="p-6 flex flex-col justify-between flex-1 gap-4">
                  <div>
                    <p
                      className={`text-[#B8963E] mb-1.5 ${
                        isRTL ? 'font-urdu text-xs' : 'text-[11px] uppercase tracking-[0.2em]'
                      }`}
                    >
                      {getCategoryLabel(item.category)}
                    </p>
                    <h3
                      className={`text-[#0A0A0A] mb-2 ${
                        isRTL ? 'font-urdu text-xl' : 'font-editorial text-xl font-medium'
                      }`}
                    >
                      {item.title[language]}
                    </h3>
                    <p
                      className={`text-[#6B6B6B] ${
                        isRTL ? 'font-urdu text-sm leading-loose' : 'text-sm leading-relaxed'
                      }`}
                    >
                      {item.caption[language]}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#E5E2DA] flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      className="text-xs uppercase tracking-[0.15em] text-[#0A0A0A] hover:text-[#B8963E] transition-colors cursor-pointer"
                    >
                      {language === 'ur' ? 'تصویر بڑی دیکھیں' : 'Inspect View'}
                    </button>
                    <button
                      type="button"
                      onClick={() => onRequestCategoryQuote(item.category)}
                      className={`text-xs text-[#B8963E] hover:text-[#0A0A0A] transition-colors cursor-pointer font-medium ${
                        isRTL ? 'font-urdu text-sm' : 'uppercase tracking-[0.14em]'
                      }`}
                    >
                      {t.services.quoteBtn}
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        {/* Mobile & Tablet Vertical Masonry Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:hidden">
          {filteredItems.map((item, idx) => (
            <article
              key={item.id}
              className="bg-white border border-[#E5E2DA] flex flex-col"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className={`relative w-full overflow-hidden bg-[#F6F4EF] cursor-pointer text-start ${
                  item.aspect === 'portrait' ? 'aspect-[3/4]' : 'aspect-[4/3]'
                }`}
                aria-label={`Open ${item.title[language]}`}
              >
                <ResilientImage
                  src={item.image}
                  alt={item.imageAlt[language]}
                  fallbackTitle={item.title[language]}
                  className="w-full h-full object-cover"
                />
              </button>

              <div className="p-5 flex flex-col gap-3">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#B8963E]">
                  {item.category}
                </p>
                <h3
                  className={`text-[#0A0A0A] ${
                    isRTL ? 'font-urdu text-xl' : 'font-editorial text-xl font-medium'
                  }`}
                >
                  {item.title[language]}
                </h3>
                <p
                  className={`text-[#6B6B6B] ${
                    isRTL ? 'font-urdu text-sm leading-loose' : 'text-sm leading-relaxed'
                  }`}
                >
                  {item.caption[language]}
                </p>
                <div className="pt-3 border-t border-[#E5E2DA] flex justify-between items-center">
                  <button
                    type="button"
                    onClick={() => onRequestCategoryQuote(item.category)}
                    className={`text-[#B8963E] hover:text-[#0A0A0A] transition-colors cursor-pointer font-medium ${
                      isRTL ? 'font-urdu text-sm' : 'text-xs uppercase tracking-[0.14em]'
                    }`}
                  >
                    {t.services.quoteBtn}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Category Quote CTA */}
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() =>
              onRequestCategoryQuote(
                activeCategory === 'All' ? 'Wedding' : activeCategory
              )
            }
            className={`px-7 py-3.5 bg-[#0A0A0A] text-[#FAF8F3] hover:bg-[#B8963E] hover:text-[#0A0A0A] transition-colors cursor-pointer focus-ring-gold ${
              isRTL ? 'font-urdu text-base py-2' : 'text-xs uppercase tracking-[0.18em] font-medium'
            }`}
          >
            {t.portfolio.requestCategoryQuote}
          </button>
        </div>
      </div>

      {/* Accessible Fullscreen Lightbox */}
      <AnimatePresence>
        {currentLightboxItem && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={currentLightboxItem.title[language]}
            className="fixed inset-0 z-50 bg-[#0A0A0A]/94 flex flex-col justify-between p-4 sm:p-8"
            onClick={() => setLightboxIndex(null)}
          >
            <div className="flex items-center justify-between text-[#FAF8F3]">
              <span className="text-xs font-mono tabular-nums tracking-[0.2em] text-[#D4B45C]">
                {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                {String(filteredItems.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label={t.portfolio.lightboxClose}
                className="w-11 h-11 border border-[#FAF8F3]/25 flex items-center justify-center text-[#FAF8F3] hover:border-[#D4B45C] hover:text-[#D4B45C] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div
              className="relative flex-1 flex items-center justify-center my-4 min-h-0"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
                  )
                }
                aria-label={t.portfolio.lightboxPrev}
                className="hidden sm:flex absolute left-2 lg:left-6 w-12 h-12 bg-[#0A0A0A]/75 border border-[#FAF8F3]/25 items-center justify-center text-[#FAF8F3] hover:border-[#D4B45C] hover:text-[#D4B45C] transition-colors cursor-pointer z-10"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <motion.div
                key={currentLightboxItem.id}
                initial={prefersReducedMotion ? false : { opacity: 0.4, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
                className="max-w-5xl max-h-[72vh] w-full flex items-center justify-center"
              >
                <img
                  src={currentLightboxItem.image}
                  alt={currentLightboxItem.imageAlt[language]}
                  referrerPolicy="no-referrer"
                  className="max-h-[72vh] w-auto object-contain border border-[#FAF8F3]/15"
                />
              </motion.div>

              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                }
                aria-label={t.portfolio.lightboxNext}
                className="hidden sm:flex absolute right-2 lg:right-6 w-12 h-12 bg-[#0A0A0A]/75 border border-[#FAF8F3]/25 items-center justify-center text-[#FAF8F3] hover:border-[#D4B45C] hover:text-[#D4B45C] transition-colors cursor-pointer z-10"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            <div
              className="max-w-3xl mx-auto text-center text-[#FAF8F3] space-y-2"
              onClick={(e) => e.stopPropagation()}
            >
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#D4B45C]">
                {currentLightboxItem.category}
              </p>
              <h3
                className={
                  isRTL ? 'font-urdu text-2xl' : 'font-display text-2xl sm:text-3xl'
                }
              >
                {currentLightboxItem.title[language]}
              </h3>
              <p
                className={`text-sm text-[#FAF8F3]/75 ${
                  isRTL ? 'font-urdu text-sm leading-loose' : ''
                }`}
              >
                {currentLightboxItem.caption[language]}
              </p>
              <div className="flex sm:hidden items-center justify-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
                    )
                  }
                  aria-label={t.portfolio.lightboxPrev}
                  className="px-4 py-2 border border-[#FAF8F3]/30 text-xs uppercase tracking-wider"
                >
                  {t.planner.previous}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                  }
                  aria-label={t.portfolio.lightboxNext}
                  className="px-4 py-2 border border-[#FAF8F3]/30 text-xs uppercase tracking-wider"
                >
                  {t.planner.next}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
