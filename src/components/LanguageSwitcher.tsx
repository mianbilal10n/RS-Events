import React from 'react';
import { useLanguage } from '../context/LanguageContext';

interface LanguageSwitcherProps {
  variant?: 'dark' | 'light';
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({ variant = 'dark' }) => {
  const { language, setLanguage } = useLanguage();

  const activeColor = variant === 'light' ? 'text-[#D4B45C]' : 'text-[#0A0A0A]';
  const inactiveColor = variant === 'light' ? 'text-[#FAF8F3]/60 hover:text-[#FAF8F3]' : 'text-[#6B6B6B] hover:text-[#0A0A0A]';
  const dividerColor = variant === 'light' ? 'text-[#FAF8F3]/30' : 'text-[#E5E2DA]';

  return (
    <div
      className="inline-flex items-center gap-1.5 text-xs tracking-[0.14em] whitespace-nowrap shrink-0"
      role="group"
      aria-label="Language selection"
    >
      <button
        type="button"
        onClick={() => setLanguage('en')}
        aria-pressed={language === 'en'}
        className={`px-1 py-1 transition-colors cursor-pointer focus-ring-gold whitespace-nowrap ${
          language === 'en' ? `${activeColor} font-semibold underline underline-offset-4 decoration-[#B8963E]` : inactiveColor
        }`}
      >
        EN
      </button>
      <span className={dividerColor} aria-hidden="true">
        /
      </span>
      <button
        type="button"
        onClick={() => setLanguage('ur')}
        aria-pressed={language === 'ur'}
        className={`px-1 py-1 font-urdu text-sm leading-none transition-colors cursor-pointer focus-ring-gold whitespace-nowrap ${
          language === 'ur' ? `${activeColor} font-semibold underline underline-offset-4 decoration-[#B8963E]` : inactiveColor
        }`}
      >
        اردو
      </button>
    </div>
  );
};
