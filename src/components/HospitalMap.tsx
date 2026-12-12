import {ExternalLink, MapPin} from 'lucide-react';
import {useHospitalConfig} from '../context/HospitalContext';

interface HospitalMapProps {
  heightClass?: string;
}

export function HospitalMap({heightClass = 'h-[360px] sm:h-[400px]'}: HospitalMapProps) {
  const {config} = useHospitalConfig();
  const query = encodeURIComponent(`Theolad Hospital, ${config.address.full}`);
  const embedUrl = `https://maps.google.com/maps?q=${query}&t=&z=16&ie=UTF8&iwloc=&output=embed`;
  const externalMapUrl = `https://www.google.com/maps/search/?api=1&query=${query}`;

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="flex flex-col gap-3 border-b border-slate-200 bg-slate-50/70 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-2.5">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" aria-hidden="true" />
          <div>
            <p className="text-sm font-semibold text-slate-900">Theolad Hospital Location Map</p>
            <p className="text-xs text-slate-600">{config.address.full}</p>
          </div>
        </div>
        <a
          href={externalMapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#0F3557] transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 whitespace-nowrap shrink-0"
        >
          <span>Open in Google Maps</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
      <div className={`w-full bg-slate-100 ${heightClass}`}>
        <iframe
          title="Google Maps location for Theolad Hospital in Bariga, Lagos"
          src={embedUrl}
          className="h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    </div>
  );
}
