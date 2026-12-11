import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export const MarqueeSection: React.FC = () => {
  const { t, isRTL } = useLanguage();
  const words = t.marquee;

  const renderTrack = (keyPrefix: string) => (
    <div className="flex items-center shrink-0" aria-hidden={keyPrefix === 'dup'}>
      {words.map((word, idx) => {
        const isOutlined = idx % 2 === 1;
        return (
          <React.Fragment key={`${keyPrefix}-${idx}`}>
            <span
              className={`px-6 sm:px-10 select-none whitespace-nowrap ${
                isRTL
                  ? 'font-urdu text-3xl sm:text-5xl py-2'
                  : 'font-display text-3xl sm:text-5xl lg:text-6xl tracking-[0.14em] uppercase'
              } ${
                isOutlined && !isRTL
                  ? 'text-outline-gold font-normal'
                  : isOutlined && isRTL
                  ? 'text-[#B8963E]'
                  : 'text-[#0A0A0A] font-medium'
              }`}
            >
              {word}
            </span>
            <span className="text-[#B8963E] text-xl sm:text-2xl" aria-hidden="true">
              ·
            </span>
          </React.Fragment>
        );
      })}
    </div>
  );

  return (
    <section
      aria-label="Celebration occasions"
      className="w-full bg-[#F6F4EF] border-y border-[#E5E2DA] py-6 sm:py-8 overflow-hidden"
      dir="ltr"
    >
      <div className="animate-marquee flex items-center">
        {renderTrack('primary')}
        {renderTrack('dup')}
      </div>
    </section>
  );
};
