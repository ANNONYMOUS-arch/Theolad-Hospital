import {MessageCircle, Phone} from 'lucide-react';
import {useHospitalConfig} from '../context/HospitalContext';
import {buildWhatsAppLink} from '../data/hospitalConfig';

interface WhatsAppActionButtonProps {
  message: string;
  label?: string;
  className?: string;
  showVerificationHint?: boolean;
}

export function WhatsAppActionButton({
  message,
  label = 'Enquire on WhatsApp',
  className = '',
  showVerificationHint = true,
}: WhatsAppActionButtonProps) {
  const {config} = useHospitalConfig();

  if (config.whatsappConfirmed) {
    return (
      <a
        href={buildWhatsAppLink(message, config.whatsappNumber)}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#15803D] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#166534] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 whitespace-nowrap shrink-0 ${className}`}
      >
        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{label}</span>
      </a>
    );
  }

  return (
    <div className="space-y-2">
      <button
        type="button"
        disabled
        aria-disabled="true"
        className={`inline-flex min-h-[44px] cursor-not-allowed items-center justify-center gap-2 rounded-lg border border-slate-300 bg-slate-100 px-5 py-2.5 text-sm font-medium text-slate-500 whitespace-nowrap shrink-0 ${className}`}
      >
        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>WhatsApp Pending Confirmation</span>
      </button>
      {showVerificationHint && (
        <p className="text-xs leading-relaxed text-slate-600">
          Direct WhatsApp messaging to{' '}
          <span className="font-medium tabular-nums">{config.phoneE164}</span> will activate once
          hospital management confirms the account. Please{' '}
          <a
            href={config.telHref}
            className="inline-flex items-center gap-1 font-semibold text-[#0F3557] underline underline-offset-2 hover:text-teal-700"
          >
            <Phone className="h-3 w-3" aria-hidden="true" />
            <span>call {config.phoneDisplay}</span>
          </a>{' '}
          in the meantime.
        </p>
      )}
    </div>
  );
}
