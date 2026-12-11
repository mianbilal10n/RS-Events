import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { RSEventsLogo } from './RSEventsLogo';
import { LanguageSwitcher } from './LanguageSwitcher';
import { useLanguage } from '../context/LanguageContext';

interface NavbarProps {
  onRequestQuote: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onRequestQuote }) => {
  const { t, isRTL } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const navItems = [
    { href: '#home', label: t.nav.home },
    { href: '#about', label: t.nav.about },
    { href: '#services', label: t.nav.services },
    { href: '#styles', label: t.nav.styles },
    { href: '#portfolio', label: t.nav.portfolio },
    { href: '#why-us', label: t.nav.whyUs },
    { href: '#contact', label: t.nav.contact },
  ];

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FAF8F3]/92 backdrop-blur-md border-b border-[#E5E2DA]'
          : 'bg-[#FAF8F3]/80 backdrop-blur-sm border-b border-[#E5E2DA]/60'
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 h-16 sm:h-[74px] flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand wordmark & monogram */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#home');
          }}
          className="focus-ring-gold shrink-0"
          aria-label="RS Events Home"
        >
          <RSEventsLogo variant="dark" showTagline={false} size="sm" />
        </a>

        {/* Zone 2: Single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-7"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.href);
              }}
              className={`relative py-1 text-[13px] text-[#0A0A0A]/85 hover:text-[#B8963E] transition-colors whitespace-nowrap shrink-0 focus-ring-gold after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#B8963E] hover:after:w-full after:transition-all after:duration-200 ${
                isRTL ? 'font-urdu text-sm' : 'uppercase tracking-[0.14em] font-medium'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Switcher + Primary CTA / Mobile Menu Button */}
        <div className="flex items-center gap-3 sm:gap-5 shrink-0">
          <LanguageSwitcher variant="dark" />

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onRequestQuote();
            }}
            className={`hidden sm:inline-flex items-center justify-center px-5 py-2.5 bg-[#0A0A0A] text-[#FAF8F3] hover:bg-[#B8963E] hover:text-[#0A0A0A] transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-ring-gold ${
              isRTL ? 'font-urdu text-sm py-1.5' : 'text-[11px] uppercase tracking-[0.18em] font-medium'
            }`}
          >
            {t.nav.requestQuote}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.nav.menuClose : t.nav.menuOpen}
            className="xl:hidden inline-flex items-center justify-center w-11 h-11 text-[#0A0A0A] hover:text-[#B8963E] transition-colors cursor-pointer focus-ring-gold"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="xl:hidden bg-[#FAF8F3] border-b border-[#E5E2DA] px-6 py-6 shadow-lg"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col divide-y divide-[#E5E2DA]">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className={`py-3.5 text-[#0A0A0A] hover:text-[#B8963E] transition-colors ${
                    isRTL ? 'font-urdu text-base' : 'text-sm uppercase tracking-[0.16em]'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="pt-5">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onRequestQuote();
                }}
                className={`w-full py-3.5 px-6 bg-[#0A0A0A] text-[#FAF8F3] hover:bg-[#B8963E] hover:text-[#0A0A0A] transition-colors cursor-pointer ${
                  isRTL ? 'font-urdu text-base' : 'text-xs uppercase tracking-[0.18em] font-medium'
                }`}
              >
                {t.nav.requestQuote}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
