import React from 'react';
import { businessConfig } from '../config/BusinessConfig';

interface RSEventsLogoProps {
  variant?: 'dark' | 'light';
  showTagline?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const RSEventsLogo: React.FC<RSEventsLogoProps> = ({
  variant = 'dark',
  showTagline = false,
  size = 'md',
  className = '',
}) => {
  if (businessConfig.customLogoUrl) {
    return (
      <div className={`inline-flex items-center gap-3 shrink-0 ${className}`}>
        <img
          src={businessConfig.customLogoUrl}
          alt={businessConfig.businessName}
          referrerPolicy="no-referrer"
          className={size === 'sm' ? 'h-9 w-auto object-contain' : size === 'lg' ? 'h-16 w-auto object-contain' : 'h-11 w-auto object-contain'}
        />
      </div>
    );
  }

  const primaryText = variant === 'light' ? 'text-[#FAF8F3]' : 'text-[#0A0A0A]';
  const goldStroke = variant === 'light' ? '#D4B45C' : '#B8963E';
  const subText = variant === 'light' ? 'text-[#D4B45C]' : 'text-[#6B6B6B]';

  const emblemSizes = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-16 h-16',
  };

  const wordmarkSizes = {
    sm: 'text-base tracking-[0.22em]',
    md: 'text-lg sm:text-xl tracking-[0.24em]',
    lg: 'text-2xl sm:text-3xl tracking-[0.28em]',
  };

  return (
    <div className={`inline-flex items-center gap-3 shrink-0 ${className}`}>
      {/* Fine-line architectural RS monogram */}
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${emblemSizes[size]} shrink-0`}
        aria-hidden="true"
      >
        {/* Outer octagonal / diamond editorial frame */}
        <path
          d="M32 3L59 19V45L32 61L5 45V19L32 3Z"
          stroke={goldStroke}
          strokeWidth="1.15"
        />
        <path
          d="M32 7.5L55 21V43L32 56.5L9 43V21L32 7.5Z"
          stroke={goldStroke}
          strokeWidth="0.6"
          strokeOpacity="0.6"
        />
        {/* Minimal botanical arch flourish at top & bottom */}
        <path
          d="M26 11.5C28.5 9.5 35.5 9.5 38 11.5"
          stroke={goldStroke}
          strokeWidth="0.9"
          strokeLinecap="round"
        />
        <path
          d="M26 52.5C28.5 54.5 35.5 54.5 38 52.5"
          stroke={goldStroke}
          strokeWidth="0.9"
          strokeLinecap="round"
        />
        {/* Serif RS Monogram */}
        <text
          x="32"
          y="38.5"
          textAnchor="middle"
          fill={variant === 'light' ? '#FAF8F3' : '#0A0A0A'}
          style={{
            fontFamily: '"Cormorant Garamond", Georgia, serif',
            fontSize: '23px',
            fontWeight: 600,
            letterSpacing: '0.04em',
          }}
        >
          RS
        </text>
      </svg>

      <div className="flex flex-col leading-none whitespace-nowrap">
        <span className={`font-display font-semibold uppercase whitespace-nowrap ${wordmarkSizes[size]} ${primaryText}`}>
          {businessConfig.businessName}
        </span>
        {showTagline && (
          <span
            className={`mt-1.5 text-[10px] uppercase tracking-[0.28em] font-sans-body whitespace-nowrap ${subText}`}
          >
            {businessConfig.tagline}
          </span>
        )}
      </div>
    </div>
  );
};
