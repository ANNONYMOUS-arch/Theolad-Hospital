import {Clock, Mail, MapPin, Phone, Settings2} from 'lucide-react';
import {Link} from 'react-router-dom';
import {useHospitalConfig} from '../context/HospitalContext';
import {HospitalLogo} from './HospitalLogo';

export function SiteFooter() {
  const {config, setReviewModalOpen} = useHospitalConfig();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-[#0F3557] text-slate-200">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4 space-y-4">
            <Link
              to="/"
              className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 rounded-md"
            >
              <HospitalLogo variant="light" />
            </Link>
            <p className="text-sm leading-relaxed text-slate-300 max-w-sm">
              A private hospital serving Bariga, Lagos with patient-centred care, clear
              communication, and direct reception access.
            </p>
            <p className="text-xs text-slate-300 tabular-nums">
              {config.rating.score} / 5 rating · {config.rating.reviewCount} Google reviews
            </p>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h2 className="font-display text-sm font-semibold tracking-wide text-white">
              Hospital Pages
            </h2>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-slate-300">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white transition-colors">
                  Medical Services
                </Link>
              </li>
              <li>
                <Link to="/team" className="hover:text-white transition-colors">
                  Our Medical Team
                </Link>
              </li>
              <li>
                <Link to="/patient-information" className="hover:text-white transition-colors">
                  Patient Information
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h2 className="font-display text-sm font-semibold tracking-wide text-white">
              Location & Contact
            </h2>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-300" aria-hidden="true" />
                <span>{config.address.full}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-teal-300" aria-hidden="true" />
                <a
                  href={config.telHref}
                  className="font-medium text-white hover:text-teal-200 transition-colors tabular-nums"
                >
                  {config.phoneDisplay} ({config.phoneE164})
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-teal-300" aria-hidden="true" />
                <span>
                  {config.openingHours.listedLabel}
                  {config.openingHours.isProvisional
                    ? ' (provisional — call to confirm)'
                    : ''}
                </span>
              </li>
              {config.officialEmail && (
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-teal-300" aria-hidden="true" />
                  <a
                    href={`mailto:${config.officialEmail}`}
                    className="hover:text-white transition-colors"
                  >
                    {config.officialEmail}
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/15 pt-6 text-xs text-slate-300 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {config.name}. Bariga, Lagos, Nigeria. For hospital information and
            enquiries only — not a substitute for in-person clinical advice.
          </p>
          <button
            type="button"
            onClick={() => setReviewModalOpen(true)}
            className="inline-flex items-center gap-1.5 self-start rounded-md border border-white/20 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300 whitespace-nowrap shrink-0 sm:self-auto"
          >
            <Settings2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Management Review</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
