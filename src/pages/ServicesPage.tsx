import {useState} from 'react';
import {
  ArrowRight,
  Building2,
  Calendar,
  Compass,
  Info,
  Phone,
  Stethoscope,
  Users,
} from 'lucide-react';
import {Link} from 'react-router-dom';
import {WhatsAppActionButton} from '../components/WhatsAppActionButton';
import {useHospitalConfig} from '../context/HospitalContext';
import {whatsappTemplates} from '../data/hospitalConfig';
import {hospitalServicesData, ServiceIconKey, ServiceItem} from '../data/servicesData';
import {usePageMeta} from '../hooks/usePageMeta';

const iconMap: Record<ServiceIconKey, typeof Stethoscope> = {
  stethoscope: Stethoscope,
  calendar: Calendar,
  building: Building2,
  phone: Phone,
  users: Users,
  compass: Compass,
};

type FilterCategory = 'all' | 'consultations' | 'support';

function matchesCategory(service: ServiceItem, filter: FilterCategory): boolean {
  if (filter === 'all') return true;
  if (filter === 'consultations') {
    return [
      'general-hospital-enquiries',
      'appointment-scheduling-enquiries',
      'confirmed-service-availability',
    ].includes(service.id);
  }
  return [
    'patient-reception-support',
    'directions-access-enquiry',
    'direct-telephone-desk',
  ].includes(service.id);
}

export function ServicesPage() {
  const {config} = useHospitalConfig();
  const [filter, setFilter] = useState<FilterCategory>('all');

  usePageMeta({
    title: 'Healthcare Services | Theolad Hospital Bariga, Lagos',
    description:
      'Healthcare services directory and enquiry guide for Theolad Hospital in Bariga, Lagos. Call 0803 301 9689 to confirm available clinical services.',
  });

  const visibleServices = hospitalServicesData.filter((item) => matchesCategory(item, filter));
  const confirmedCount = hospitalServicesData.filter(
    (s) => s.confirmationStatus === 'confirmed',
  ).length;

  return (
    <div>
      {/* Header */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
          <p className="text-sm font-semibold text-teal-700">Medical Services Directory</p>
          <h1 className="mt-2 max-w-3xl font-display text-3xl font-bold tracking-tight text-[#0F3557] sm:text-4xl lg:text-5xl">
            Healthcare Services & Direct Enquiries
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Browse our hospital enquiry directory below. To ensure complete accuracy, specific
            clinical services and department availability should be confirmed directly with Theolad
            Hospital.
          </p>
        </div>
      </section>

      {/* Management Confirmation Notice */}
      <section className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
        <div className="rounded-xl border border-teal-200 bg-teal-50/60 p-5 sm:p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div className="flex items-start gap-3">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-teal-800" aria-hidden="true" />
              <div className="space-y-1.5">
                <h2 className="font-display text-base font-bold text-[#0F3557]">
                  {confirmedCount > 0
                    ? 'Confirmed Clinical Services & Enquiry Pathways'
                    : 'Please Contact the Hospital to Confirm Available Services'}
                </h2>
                <p className="max-w-3xl text-sm leading-relaxed text-slate-700">
                  {confirmedCount > 0
                    ? 'Verified hospital offerings confirmed by Theolad Hospital management are listed below alongside direct enquiry options.'
                    : 'Theolad Hospital management is currently finalising its verified clinical directory for online publication. Rather than listing unconfirmed specialties or treatments, we invite visitors to call reception directly for accurate information about available care. This page does not provide medical diagnoses or treatment recommendations.'}
                </p>
              </div>
            </div>
            <a
              href={config.telHref}
              className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-[#0F3557] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0A2540] whitespace-nowrap shrink-0 tabular-nums self-start"
            >
              <Phone className="h-4 w-4 text-teal-300" aria-hidden="true" />
              <span>Call {config.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Filter & Service Cards */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="tablist"
            aria-label="Filter hospital enquiry categories"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-white p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'all'}
              onClick={() => setFilter('all')}
              className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                filter === 'all'
                  ? 'bg-[#0F3557] text-white'
                  : 'text-slate-600 hover:text-[#0F3557]'
              }`}
            >
              All Enquiries
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'consultations'}
              onClick={() => setFilter('consultations')}
              className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                filter === 'consultations'
                  ? 'bg-[#0F3557] text-white'
                  : 'text-slate-600 hover:text-[#0F3557]'
              }`}
            >
              Consultations & Services
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'support'}
              onClick={() => setFilter('support')}
              className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                filter === 'support'
                  ? 'bg-[#0F3557] text-white'
                  : 'text-slate-600 hover:text-[#0F3557]'
              }`}
            >
              Visitor & Access Support
            </button>
          </div>

          <p className="text-xs text-slate-500 tabular-nums">
            Showing {visibleServices.length} of {hospitalServicesData.length} enquiry items
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleServices.map((service) => {
            const Icon = iconMap[service.icon];
            return (
              <article
                key={service.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-teal-600/40"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#0F3557]/10 text-[#0F3557]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-medium text-slate-500">
                      {service.confirmationStatus === 'confirmed'
                        ? 'Confirmed by Hospital'
                        : 'Pending Confirmation'}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold text-[#0F3557]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-4">
                  <Link
                    to={`/patient-information?topic=${encodeURIComponent(service.enquiryTopic)}`}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#0F3557] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0A2540] whitespace-nowrap shrink-0"
                  >
                    <span>Enquire Now</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <a
                    href={config.telHref}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold text-[#0F3557] transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
                  >
                    <Phone className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
                    <span>Call Reception</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Bottom Enquiry CTA */}
      <section className="border-t border-slate-200 bg-white py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col gap-6 rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-2 max-w-2xl">
              <h2 className="font-display text-xl font-bold text-[#0F3557] sm:text-2xl">
                Need to confirm a specific medical service?
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                Contact Theolad Hospital directly by telephone or prepare a structured medical
                services enquiry for our reception team.
              </p>
            </div>
            <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
              <a
                href={config.telHref}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#0F3557] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0A2540] whitespace-nowrap shrink-0 tabular-nums"
              >
                <Phone className="h-4 w-4 text-teal-300" aria-hidden="true" />
                <span>Call {config.phoneDisplay}</span>
              </a>
              <WhatsAppActionButton
                message={whatsappTemplates.services}
                label="Services WhatsApp Enquiry"
                showVerificationHint={false}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
