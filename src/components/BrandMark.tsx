import React from 'react';

interface BrandMarkProps {
  showWordmark?: boolean;
  size?: 'sm' | 'md' | 'lg';
  tone?: 'dark-ink' | 'light-ink';
  className?: string;
}

export const BrandMark: React.FC<BrandMarkProps> = ({
  showWordmark = true,
  size = 'md',
  tone = 'dark-ink',
  className = '',
}) => {
  const iconDims =
    size === 'sm' ? 'h-7 w-7' : size === 'lg' ? 'h-10 w-10' : 'h-8 w-8';
  const textClass =
    size === 'sm'
      ? 'text-sm tracking-[0.14em]'
      : size === 'lg'
        ? 'text-lg tracking-[0.16em]'
        : 'text-[15px] tracking-[0.15em]';

  const wordmarkColor = tone === 'light-ink' ? 'text-[#ffffff]' : 'text-[#0a0a0d]';

  return (
    <span className={`inline-flex items-center gap-3 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        className={`${iconDims} shrink-0 transition-transform duration-300 group-hover:scale-105`}
      >
        <rect
          x="1"
          y="1"
          width="30"
          height="30"
          rx="4"
          fill="#0a0a0d"
          stroke={tone === 'light-ink' ? 'rgba(255,255,255,0.24)' : '#0a0a0d'}
          strokeWidth="1.2"
        />
        {/* Crisp geometric pixel P / PA interlock */}
        <rect x="7" y="7" width="5" height="5" fill="#0047ff" />
        <rect x="13.5" y="7" width="5" height="5" fill="#ffffff" />
        <rect x="20" y="7" width="5" height="5" fill="#0047ff" />
        <rect x="7" y="13.5" width="5" height="5" fill="#ffffff" />
        <rect x="13.5" y="13.5" width="5" height="5" fill="#0047ff" />
        <rect x="20" y="13.5" width="5" height="5" fill="#ffffff" />
        <rect x="7" y="20" width="5" height="5" fill="#0047ff" />
        <rect x="20" y="20" width="5" height="5" fill="rgba(255,255,255,0.35)" />
      </svg>
      {showWordmark && (
        <span
          className={`font-display font-bold uppercase whitespace-nowrap shrink-0 ${wordmarkColor} ${textClass}`}
        >
          PIXEL AGENCY
        </span>
      )}
    </span>
  );
};
