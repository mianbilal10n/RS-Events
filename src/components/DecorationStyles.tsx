import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import { DecorationStyleItem, businessConfig } from '../config/BusinessConfig';
import { useLanguage } from '../context/LanguageContext';
import { ResilientImage } from './ResilientImage';

interface DecorationStylesProps {
  onSelectStyleForQuote: (style: DecorationStyleItem) => void;
}

export const DecorationStyles: React.FC<DecorationStylesProps> = ({
  onSelectStyleForQuote,
}) => {
  const { t, language, isRTL } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const stylesList = businessConfig.styles.filter((s) => s.enabled);
  const [activeId, setActiveId] = useState<string>(stylesList[0]?.id ?? '');
  const [expandedDetailId, setExpandedDetailId] = useState<string | null>(null);

  const activeStyle = stylesList.find((s) => s.id === activeId) ?? stylesList[0];

  if (!activeStyle) return null;

  return (
    <section
      id="styles"
      className="w-full bg-[#FAF8F3] py-20 sm:py-28 lg:py-32 border-b border-[#E5E2DA]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p
              className={`text-[#B8963E] mb-3 ${
                isRTL ? 'font-urdu text-sm' : 'text-xs uppercase tracking-[0.24em] font-medium'
              }`}
            >
              {t.styles.kicker}
            </p>
            <h2
              className={`text-[#0A0A0A] mb-4 ${
                isRTL
                  ? 'font-urdu text-3xl sm:text-4xl leading-[1.8]'
                  : 'font-display text-4xl sm:text-5xl leading-[1.1] font-normal'
              }`}
            >
              {t.styles.heading}
            </h2>
            <p
              className={`text-[#6B6B6B] ${
                isRTL ? 'font-urdu text-base leading-loose' : 'text-base leading-relaxed'
              }`}
            >
              {t.styles.subtitle}
            </p>
          </div>

          {/* Desktop Interactive Style Tabs */}
          <div
            role="tablist"
            aria-label={t.styles.heading}
            className="hidden lg:flex items-center border-b border-[#E5E2DA] gap-6"
          >
            {stylesList.map((style) => {
              const isActive = style.id === activeStyle.id;
              return (
                <button
                  key={style.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveId(style.id);
                    setExpandedDetailId(null);
                  }}
                  className={`pb-3.5 text-sm transition-colors cursor-pointer whitespace-nowrap relative focus-ring-gold ${
                    isRTL ? 'font-urdu text-base' : 'tracking-[0.06em]'
                  } ${
                    isActive
                      ? 'text-[#0A0A0A] font-medium'
                      : 'text-[#6B6B6B] hover:text-[#0A0A0A]'
                  }`}
                >
                  {style.name[language]}
                  {isActive && (
                    <motion.span
                      layoutId="activeStyleUnderline"
                      className="absolute bottom-0 inset-x-0 h-[2px] bg-[#B8963E]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Desktop Interactive Showcase */}
        <div className="hidden lg:block">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStyle.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-12 bg-white border border-[#E5E2DA] items-stretch"
            >
              <div className="col-span-7 relative min-h-[460px] overflow-hidden bg-[#F6F4EF]">
                <ResilientImage
                  src={activeStyle.image}
                  alt={activeStyle.imageAlt[language]}
                  fallbackTitle={activeStyle.name[language]}
                  className="w-full h-full object-cover object-center"
                />
              </div>

              <div className="col-span-5 p-10 xl:p-12 flex flex-col justify-between">
                <div>
                  <p
                    className={`text-[#B8963E] mb-3 ${
                      isRTL ? 'font-urdu text-sm' : 'text-xs uppercase tracking-[0.2em] font-medium'
                    }`}
                  >
                    {activeStyle.subtitle[language]}
                  </p>

                  <h3
                    className={`text-[#0A0A0A] mb-4 ${
                      isRTL
                        ? 'font-urdu text-3xl leading-[1.8]'
                        : 'font-display text-4xl font-normal'
                    }`}
                  >
                    {activeStyle.name[language]}
                  </h3>

                  <p
                    className={`text-[#6B6B6B] mb-7 ${
                      isRTL ? 'font-urdu text-base leading-loose' : 'text-[15px] leading-relaxed'
                    }`}
                  >
                    {activeStyle.description[language]}
                  </p>

                  {/* Palette Note & Defining Elements */}
                  <div className="border-t border-[#E5E2DA] pt-5 mb-6">
                    <p
                      className={`text-[#6B6B6B] mb-1.5 ${
                        isRTL ? 'font-urdu text-xs' : 'text-[11px] uppercase tracking-[0.18em]'
                      }`}
                    >
                      {t.styles.paletteLabel}
                    </p>
                    <p
                      className={`text-[#0A0A0A] font-medium ${
                        isRTL ? 'font-urdu text-sm' : 'text-sm'
                      }`}
                    >
                      {activeStyle.paletteNote[language]}
                    </p>
                  </div>

                  {expandedDetailId === activeStyle.id && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="border-t border-[#E5E2DA] pt-5 mb-6"
                    >
                      <p
                        className={`text-[#B8963E] mb-3 ${
                          isRTL ? 'font-urdu text-xs' : 'text-[11px] uppercase tracking-[0.18em] font-medium'
                        }`}
                      >
                        {t.styles.signatureElements}
                      </p>
                      <ul className="space-y-2">
                        {activeStyle.elements.map((el, i) => (
                          <li
                            key={i}
                            className={`flex items-center gap-2 text-[#0A0A0A] ${
                              isRTL ? 'font-urdu text-sm' : 'text-sm'
                            }`}
                          >
                            <Check className="w-3.5 h-3.5 text-[#B8963E] shrink-0" />
                            <span>{el[language]}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#E5E2DA]">
                  <button
                    type="button"
                    onClick={() => onSelectStyleForQuote(activeStyle)}
                    className={`px-6 py-3 bg-[#0A0A0A] text-[#FAF8F3] hover:bg-[#B8963E] hover:text-[#0A0A0A] transition-colors cursor-pointer whitespace-nowrap focus-ring-gold ${
                      isRTL ? 'font-urdu text-sm py-2' : 'text-xs uppercase tracking-[0.18em] font-medium'
                    }`}
                  >
                    {t.styles.quoteBtn}
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setExpandedDetailId((prev) =>
                        prev === activeStyle.id ? null : activeStyle.id
                      )
                    }
                    className={`inline-flex items-center gap-2 px-5 py-3 border border-[#E5E2DA] text-[#0A0A0A] hover:border-[#B8963E] hover:text-[#B8963E] transition-colors cursor-pointer whitespace-nowrap focus-ring-gold ${
                      isRTL ? 'font-urdu text-sm py-2' : 'text-xs uppercase tracking-[0.16em]'
                    }`}
                  >
                    <span>{t.styles.exploreBtn}</span>
                    <ArrowRight className={`w-3.5 h-3.5 ${isRTL ? 'rotate-180' : ''}`} />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Mobile & Tablet Stacked Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:hidden">
          {stylesList.map((style) => (
            <article
              key={style.id}
              className="bg-white border border-[#E5E2DA] flex flex-col"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#F6F4EF]">
                <ResilientImage
                  src={style.image}
                  alt={style.imageAlt[language]}
                  fallbackTitle={style.name[language]}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <p
                    className={`text-[#B8963E] mb-2 ${
                      isRTL ? 'font-urdu text-xs' : 'text-[11px] uppercase tracking-[0.18em]'
                    }`}
                  >
                    {style.subtitle[language]}
                  </p>
                  <h3
                    className={`text-[#0A0A0A] mb-3 ${
                      isRTL ? 'font-urdu text-2xl' : 'font-display text-3xl'
                    }`}
                  >
                    {style.name[language]}
                  </h3>
                  <p
                    className={`text-[#6B6B6B] mb-4 ${
                      isRTL ? 'font-urdu text-sm leading-loose' : 'text-sm leading-relaxed'
                    }`}
                  >
                    {style.description[language]}
                  </p>

                  {expandedDetailId === style.id && (
                    <ul className="space-y-2 border-t border-[#E5E2DA] pt-4 mb-5">
                      {style.elements.map((el, i) => (
                        <li
                          key={i}
                          className={`flex items-center gap-2 text-[#0A0A0A] ${
                            isRTL ? 'font-urdu text-sm' : 'text-sm'
                          }`}
                        >
                          <Check className="w-3.5 h-3.5 text-[#B8963E] shrink-0" />
                          <span>{el[language]}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="pt-4 border-t border-[#E5E2DA] flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedDetailId((prev) => (prev === style.id ? null : style.id))
                    }
                    className={`text-[#0A0A0A] hover:text-[#B8963E] transition-colors cursor-pointer ${
                      isRTL ? 'font-urdu text-sm' : 'text-xs uppercase tracking-[0.15em] font-medium'
                    }`}
                  >
                    {t.styles.exploreBtn}
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectStyleForQuote(style)}
                    className={`px-4 py-2 bg-[#0A0A0A] text-[#FAF8F3] hover:bg-[#B8963E] hover:text-[#0A0A0A] transition-colors cursor-pointer ${
                      isRTL ? 'font-urdu text-xs py-1.5' : 'text-[11px] uppercase tracking-[0.16em] font-medium'
                    }`}
                  >
                    {t.styles.quoteBtn}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
