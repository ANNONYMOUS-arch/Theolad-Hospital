import {useState} from 'react';
import {Menu, Phone, X} from 'lucide-react';
import {Link, NavLink} from 'react-router-dom';
import {useHospitalConfig} from '../context/HospitalContext';
import {HospitalLogo} from './HospitalLogo';

const navLinks = [
  {to: '/', label: 'Home'},
  {to: '/about', label: 'About Us'},
  {to: '/services', label: 'Services'},
  {to: '/team', label: 'Medical Team'},
  {to: '/patient-information', label: 'Patient Info'},
  {to: '/contact', label: 'Contact'},
];

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const {config} = useHospitalConfig();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-[72px] lg:gap-8">
        <Link
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 rounded-md shrink-0"
          aria-label="Theolad Hospital Home"
        >
          <HospitalLogo variant="dark" />
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600"
        >
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({isActive}) =>
                `relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded-sm ${
                  isActive
                    ? 'text-[#0F3557] font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-teal-600'
                    : 'text-slate-600 hover:text-[#0F3557]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href={config.telHref}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#0F3557] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#0A2540] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 whitespace-nowrap shrink-0 tabular-nums sm:text-sm"
          >
            <Phone className="h-3.5 w-3.5 text-teal-300 shrink-0" aria-hidden="true" />
            <span>{config.phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 lg:hidden"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-slate-200 bg-white px-4 pb-5 pt-3 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileMenuOpen(false)}
                className={({isActive}) =>
                  `flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-slate-100 font-semibold text-[#0F3557]'
                      : 'text-slate-700 hover:bg-slate-50 hover:text-[#0F3557]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
