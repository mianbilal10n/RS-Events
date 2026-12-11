import React, { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { businessConfig } from '../config/BusinessConfig';
import { useLanguage } from '../context/LanguageContext';

export const BeforeAfterSlider: React.FC = () => {
  const { t, language, isRTL } = useLanguage();
  const [position, setPosition] = useState(52);
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(4, Math.min(96, rawPct));
    setPosition(clamped);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture already released
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((p) => Math.max(4, p - 4));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((p) => Math.min(96, p + 4));
    }
  };

  const { beforeImage, afterImage, beforeLabel, afterLabel } =
    businessConfig.beforeAfter;

  return (
    <section
      id="transformation"
      className="w-full bg-[#F6F4EF] py-20 sm:py-28 lg:py-32 border-b border-[#E5E2DA]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p
            className={`text-[#B8963E] mb-3 ${
              isRTL ? 'font-urdu text-sm' : 'text-xs uppercase tracking-[0.24em] font-medium'
            }`}
          >
            {t.beforeAfter.kicker}
          </p>
          <h2
            className={`text-[#0A0A0A] mb-4 ${
              isRTL
                ? 'font-urdu text-3xl sm:text-4xl leading-[1.8]'
                : 'font-display text-4xl sm:text-5xl leading-[1.1] font-normal'
            }`}
          >
            {t.beforeAfter.heading}
          </h2>
          <p
            className={`text-[#6B6B6B] ${
              isRTL ? 'font-urdu text-base leading-loose' : 'text-base leading-relaxed'
            }`}
          >
            {t.beforeAfter.subtitle}
          </p>
        </div>

        {/* Comparison Viewport (always LTR coordinates for geometric clarity) */}
        <div className="bg-white border border-[#E5E2DA] p-3 sm:p-4" dir="ltr">
          <div
            ref={containerRef}
            role="slider"
            tabIndex={0}
            aria-label={t.beforeAfter.heading}
            aria-valuemin={4}
            aria-valuemax={96}
            aria-valuenow={Math.round(position)}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onKeyDown={handleKeyDown}
            className="relative w-full aspect-[16/10] sm:aspect-[16/9] overflow-hidden select-none touch-none cursor-ew-resize bg-[#0A0A0A] focus-ring-gold"
          >
            {/* Right layer: Transformed / Decorated venue */}
            <img
              src={afterImage}
              alt={afterLabel[language]}
              referrerPolicy="no-referrer"
              draggable={false}
              className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
            />

            {/* Left layer: Clipped empty / before venue */}
            <div
              className="absolute inset-0 overflow-hidden pointer-events-none"
              style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
            >
              <img
                src={beforeImage}
                alt={beforeLabel[language]}
                referrerPolicy="no-referrer"
                draggable={false}
                className="w-full h-full object-cover object-center"
              />
            </div>

            {/* Quiet unboxed labels */}
            <div className="absolute top-4 left-4 bg-[#0A0A0A]/75 text-[#FAF8F3] px-3.5 py-1.5 text-xs tracking-[0.14em] uppercase pointer-events-none">
              <span className={isRTL ? 'font-urdu text-sm normal-case tracking-normal' : ''}>
                {beforeLabel[language]}
              </span>
            </div>

            <div className="absolute top-4 right-4 bg-[#0A0A0A]/75 text-[#D4B45C] px-3.5 py-1.5 text-xs tracking-[0.14em] uppercase pointer-events-none">
              <span className={isRTL ? 'font-urdu text-sm normal-case tracking-normal' : ''}>
                {afterLabel[language]}
              </span>
            </div>

            {/* Vertical Antique Gold Divider & Handle */}
            <div
              aria-hidden="true"
              style={{ left: `${position}%` }}
              className="absolute top-0 bottom-0 -translate-x-1/2 w-[2px] bg-[#D4B45C] pointer-events-none"
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#FAF8F3] border-2 border-[#B8963E] shadow-lg flex items-center justify-center text-[#0A0A0A]">
                <MoveHorizontal className="w-5 h-5" />
              </div>
            </div>
          </div>

          <p
            className={`mt-3 text-center text-xs text-[#6B6B6B] ${
              isRTL ? 'font-urdu text-sm' : 'tracking-wide'
            }`}
          >
            {t.beforeAfter.dragHint}
          </p>
        </div>
      </div>
    </section>
  );
};
