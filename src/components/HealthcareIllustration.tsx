interface HealthcareIllustrationProps {
  variant?: 'care' | 'facility';
}

/**
 * Clean architectural & clinical line-art visual used strictly as an
 * illustrative graphic (never presented as a photograph of Theolad Hospital).
 */
export function HealthcareIllustration({variant = 'care'}: HealthcareIllustrationProps) {
  return (
    <div className="relative flex h-full min-h-[260px] w-full flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-gradient-to-br from-[#F4F8FB] via-white to-[#EEF7F6] p-6 sm:p-8">
      <div className="flex items-center justify-between border-b border-slate-200/80 pb-4">
        <span className="text-xs font-semibold tracking-wide text-[#0F3557]">
          {variant === 'facility'
            ? 'Illustrative Healthcare Graphic'
            : 'Patient-Centred Care Overview'}
        </span>
        <span className="text-xs text-slate-500">Bariga, Lagos</span>
      </div>

      <div className="my-6 flex items-center justify-center">
        <svg
          viewBox="0 0 320 160"
          className="h-36 w-full max-w-[300px]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Clean architectural line-art illustration representing healthcare reception and patient care"
        >
          <rect
            x="24"
            y="24"
            width="272"
            height="112"
            rx="12"
            fill="#FFFFFF"
            stroke="#CBD5E1"
            strokeWidth="1.5"
          />
          <path d="M56 136V56H144V136" stroke="#0F3557" strokeWidth="2" strokeLinejoin="round" />
          <path d="M144 82H264V136" stroke="#0D9488" strokeWidth="2" strokeLinejoin="round" />
          <rect x="88" y="42" width="24" height="24" rx="5" fill="#0F3557" />
          <path d="M100 48V60M94 54H106" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="74" y="82" width="20" height="16" rx="2" fill="#E2E8F0" />
          <rect x="106" y="82" width="20" height="16" rx="2" fill="#E2E8F0" />
          <rect x="88" y="108" width="24" height="28" rx="2" fill="#0D9488" fillOpacity="0.2" />
          <path
            d="M170 108H238M170 120H218"
            stroke="#94A3B8"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="238" cy="60" r="14" fill="#CCFBF1" stroke="#0D9488" strokeWidth="1.5" />
          <path
            d="M232 60L236 64L245 55"
            stroke="#0F766E"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <p className="text-xs leading-relaxed text-slate-600">
        {variant === 'facility'
          ? 'Illustrative architectural graphic. Additional verified interior photographs of Theolad Hospital will be added once supplied by management.'
          : 'Structured around clear reception guidance, accessible telephone support, and respectful patient communication.'}
      </p>
    </div>
  );
}
