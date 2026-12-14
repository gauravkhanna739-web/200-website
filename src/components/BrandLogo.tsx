interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ variant = 'light', compact = false }: BrandLogoProps) {
  const textColor = variant === 'dark' ? 'text-[#F5F2EC]' : 'text-[#141413]';
  const goldStroke = variant === 'dark' ? '#D4AF63' : '#9A742B';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width="30"
        height="30"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <circle cx="18" cy="18" r="16.5" stroke={goldStroke} strokeWidth="1.5" />
        <path
          d="M9 22.5V13.5L13.5 10.5V22.5M16 22.5V8.5L21.5 11.5V22.5"
          stroke={goldStroke}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M19 19.5L24 15.5L29 19.5V24.5H19V19.5Z"
          fill={variant === 'dark' ? '#1A1917' : '#FAF8F4'}
          stroke={goldStroke}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path d="M6.5 25.5H29.5" stroke={goldStroke} strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      <span className={`font-display text-xl sm:text-2xl font-semibold tracking-tight ${textColor}`}>
        {compact ? '24/7 Property Care' : '24/7 Cleaning & Property Care'}
      </span>
    </span>
  );
}
