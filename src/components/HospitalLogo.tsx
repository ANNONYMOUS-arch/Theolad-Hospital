interface HospitalLogoProps {
  variant?: 'dark' | 'light';
}

export function HospitalLogo({variant = 'dark'}: HospitalLogoProps) {
  const textColor = variant === 'light' ? 'text-white' : 'text-[#0F3557]';
  const markBg = variant === 'light' ? '#FFFFFF' : '#0F3557';
  const crossFill = variant === 'light' ? '#0F3557' : '#FFFFFF';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width="34"
        height="34"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="64" height="64" rx="14" fill={markBg} />
        <rect
          x="6"
          y="6"
          width="52"
          height="52"
          rx="10"
          stroke="#0D9488"
          strokeWidth="2"
          strokeOpacity={variant === 'light' ? '0.65' : '0.45'}
        />
        <path d="M27 16H37V27H48V37H37V48H27V37H16V27H27V16Z" fill={crossFill} />
        <rect x="29.5" y="29.5" width="5" height="5" rx="1" fill="#0D9488" />
      </svg>
      <span className={`font-display text-lg font-bold tracking-tight ${textColor}`}>
        Theolad Hospital
      </span>
    </span>
  );
}
