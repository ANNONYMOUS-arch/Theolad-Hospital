import {ArrowRight, ClipboardCheck, HeartHandshake, Phone, Shield, Users} from 'lucide-react';
import {Link} from 'react-router-dom';
import {HealthcareIllustration} from '../components/HealthcareIllustration';
import {HospitalImage} from '../components/HospitalImage';
import {useHospitalConfig} from '../context/HospitalContext';
import {usePageMeta} from '../hooks/usePageMeta';

const coreValues = [
  {
    number: '01.',
    title: 'Compassionate Care',
    description:
      'Treating every patient and accompanying family member with warmth, patience, and human dignity from reception through consultation.',
    icon: HeartHandshake,
  },
  {
    number: '02.',
    title: 'Clinical Professionalism',
    description:
      'Upholding respectful conduct, clear communication, and responsible guidance in every interaction with patients and visitors.',
    icon: Shield,
  },
  {
    number: '03.',
    title: 'Patient Experience First',
    description:
      'Providing straightforward contact options, clear location directions in Bariga, and honest information about hospital availability.',
    icon: Users,
  },
  {
    number: '04.',
    title: 'Transparent Standards',
    description:
      'Sharing only verified hospital information publicly and inviting patients to confirm clinical particulars directly with management.',
    icon: ClipboardCheck,
  },
];

const managementPlaceholders = [
  {
    label: 'Founding Year & Hospital History',
    status: 'Pending verification from hospital management',
  },
  {
    label: 'Facility Capacity & Ward Details',
    status: 'Pending verification from hospital management',
  },
  {
    label: 'Accreditations & Regulatory Registrations',
    status: 'Pending verification from hospital management',
  },
  {
    label: 'Awards & Specialist Certifications',
    status: 'Pending verification from hospital management',
  },
];

export function AboutPage() {
  const {config} = useHospitalConfig();

  usePageMeta({
    title: 'About Us | Theolad Hospital Bariga, Lagos',
    description:
      'Learn about Theolad Hospital in Bariga, Lagos — our healthcare philosophy, commitment to patient-centred care, professionalism, and hospital values.',
  });

  return (
    <div>
      {/* Page Header */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
          <p className="text-sm font-semibold text-teal-700">About Theolad Hospital</p>
          <h1 className="mt-2 max-w-3xl font-display text-3xl font-bold tracking-tight text-[#0F3557] sm:text-4xl lg:text-5xl">
            Patient-centred healthcare rooted in professionalism and trust.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Theolad Hospital is a private hospital located in Bariga, Lagos, Nigeria, focused on
            accessible, courteous, and attentive care for individuals and families.
          </p>
        </div>
      </section>

      {/* Introduction & Photograph */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-6">
            <h2 className="font-display text-2xl font-bold text-[#0F3557] sm:text-3xl">
              Hospital Introduction & Healthcare Philosophy
            </h2>
            <p className="text-base leading-relaxed text-slate-600">
              Healthcare begins long before a consultation room—it starts with how easily a
              patient can reach a hospital, speak to someone helpful, and feel listened to upon
              arrival. At Theolad Hospital, our healthcare philosophy centres on respect,
              accessibility, and clear communication.
            </p>
            <p className="text-base leading-relaxed text-slate-600">
              Serving residents of Bariga and surrounding communities in Lagos, we strive to create
              a calm, supportive environment where patients and their loved ones understand what to
              expect and can make enquiries directly with our reception team.
            </p>

            <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-2.5">
              <h3 className="font-display text-lg font-bold text-[#0F3557]">
                Commitment to Patient Experience
              </h3>
              <p className="text-sm leading-relaxed text-slate-600">
                We believe every patient deserves unhurried attention, honest answers about service
                availability, and respectful treatment regardless of the reason for their visit.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <HospitalImage
              src={config.media.exteriorPhotoUrl}
              alt={config.media.exteriorPhotoAlt}
              caption="Supplied exterior photograph of Theolad Hospital in Bariga, Lagos."
              className="h-full rounded-xl border border-slate-200 bg-white"
              imgClassName="min-h-[280px] lg:h-[380px]"
            />
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="border-y border-slate-200 bg-white py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-teal-700">Hospital Values</p>
            <h2 className="mt-1.5 font-display text-2xl font-bold text-[#0F3557] sm:text-3xl">
              Principles that guide every patient interaction.
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {coreValues.map((value) => {
              const Icon = value.icon;
              return (
                <div
                  key={value.number}
                  className="rounded-xl border border-slate-200 bg-slate-50/50 p-6 sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-sm font-bold text-teal-700 tabular-nums">
                      {value.number}
                    </span>
                    <Icon className="h-5 w-5 text-[#0F3557]" aria-hidden="true" />
                  </div>
                  <h3 className="mt-3 font-display text-xl font-bold text-[#0F3557]">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Editable Management Verification Section */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
            <p className="text-xs font-semibold tracking-wide text-teal-700">
              Verified Content Standard
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-bold text-[#0F3557]">
              Additional Hospital Profile Details
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
              To maintain strict accuracy and avoid unverified claims, institutional figures and
              credentials are only published once formally confirmed by Theolad Hospital
              management. The following profile fields are ready for management completion:
            </p>

            <dl className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
              {managementPlaceholders.map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <dt className="text-sm font-semibold text-slate-800">{item.label}</dt>
                  <dd className="text-xs font-medium text-slate-500">{item.status}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={config.telHref}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#0F3557] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0A2540] tabular-nums"
              >
                <Phone className="h-4 w-4 text-teal-300" aria-hidden="true" />
                <span>Call {config.phoneDisplay}</span>
              </a>
              <Link
                to="/contact"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-slate-300 px-5 py-2 text-sm font-semibold text-[#0F3557] transition-colors hover:bg-slate-50"
              >
                <span>Contact Hospital</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <HealthcareIllustration variant="care" />
          </div>
        </div>
      </section>
    </div>
  );
}
