import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowDown } from 'lucide-react';
import { IMAGES } from '../config/BusinessConfig';
import { useLanguage } from '../context/LanguageContext';

interface HeroSectionProps {
  onExplore: () => void;
  onRequestQuote: () => void;
}

const HERO_SLIDES = [
  {
    src: IMAGES.weddingStage,
    altEn: 'Luxury Pakistani wedding stage decoration with ivory floral arches and crystal chandeliers',
    altUr: 'شادی کے اسٹیج کی سفید پھولوں اور فانوس والی شاہانہ سجاوٹ',
  },
  {
    src: IMAGES.mehndiStage,
    altEn: 'Elegant Pakistani Mehndi stage decoration with jasmine garlands and warm brass lanterns',
    altUr: 'مہندی کے اسٹیج پر موتیا کی لڑیوں اور پیتل کے فانوس کی سجاوٹ',
  },
  {
    src: IMAGES.floralReception,
    altEn: 'Sophisticated floral reception table decoration with white orchids and gold candelabras',
    altUr: 'استقبالیہ میزوں پر سفید آرکڈ اور سنہری شمع دانوں کی سجاوٹ',
  },
];

const BOKEH_PARTICLES = [
  { left: '12%', top: '24%', size: 6, delay: 0, duration: 7 },
  { left: '28%', top: '68%', size: 4, delay: 1.4, duration: 8.5 },
  { left: '54%', top: '18%', size: 5, delay: 0.8, duration: 6.5 },
  { left: '72%', top: '58%', size: 7, delay: 2.1, duration: 9 },
  { left: '86%', top: '30%', size: 4, delay: 1.1, duration: 7.5 },
  { left: '40%', top: '82%', size: 5, delay: 2.6, duration: 8 },
];

