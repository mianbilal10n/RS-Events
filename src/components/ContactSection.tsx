import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import {
  businessConfig,
  getCallUrl,
  hasValidPhone,
  hasValidWhatsApp,
} from '../config/BusinessConfig';
import { useLanguage } from '../context/LanguageContext';
import { WhatsAppButton } from './WhatsAppButton';
import { WhatsAppQRCode } from './WhatsAppQRCode';

export const ContactSection: React.FC = () => {
  const { t, isRTL } = useLanguage();
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const phoneAvailable = hasValidPhone(businessConfig);
  const whatsappAvailable = hasValidWhatsApp(businessConfig);
  const callUrl = getCallUrl(businessConfig);
  const addressAvailable = Boolean(
    businessConfig.completeAddress &&
      !businessConfig.completeAddress.includes('OWNER TO CONFIRM')
  );
  const cityAvailable = Boolean(
    businessConfig.city && !businessConfig.city.includes('OWNER TO CONFIRM')
  );
  const emailAvailable = Boolean(
    businessConfig.businessEmail &&
      !businessConfig.businessEmail.includes('OWNER TO CONFIRM')
  );
  const hoursAvailable = Boolean(
    businessConfig.workingHours &&
      !businessConfig.workingHours.includes('OWNER TO CONFIRM')
  );
  const hasSocials = Boolean(
    businessConfig.instagramUrl ||
      businessConfig.facebookUrl ||
      businessConfig.tiktokUrl
  );

  const showToast = (label: string) => {
    setToastMessage(`${t.contact.copiedToast}: ${label}`);
    window.setTimeout(() => setToastMessage(null), 2600);
  };

  const handleCopy = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(label);
    } catch {
      // Clipboard unsupported
    }
  };

  const directionsUrl = addressAvailable
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        businessConfig.completeAddress
      )}`
    : null;

  return (
    <section
      id="contact"
      className="w-full bg-[#F6F4EF] py-20 sm:py-28 lg:py-32 border-b border-[#E5E2DA]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl mb-14">
          <p
            className={`text-[#B8963E] mb-3 ${
              isRTL ? 'font-urdu text-sm' : 'text-xs uppercase tracking-[0.24em] font-medium'
            }`}
          >
            {t.contact.kicker}
          </p>
          <h2
            className={`text-[#0A0A0A] mb-4 ${
              isRTL
                ? 'font-urdu text-3xl sm:text-4xl leading-[1.8]'
                : 'font-display text-4xl sm:text-5xl leading-[1.1] font-normal'
            }`}
          >
            {t.contact.heading}
          </h2>
          <p
            className={`text-[#6B6B6B] ${
              isRTL ? 'font-urdu text-base leading-loose' : 'text-base leading-relaxed'
            }`}
          >
            {t.contact.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Contact Details Panel */}
          <div className="lg:col-span-7 bg-white border border-[#E5E2DA] p-7 sm:p-10 flex flex-col justify-between gap-8">
            <div>
              <div className="flex items-baseline justify-between border-b border-[#E5E2DA] pb-5 mb-6">
                <h3 className="font-display text-2xl sm:text-3xl tracking-[0.14em] uppercase text-[#0A0A0A]">
                  {businessConfig.businessName}
                </h3>
                <span className="text-[11px] uppercase tracking-[0.18em] text-[#B8963E]">
                  {businessConfig.tagline}
                </span>
              </div>

              <dl className="divide-y divide-[#E5E2DA]">
                {/* Phone */}
                <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <dt
                    className={`flex items-center gap-2 text-[#6B6B6B] ${
                      isRTL ? 'font-urdu text-sm' : 'text-xs uppercase tracking-[0.16em]'
                    }`}
                  >
                    <Phone className="w-4 h-4 text-[#B8963E]" />
                    <span>{t.contact.phoneLabel}</span>
                  </dt>
                  <dd className="text-sm font-medium text-[#0A0A0A] tabular-nums">
                    {phoneAvailable ? (
                      businessConfig.displayPhone
                    ) : (
                      <span className="text-[#6B6B6B] font-normal">
                        {t.contact.toBeConfirmed}
                      </span>
                    )}
                  </dd>
                </div>

                {/* WhatsApp */}
                <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <dt
                    className={`text-[#6B6B6B] ${
                      isRTL ? 'font-urdu text-sm' : 'text-xs uppercase tracking-[0.16em]'
                    }`}
                  >
                    {t.contact.whatsappLabel}
                  </dt>
                  <dd className="text-sm font-medium text-[#0A0A0A] tabular-nums">
                    {whatsappAvailable ? (
                      `+${businessConfig.whatsappNumber.replace(/\D/g, '')}`
                    ) : (
                      <span className="text-[#6B6B6B] font-normal">
                        {t.contact.toBeConfirmed}
                      </span>
                    )}
                  </dd>
                </div>

                {/* Address */}
                <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <dt
                    className={`flex items-center gap-2 text-[#6B6B6B] ${
                      isRTL ? 'font-urdu text-sm' : 'text-xs uppercase tracking-[0.16em]'
                    }`}
                  >
                    <MapPin className="w-4 h-4 text-[#B8963E]" />
                    <span>{t.contact.addressLabel}</span>
                  </dt>
                  <dd className="text-sm text-[#0A0A0A]">
                    {addressAvailable ? (
                      businessConfig.completeAddress
                    ) : (
                      <span className="text-[#6B6B6B]">
                        {t.contact.toBeConfirmed}
                      </span>
                    )}
                  </dd>
                </div>

                {/* City & Service Areas (when confirmed) */}
                {(cityAvailable || businessConfig.serviceAreas.length > 0) && (
                  <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <dt
                      className={`text-[#6B6B6B] ${
                        isRTL ? 'font-urdu text-sm' : 'text-xs uppercase tracking-[0.16em]'
                      }`}
                    >
                      {t.contact.cityLabel}
                    </dt>
                    <dd className="text-sm text-[#0A0A0A]">
                      {[
                        cityAvailable ? businessConfig.city : '',
                        ...businessConfig.serviceAreas,
                      ]
                        .filter(Boolean)
                        .join(' · ')}
                    </dd>
                  </div>
                )}

                {/* Email (when confirmed) */}
                {emailAvailable && (
                  <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <dt
                      className={`flex items-center gap-2 text-[#6B6B6B] ${
                        isRTL ? 'font-urdu text-sm' : 'text-xs uppercase tracking-[0.16em]'
                      }`}
                    >
                      <Mail className="w-4 h-4 text-[#B8963E]" />
                      <span>{t.contact.emailLabel}</span>
                    </dt>
                    <dd className="text-sm text-[#0A0A0A]">
                      <a
                        href={`mailto:${businessConfig.businessEmail}`}
                        className="hover:text-[#B8963E] transition-colors"
                      >
                        {businessConfig.businessEmail}
                      </a>
                    </dd>
                  </div>
                )}

                {/* Working Hours (when confirmed) */}
                {hoursAvailable && (
                  <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <dt
                      className={`flex items-center gap-2 text-[#6B6B6B] ${
                        isRTL ? 'font-urdu text-sm' : 'text-xs uppercase tracking-[0.16em]'
                      }`}
                    >
                      <Clock className="w-4 h-4 text-[#B8963E]" />
                      <span>{t.contact.hoursLabel}</span>
                    </dt>
                    <dd className="text-sm text-[#0A0A0A]">
                      {businessConfig.workingHours}
                    </dd>
                  </div>
                )}
              </dl>

              {!phoneAvailable && !whatsappAvailable && (
                <p
                  className={`mt-6 p-4 bg-[#FAF8F3] border border-[#E5E2DA] text-xs text-[#6B6B6B] leading-relaxed ${
                    isRTL ? 'font-urdu text-sm leading-loose' : ''
                  }`}
                >
                  {t.contact.pendingContactNote}
                </p>
              )}
            </div>

            {/* Conditional Interactive Actions (hidden until valid contact/address provided) */}
            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#E5E2DA]">
              {whatsappAvailable && (
                <WhatsAppButton
                  contextKey="general"
                  label={t.contact.chatWhatsApp}
                  source="contact_section"
                  variant="whatsapp"
                />
              )}

              {phoneAvailable && callUrl && (
                <a
                  href={callUrl}
                  className={`inline-flex items-center gap-2 px-6 py-3 bg-[#0A0A0A] text-[#FAF8F3] hover:bg-[#B8963E] hover:text-[#0A0A0A] transition-colors whitespace-nowrap ${
                    isRTL ? 'font-urdu text-sm py-2' : 'text-xs uppercase tracking-[0.16em] font-medium'
                  }`}
                >
                  <Phone className="w-4 h-4" />
                  <span>{t.contact.callNow}</span>
                </a>
              )}

              {phoneAvailable && (
                <button
                  type="button"
                  onClick={() =>
                    handleCopy(businessConfig.displayPhone, t.contact.phoneLabel)
                  }
                  className={`inline-flex items-center gap-2 px-5 py-3 border border-[#E5E2DA] text-[#0A0A0A] hover:border-[#B8963E] hover:text-[#B8963E] transition-colors cursor-pointer whitespace-nowrap ${
                    isRTL ? 'font-urdu text-sm py-2' : 'text-xs uppercase tracking-[0.15em]'
                  }`}
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{t.contact.copyNumber}</span>
                </button>
              )}

              {addressAvailable && (
                <button
                  type="button"
                  onClick={() =>
                    handleCopy(businessConfig.completeAddress, t.contact.addressLabel)
                  }
                  className={`inline-flex items-center gap-2 px-5 py-3 border border-[#E5E2DA] text-[#0A0A0A] hover:border-[#B8963E] hover:text-[#B8963E] transition-colors cursor-pointer whitespace-nowrap ${
                    isRTL ? 'font-urdu text-sm py-2' : 'text-xs uppercase tracking-[0.15em]'
                  }`}
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{t.contact.copyAddress}</span>
                </button>
              )}

              {directionsUrl && (
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 px-5 py-3 border border-[#E5E2DA] text-[#0A0A0A] hover:border-[#B8963E] hover:text-[#B8963E] transition-colors whitespace-nowrap ${
                    isRTL ? 'font-urdu text-sm py-2' : 'text-xs uppercase tracking-[0.15em]'
                  }`}
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>{t.contact.getDirections}</span>
                </a>
              )}
            </div>

            {hasSocials && (
              <div className="pt-4 border-t border-[#E5E2DA] flex flex-wrap items-center gap-5">
                <span className="text-xs uppercase tracking-[0.18em] text-[#6B6B6B]">
                  {t.contact.followUs}
                </span>
                {businessConfig.instagramUrl && (
                  <a
                    href={businessConfig.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs uppercase tracking-[0.14em] text-[#0A0A0A] hover:text-[#B8963E]"
                  >
                    Instagram
                  </a>
                )}
                {businessConfig.facebookUrl && (
                  <a
                    href={businessConfig.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs uppercase tracking-[0.14em] text-[#0A0A0A] hover:text-[#B8963E]"
                  >
                    Facebook
                  </a>
                )}
                {businessConfig.tiktokUrl && (
                  <a
                    href={businessConfig.tiktokUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs uppercase tracking-[0.14em] text-[#0A0A0A] hover:text-[#B8963E]"
                  >
                    TikTok
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Right Panel: Conditional QR Code + Verified Map or Editorial Invitation */}
          <div className="lg:col-span-5 bg-white border border-[#E5E2DA] p-7 sm:p-10 flex flex-col justify-between gap-6">
            {whatsappAvailable ? (
              <div className="flex flex-col items-center text-center py-4">
                <WhatsAppQRCode size={156} />
                <h4
                  className={`mt-5 text-[#0A0A0A] ${
                    isRTL ? 'font-urdu text-xl' : 'font-editorial text-xl font-medium'
                  }`}
                >
                  {t.contact.qrTitle}
                </h4>
                <p
                  className={`mt-1.5 text-[#6B6B6B] max-w-xs ${
                    isRTL ? 'font-urdu text-sm leading-loose' : 'text-sm'
                  }`}
                >
                  {t.contact.qrSubtitle}
                </p>
              </div>
            ) : (
              <div className="flex-1 flex flex-col justify-center items-center text-center p-6 bg-[#FAF8F3] border border-[#E5E2DA]">
                <p className="font-script text-4xl text-[#B8963E] mb-3">
                  RS Events
                </p>
                <p
                  className={`text-[#0A0A0A] mb-2 ${
                    isRTL ? 'font-urdu text-lg' : 'font-editorial text-xl'
                  }`}
                >
                  {businessConfig.businessCategory[isRTL ? 'ur' : 'en']}
                </p>
                <p
                  className={`text-xs text-[#6B6B6B] max-w-xs ${
                    isRTL ? 'font-urdu text-sm leading-loose' : 'leading-relaxed'
                  }`}
                >
                  {t.planner.subtitle}
                </p>
                <a
                  href="#planner"
                  className={`mt-6 px-6 py-3 bg-[#0A0A0A] text-[#FAF8F3] hover:bg-[#B8963E] hover:text-[#0A0A0A] transition-colors ${
                    isRTL ? 'font-urdu text-sm py-2' : 'text-xs uppercase tracking-[0.16em] font-medium'
                  }`}
                >
                  {t.nav.requestQuote}
                </a>
              </div>
            )}

            {/* Verified Google Maps embed ONLY when supplied */}
            {addressAvailable && businessConfig.googleMapsEmbedUrl && (
              <div className="w-full h-56 border border-[#E5E2DA] overflow-hidden">
                <iframe
                  title={`${businessConfig.businessName} Location Map`}
                  src={businessConfig.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0"
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Confirmation Toast */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#0A0A0A] text-[#FAF8F3] border border-[#B8963E] px-5 py-3 shadow-lg flex items-center gap-2.5 text-sm"
          >
            <Check className="w-4 h-4 text-[#D4B45C]" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
