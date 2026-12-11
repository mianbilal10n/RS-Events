import React from 'react';
import {
  businessConfig,
  hasValidPhone,
  hasValidWhatsApp,
} from '../config/BusinessConfig';
import { useLanguage } from '../context/LanguageContext';
import { RSEventsLogo } from './RSEventsLogo';
import { WhatsAppButton } from './WhatsAppButton';

export const Footer: React.FC = () => {
  const { t, language, isRTL } = useLanguage();

  const confirmedServices = businessConfig.services
    .filter((s) => s.enabled)
    .slice(0, 6);

  const phoneAvailable = hasValidPhone(businessConfig);
  const whatsappAvailable = hasValidWhatsApp(businessConfig);
  const addressAvailable = Boolean(
    businessConfig.completeAddress &&
      !businessConfig.completeAddress.includes('OWNER TO CONFIRM')
  );
  const hasSocials = Boolean(
    businessConfig.instagramUrl ||
      businessConfig.facebookUrl ||
      businessConfig.tiktokUrl
  );

  const navLinks = [
    { href: '#home', label: t.nav.home },
    { href: '#about', label: t.nav.about },
    { href: '#services', label: t.nav.services },
    { href: '#styles', label: t.nav.styles },
    { href: '#portfolio', label: t.nav.portfolio },
    { href: '#planner', label: t.nav.requestQuote },
    { href: '#contact', label: t.nav.contact },
  ];

  return (
    <footer className="w-full bg-[#0A0A0A] text-[#FAF8F3] pt-16 sm:pt-20 pb-10">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Top Brand Band */}
        <div className="pb-12 border-b border-[#FAF8F3]/12 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <RSEventsLogo variant="light" showTagline={true} size="lg" />

          {whatsappAvailable && (
            <WhatsAppButton
              contextKey="general"
              label={t.footer.inquireNow}
              source="footer_cta"
              variant="secondary"
            />
          )}
        </div>

        {/* 3-Column Footer Directory */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-3 gap-10 border-b border-[#FAF8F3]/12">
          {/* Quick Navigation */}
          <div>
            <h3
              className={`text-[#D4B45C] mb-5 ${
                isRTL ? 'font-urdu text-base' : 'text-xs uppercase tracking-[0.22em] font-medium'
              }`}
            >
              {t.footer.quickNav}
            </h3>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`text-[#FAF8F3]/75 hover:text-[#D4B45C] transition-colors ${
                      isRTL ? 'font-urdu text-sm' : 'text-sm'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Confirmed Decoration Services */}
          <div>
            <h3
              className={`text-[#D4B45C] mb-5 ${
                isRTL ? 'font-urdu text-base' : 'text-xs uppercase tracking-[0.22em] font-medium'
              }`}
            >
              {t.footer.servicesTitle}
            </h3>
            <ul className="space-y-2.5">
              {confirmedServices.map((srv) => (
                <li key={srv.id}>
                  <a
                    href="#services"
                    className={`text-[#FAF8F3]/75 hover:text-[#D4B45C] transition-colors ${
                      isRTL ? 'font-urdu text-sm' : 'text-sm'
                    }`}
                  >
                    {srv.title[language]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Configured Business Contact */}
          <div>
            <h3
              className={`text-[#D4B45C] mb-5 ${
                isRTL ? 'font-urdu text-base' : 'text-xs uppercase tracking-[0.22em] font-medium'
              }`}
            >
              {t.footer.contactTitle}
            </h3>
            <div className="space-y-3 text-sm text-[#FAF8F3]/78">
              <p className="text-[#FAF8F3] font-medium">{businessConfig.businessName}</p>
              <p className={isRTL ? 'font-urdu text-sm' : 'text-xs text-[#FAF8F3]/65'}>
                {businessConfig.businessCategory[language]}
              </p>

              {phoneAvailable && (
                <p className="tabular-nums">
                  {t.contact.phoneLabel}: {businessConfig.displayPhone}
                </p>
              )}

              {addressAvailable && <p>{businessConfig.completeAddress}</p>}

              {!phoneAvailable && !addressAvailable && (
                <p className={`text-xs text-[#FAF8F3]/55 ${isRTL ? 'font-urdu text-sm' : ''}`}>
                  {t.contact.toBeConfirmed}
                </p>
              )}

              {hasSocials && (
                <div className="pt-2 flex flex-wrap gap-4">
                  {businessConfig.instagramUrl && (
                    <a
                      href={businessConfig.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs uppercase tracking-wider text-[#D4B45C] hover:text-[#FAF8F3]"
                    >
                      Instagram
                    </a>
                  )}
                  {businessConfig.facebookUrl && (
                    <a
                      href={businessConfig.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs uppercase tracking-wider text-[#D4B45C] hover:text-[#FAF8F3]"
                    >
                      Facebook
                    </a>
                  )}
                  {businessConfig.tiktokUrl && (
                    <a
                      href={businessConfig.tiktokUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs uppercase tracking-wider text-[#D4B45C] hover:text-[#FAF8F3]"
                    >
                      TikTok
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Closing Urdu Blessing & Legal */}
        <div className="pt-10 flex flex-col items-center text-center gap-5">
          <p
            lang="ur"
            dir="rtl"
            className="font-urdu text-xl sm:text-2xl text-[#D4B45C] leading-loose"
          >
            {t.footer.closingUrdu}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-xs text-[#FAF8F3]/50">
            <span>
              &copy; {new Date().getFullYear()} {businessConfig.businessName}.{' '}
              <span className={isRTL ? 'font-urdu' : ''}>{t.footer.rights}</span>
            </span>
            <span className="hidden sm:inline" aria-hidden="true">
              ·
            </span>
            <span className={isRTL ? 'font-urdu' : ''}>
              {t.footer.referenceDisclaimer}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