export const HeroSection: React.FC<HeroSectionProps> = ({ onExplore, onRequestQuote }) => {
  const { t, language, isRTL } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const checkViewport = () => setIsDesktop(window.innerWidth >= 1024);
    checkViewport();
    window.addEventListener('resize', checkViewport);
    return () => window.removeEventListener('resize', checkViewport);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const interval = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6200);
    return () => window.clearInterval(interval);
  }, [prefersReducedMotion]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const parallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    isDesktop && !prefersReducedMotion ? ['0%', '14%'] : ['0%', '0%']
  );

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[92vh] lg:min-h-[96vh] w-full overflow-hidden bg-[#0A0A0A] flex items-center pt-20 pb-16"
    >
      {/* Crossfading background photography with gentle desktop parallax */}
      <motion.div
        style={{ y: parallaxY }}
        className="absolute inset-0 w-full h-[112%] -top-[6%] pointer-events-none"
      >
        <AnimatePresence mode="sync">
          <motion.img
            key={HERO_SLIDES[activeSlide].src}
            src={HERO_SLIDES[activeSlide].src}
            alt={language === 'ur' ? HERO_SLIDES[activeSlide].altUr : HERO_SLIDES[activeSlide].altEn}
            referrerPolicy="no-referrer"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.2 : 1.6, ease: 'easeInOut' }}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        </AnimatePresence>

        {/* Measured dark editorial scrim for guaranteed WCAG AA contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/88 via-[#0A0A0A]/58 to-[#0A0A0A]/50"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-radial from-[#B8963E]/12 via-transparent to-transparent opacity-80"
        />
      </motion.div>

      {/* Subtle gold ambient particles & soft bokeh on desktop */}
      {isDesktop && !prefersReducedMotion && (
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-1/4 right-1/5 w-72 h-72 rounded-full bg-[#D4B45C]/10 blur-3xl" />
          <div className="absolute bottom-1/4 left-1/6 w-64 h-64 rounded-full bg-[#B8963E]/10 blur-3xl" />
          {BOKEH_PARTICLES.map((p, idx) => (
            <motion.span
              key={idx}
              style={{
                left: p.left,
                top: p.top,
                width: p.size,
                height: p.size,
              }}
              animate={{
                y: [0, -18, 0],
                opacity: [0.15, 0.5, 0.15],
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute rounded-full bg-[#D4B45C]/60 blur-[1px]"
            />
          ))}
        </div>
      )}

      {/* Hero Editorial Content */}
      <div className="relative z-10 w-full max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16">
        <div className="max-w-3xl">
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className={`text-[#D4B45C] mb-5 ${
              isRTL
                ? 'font-urdu text-sm sm:text-base'
                : 'text-[11px] sm:text-xs uppercase tracking-[0.26em] font-medium'
            }`}
          >
            {t.hero.eyebrow}
          </motion.p>

          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1 }}
            className={`text-[#FAF8F3] font-normal tracking-tight mb-6 ${
              isRTL
                ? 'font-urdu text-4xl sm:text-5xl lg:text-6xl leading-[1.7]'
                : 'font-display text-[clamp(2.5rem,5.2vw,4.5rem)] leading-[1.06]'
            }`}
          >
            <span>{t.hero.headlinePrefix} </span>
            <span className={`${isRTL ? '' : 'italic'} text-[#D4B45C]`}>
              {t.hero.headlineHighlight}
            </span>
          </motion.h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2 }}
            className={`text-[#FAF8F3]/88 max-w-2xl mb-6 ${
              isRTL ? 'font-urdu text-base sm:text-lg leading-loose' : 'text-base sm:text-lg leading-relaxed font-light'
            }`}
          >
            {t.hero.supportingText}
          </motion.p>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.28 }}
            lang="ur"
            dir="rtl"
            className="font-urdu text-xl sm:text-2xl text-[#D4B45C] mb-10 text-right w-fit"
          >
            {t.hero.urduAccent}
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.35 }}
            className="flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={onExplore}
              className={`px-7 py-3.5 bg-[#B8963E] text-[#0A0A0A] hover:bg-[#D4B45C] transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-ring-gold ${
                isRTL ? 'font-urdu text-base py-2' : 'text-xs uppercase tracking-[0.18em] font-medium'
              }`}
            >
              {t.hero.exploreBtn}
            </button>

            <button
              type="button"
              onClick={onRequestQuote}
              className={`px-7 py-3.5 bg-transparent text-[#FAF8F3] border border-[#FAF8F3]/45 hover:border-[#D4B45C] hover:text-[#D4B45C] transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-ring-gold ${
                isRTL ? 'font-urdu text-base py-2' : 'text-xs uppercase tracking-[0.18em] font-medium'
              }`}
            >
              {t.hero.quoteBtn}
            </button>
          </motion.div>
        </div>
      </div>

      {/* Subtle slide indicators + Scroll indicator */}
      <div className="absolute bottom-6 inset-x-0 z-10 max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between">
        <div className="flex items-center gap-2.5" role="tablist" aria-label="Hero showcase slides">
          {HERO_SLIDES.map((_, index) => (
            <button
              key={index}
              type="button"
              role="tab"
              aria-selected={activeSlide === index}
              aria-label={`View slide ${index + 1}`}
              onClick={() => setActiveSlide(index)}
              className={`h-[2px] transition-all duration-300 cursor-pointer ${
                activeSlide === index ? 'w-10 bg-[#D4B45C]' : 'w-5 bg-[#FAF8F3]/35 hover:bg-[#FAF8F3]/70'
              }`}
            />
          ))}
        </div>

        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            document.querySelector('#about')?.scrollIntoView({
              behavior: prefersReducedMotion ? 'auto' : 'smooth',
            });
          }}
          className="hidden sm:inline-flex items-center gap-2.5 text-[#FAF8F3]/75 hover:text-[#D4B45C] transition-colors text-[11px] uppercase tracking-[0.2em] focus-ring-gold"
        >
          <span className={isRTL ? 'font-urdu text-xs normal-case tracking-normal' : ''}>
            {t.hero.scrollLabel}
          </span>
          <ArrowDown className="w-3.5 h-3.5" />
        </a>
      </div>
    </section>
  );
};
