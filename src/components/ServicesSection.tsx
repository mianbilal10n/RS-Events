import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Check, X } from 'lucide-react';
import {
  DecorationService,
  businessConfig,
  hasValidWhatsApp,
} from '../config/BusinessConfig';
import { useLanguage } from '../context/LanguageContext';
import { ResilientImage } from './ResilientImage';
import { WhatsAppButton } from './WhatsAppButton';

interface ServicesSectionProps {
  onSelectServiceForQuote: (service: DecorationService) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectServiceForQuote,
}) => {
  const { t, language, isRTL } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [selectedService, setSelectedService] = useState<DecorationService | null>(null);

  const activeServices = businessConfig.services.filter((s) => s.enabled);

  useEffect(() => {
    if (!selectedService) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedService(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedService]);

  if (activeServices.length === 0) {
    return null;
  }

  return (
    <section
      id="services"
      className="w-full bg-[#F6F4EF] py-20 sm:py-28 lg:py-32 border-b border-[#E5E2DA]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="max-w-2xl mb-14">
          <p
            className={`text-[#B8963E] mb-3 ${
              isRTL ? 'font-urdu text-sm' : 'text-xs uppercase tracking-[0.24em] font-medium'
            }`}
          >
            {t.services.kicker}
          </p>
          <h2
            className={`text-[#0A0A0A] mb-5 ${
              isRTL
                ? 'font-urdu text-3xl sm:text-4xl leading-[1.8]'
                : 'font-display text-4xl sm:text-5xl leading-[1.1] font-normal'
            }`}
          >
            {t.services.heading}
          </h2>
          <p
            className={`text-[#6B6B6B] ${
              isRTL ? 'font-urdu text-base leading-loose' : 'text-base leading-relaxed'
            }`}
          >
            {t.services.subtitle}
          </p>
        </div>

        {/* Asymmetrical Editorial Service Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {activeServices.map((service, index) => {
            // Make index 0 and index 5 span 2 columns on desktop for refined asymmetrical rhythm
            const isFeaturedWide = index === 0 || index === 5;
            return (
              <motion.article
                key={service.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: Math.min(index * 0.04, 0.25) }}
                className={`group bg-white border border-[#E5E2DA] hover:border-[#B8963E]/60 transition-colors duration-200 flex flex-col ${
                  isFeaturedWide ? 'lg:col-span-2' : 'lg:col-span-1'
                }`}
              >
                <div
                  className={`relative overflow-hidden bg-[#F6F4EF] ${
                    isFeaturedWide ? 'aspect-[16/9] lg:aspect-[16/7.6]' : 'aspect-[4/3]'
                  }`}
                >
                  <ResilientImage
                    src={service.image}
                    alt={service.imageAlt[language]}
                    fallbackTitle={service.title[language]}
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between gap-5">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-2.5">
                      <span className="text-[11px] font-mono tabular-nums tracking-[0.2em] text-[#B8963E]">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h3
                      className={`text-[#0A0A0A] mb-2.5 ${
                        isRTL
                          ? 'font-urdu text-xl leading-[1.8]'
                          : 'font-editorial text-xl sm:text-2xl font-medium leading-snug'
                      }`}
                    >
                      {service.title[language]}
                    </h3>
                    <p
                      className={`text-[#6B6B6B] ${
                        isRTL ? 'font-urdu text-sm leading-loose' : 'text-sm leading-relaxed'
                      }`}
                    >
                      {service.shortDescription[language]}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E5E2DA] flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedService(service)}
                      className={`inline-flex items-center gap-1.5 text-[#0A0A0A] hover:text-[#B8963E] transition-colors cursor-pointer whitespace-nowrap focus-ring-gold ${
                        isRTL ? 'font-urdu text-sm' : 'text-xs uppercase tracking-[0.15em] font-medium'
                      }`}
                    >
                      <span>{t.services.exploreBtn}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onSelectServiceForQuote(service)}
                      className={`px-4 py-2 border border-[#0A0A0A] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#FAF8F3] transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-ring-gold ${
                        isRTL ? 'font-urdu text-xs py-1.5' : 'text-[11px] uppercase tracking-[0.16em] font-medium'
                      }`}
                    >
                      {t.services.quoteBtn}
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Service Detail Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#0A0A0A]/70 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
            onClick={() => setSelectedService(null)}
          >
            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
              animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-2xl bg-[#FAF8F3] border border-[#E5E2DA] overflow-hidden max-h-[90vh] flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                aria-label={t.services.close}
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/90 text-[#0A0A0A] border border-[#E5E2DA] flex items-center justify-center hover:border-[#B8963E] hover:text-[#B8963E] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="aspect-[16/9] w-full bg-[#F6F4EF] shrink-0 overflow-hidden">
                <ResilientImage
                  src={selectedService.image}
                  alt={selectedService.imageAlt[language]}
                  fallbackTitle={selectedService.title[language]}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-8 overflow-y-auto">
                <h3
                  id="service-modal-title"
                  className={`text-[#0A0A0A] mb-3 ${
                    isRTL
                      ? 'font-urdu text-2xl sm:text-3xl leading-[1.8]'
                      : 'font-display text-3xl sm:text-4xl font-normal'
                  }`}
                >
                  {selectedService.title[language]}
                </h3>

                <p
                  className={`text-[#6B6B6B] mb-6 ${
                    isRTL ? 'font-urdu text-base leading-loose' : 'text-[15px] leading-relaxed'
                  }`}
                >
                  {selectedService.fullDescription[language]}
                </p>

                <p
                  className={`text-[#B8963E] mb-3 ${
                    isRTL ? 'font-urdu text-sm' : 'text-xs uppercase tracking-[0.2em] font-medium'
                  }`}
                >
                  {t.services.modalHighlights}
                </p>

                <ul className="space-y-2.5 mb-7 border-t border-[#E5E2DA] pt-4">
                  {selectedService.highlights.map((item, i) => (
                    <li
                      key={i}
                      className={`flex items-start gap-2.5 text-[#0A0A0A] ${
                        isRTL ? 'font-urdu text-sm leading-loose' : 'text-sm'
                      }`}
                    >
                      <Check className="w-4 h-4 text-[#B8963E] shrink-0 mt-1" />
                      <span>{item[language]}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const chosen = selectedService;
                      setSelectedService(null);
                      onSelectServiceForQuote(chosen);
                    }}
                    className={`px-6 py-3 bg-[#0A0A0A] text-[#FAF8F3] hover:bg-[#B8963E] hover:text-[#0A0A0A] transition-colors cursor-pointer whitespace-nowrap ${
                      isRTL ? 'font-urdu text-sm py-2' : 'text-xs uppercase tracking-[0.16em] font-medium'
                    }`}
                  >
                    {t.services.quoteBtn}
                  </button>

                  {hasValidWhatsApp(businessConfig) && (
                    <WhatsAppButton
                      contextKey={selectedService.whatsappContextKey}
                      label={t.contact.chatWhatsApp}
                      source="service_modal"
                      variant="outline"
                    />
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
