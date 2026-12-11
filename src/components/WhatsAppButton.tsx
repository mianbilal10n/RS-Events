import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { X } from 'lucide-react';
import {
  CONTEXTUAL_WHATSAPP_MESSAGES,
  businessConfig,
  getWhatsAppUrl,
  hasValidWhatsApp,
  trackWhatsAppClick,
} from '../config/BusinessConfig';
import { useLanguage } from '../context/LanguageContext';

export const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.31 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM17.89 16.05C17.64 16.75 16.44 17.38 15.86 17.46C15.33 17.54 14.67 17.57 13.94 17.34C13.5 17.2 12.93 17.01 12.2 16.7C9.15 15.38 7.16 12.3 7.01 12.1C6.86 11.9 5.77 10.45 5.77 8.95C5.77 7.45 6.55 6.72 6.83 6.41C7.11 6.1 7.44 6.02 7.64 6.02C7.84 6.02 8.04 6.02 8.22 6.03C8.41 6.04 8.66 5.96 8.91 6.56C9.16 7.17 9.77 8.67 9.85 8.83C9.93 8.99 9.98 9.18 9.87 9.38C9.77 9.58 9.72 9.71 9.56 9.89C9.4 10.07 9.23 10.3 9.09 10.44C8.94 10.6 8.78 10.77 8.96 11.08C9.14 11.39 9.76 12.4 10.68 13.22C11.86 14.27 12.86 14.6 13.17 14.75C13.48 14.9 13.66 14.88 13.84 14.67C14.02 14.47 14.61 13.77 14.81 13.46C15.02 13.15 15.22 13.2 15.51 13.31C15.8 13.41 17.31 14.16 17.62 14.31C17.93 14.47 18.14 14.54 18.21 14.67C18.29 14.8 18.29 15.35 17.89 16.05Z" />
  </svg>
);

interface WhatsAppButtonProps {
  contextKey?: string;
  customMessage?: string;
  label: string;
  source?: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'whatsapp';
  className?: string;
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({
  contextKey = 'general',
  customMessage,
  label,
  source = 'cta_button',
  variant = 'primary',
  className = '',
}) => {
  if (!hasValidWhatsApp(businessConfig)) {
    return null;
  }

  const message =
    customMessage ||
    CONTEXTUAL_WHATSAPP_MESSAGES[contextKey] ||
    CONTEXTUAL_WHATSAPP_MESSAGES.general;
  const href = getWhatsAppUrl(message, businessConfig);
  if (!href) return null;

  const variantClasses: Record<string, string> = {
    primary:
      'bg-[#0A0A0A] text-[#FAF8F3] hover:bg-[#B8963E] hover:text-[#0A0A0A] border border-[#0A0A0A] hover:border-[#B8963E]',
    secondary:
      'bg-[#B8963E] text-[#0A0A0A] hover:bg-[#D4B45C] border border-[#B8963E]',
    outline:
      'bg-transparent text-[#0A0A0A] border border-[#0A0A0A]/30 hover:border-[#B8963E] hover:text-[#B8963E]',
    whatsapp:
      'bg-[#25D366] text-white hover:bg-[#1FB857] border border-[#25D366]',
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsAppClick(source, contextKey)}
      className={`inline-flex items-center justify-center gap-2.5 px-6 py-3 text-xs uppercase tracking-[0.16em] font-medium transition-colors duration-200 whitespace-nowrap shrink-0 focus-ring-gold ${variantClasses[variant]} ${className}`}
    >
      <WhatsAppIcon className="w-4 h-4 shrink-0" />
      <span>{label}</span>
    </a>
  );
};

export const FloatingWhatsAppWidget: React.FC = () => {
  const { t, isRTL } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [showBubble, setShowBubble] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  const isConfigured = hasValidWhatsApp(businessConfig);
  const href = isConfigured
    ? getWhatsAppUrl(CONTEXTUAL_WHATSAPP_MESSAGES.greeting, businessConfig)
    : null;

  useEffect(() => {
    if (!isConfigured || dismissed) return;
    const timer = window.setTimeout(() => {
      setShowBubble(true);
    }, 3000);
    return () => window.clearTimeout(timer);
  }, [isConfigured, dismissed]);

  if (!isConfigured || !href) {
    return null;
  }

  return (
    <div
      className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3 pb-[env(safe-area-inset-bottom)] pr-[env(safe-area-inset-right)]"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <AnimatePresence>
        {showBubble && !dismissed && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.96 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            className="relative max-w-[290px] bg-white border border-[#E5E2DA] shadow-lg p-4 text-[#0A0A0A]"
          >
            <button
              type="button"
              onClick={() => {
                setDismissed(true);
                setShowBubble(false);
              }}
              aria-label={t.whatsapp.dismiss}
              className="absolute top-2.5 right-2.5 p-1 text-[#6B6B6B] hover:text-[#0A0A0A] transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick('floating_greeting_bubble', 'greeting')}
              className="block pr-5 text-xs leading-relaxed text-[#0A0A0A] hover:text-[#B8963E] transition-colors"
            >
              {t.whatsapp.floatingGreeting}
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative flex items-center justify-center">
        {!prefersReducedMotion && (
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-[#25D366]/35 animate-ping"
            style={{ animationDuration: '2.8s' }}
          />
        )}
        <motion.a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.whatsapp.ariaOpen}
          onClick={() => trackWhatsAppClick('floating_whatsapp_button', 'greeting')}
          whileHover={prefersReducedMotion ? undefined : { scale: 1.06 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
          className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#25D366] text-white shadow-lg flex items-center justify-center hover:bg-[#1FB857] transition-colors focus-ring-gold"
        >
          <WhatsAppIcon className="w-7 h-7 sm:w-8 sm:h-8" />
        </motion.a>
      </div>
    </div>
  );
};
