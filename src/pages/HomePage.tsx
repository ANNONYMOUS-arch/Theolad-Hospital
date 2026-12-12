import {
  ArrowRight,
  Clock,
  HeartHandshake,
  MapPin,
  Phone,
  ShieldCheck,
  Star,
} from 'lucide-react';
import {Link} from 'react-router-dom';
import {HealthcareIllustration} from '../components/HealthcareIllustration';
import {HospitalImage} from '../components/HospitalImage';
import {WhatsAppActionButton} from '../components/WhatsAppActionButton';
import {useHospitalConfig} from '../context/HospitalContext';
import {whatsappTemplates} from '../data/hospitalConfig';
import {hospitalServicesData} from '../data/servicesData';
import {usePageMeta} from '../hooks/usePageMeta';

const whyChooseUsItems = [
  {
    number: '01.',
    title: 'Patient-Centred Reception',
    body: 'Every visit and enquiry is met with respectful communication, clear guidance on arrival procedures, and attentive support for patients and families.',
  },
  {
    number: '02.',
    title: 'Accessible in Bariga, Lagos',
    body: 'Situated along Ayoka Street and Odunmosun Street in Bariga, making in-person access convenient for residents across Bariga and neighbouring Lagos communities.',
  },
  {
    number: '03.',
    title: 'Direct Telephone Contact',
    body: 'Reach the hospital reception desk directly on 0803 301 9689 to verify current hours, ask about service availability, or confirm directions before travelling.',
  },
  {
    number: '04.',
    title: 'Verified & Transparent Information',
    body: 'We publish only confirmed facts about our facility and invite prospective patients to speak directly with hospital staff for tailored guidance.',
  },
];

export function HomePage() {
  const {config} = useHospitalConfig();

  usePageMeta({
    title: 'Theolad Hospital Bariga | Private Hospital in Bariga, Lagos',
    description:
      'Theolad Hospital is a private hospital in Bariga, Lagos offering compassionate, patient-centred care. Call 0803 301 9689 for enquiries and directions.',
  });

  return (
    <div>
      {/* Hero Section */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-sm font-semibold tracking-wide text-teal-700">
                Theolad Hospital · Bariga, Lagos
              </p>
              <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#0F3557] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
                Quality Healthcare. Compassionate Care.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Welcome to Theolad Hospital, a private hospital serving the Bariga community in
                Lagos, Nigeria. We are dedicated to accessible, respectful, and patient-centred
                healthcare delivered with professionalism.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/contact"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#0F3557] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#0A2540] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 whitespace-nowrap shrink-0"
                >
                  <span>Contact the Hospital</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/services"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-[#0F3557] transition-colors duration-150 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 whitespace-nowrap shrink-0"
                >
                  <span>Explore Our Services</span>
                </Link>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-200 pt-5 text-sm text-slate-600">
                <a
                  href={config.telHref}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#0F3557] hover:text-teal-700 tabular-nums"
                >
                  <Phone className="h-4 w-4 text-teal-700" aria-hidden="true" />
                  <span>{config.phoneDisplay}</span>
                </a>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <Star className="h-4 w-4 text-amber-500 fill-amber-500" aria-hidden="true" />
                  <span>
                    {config.rating.score}/5 ({config.rating.reviewCount} Google reviews)
                  </span>
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HospitalImage
                src={config.media.exteriorPhotoUrl}
                alt={config.media.exteriorPhotoAlt}
                caption={config.media.exteriorPhotoCaption}
                priority
                className="h-full rounded-xl border border-slate-200 bg-slate-100"
                imgClassName="min-h-[280px] sm:min-h-[340px] lg:h-[390px] object-center"
              />
            </div>
          </div>

          {/* 4-column verified key facts strip below hero */}
          <div className="mt-10 grid grid-cols-1 gap-4 border-t border-slate-200 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#0F3557]">
                <MapPin className="h-4 w-4 text-teal-700 shrink-0" aria-hidden="true" />
                <span>Hospital Location</span>
              </div>
              <p className="mt-2 text-sm font-medium text-slate-800">{config.address.street}</p>
              <p className="mt-0.5 text-xs text-slate-500">Bariga, Lagos 102216</p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#0F3557]">
                <Phone className="h-4 w-4 text-teal-700 shrink-0" aria-hidden="true" />
                <span>Direct Telephone</span>
              </div>
              <p className="mt-2 text-sm font-semibold text-slate-900 tabular-nums">
                <a href={config.telHref} className="hover:text-teal-700">
                  {config.phoneDisplay}
                </a>
              </p>
              <p className="mt-0.5 text-xs text-slate-500">Call hospital reception directly</p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#0F3557]">
                <Clock className="h-4 w-4 text-teal-700 shrink-0" aria-hidden="true" />
                <span>Operating Hours</span>
              </div>
              <p className="mt-2 text-sm font-medium text-slate-800">
                {config.openingHours.listedLabel}
              </p>
              <p className="mt-0.5 text-xs text-slate-500">
                {config.openingHours.isProvisional
                  ? 'Provisional — confirm by phone'
                  : 'Confirmed by hospital management'}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#0F3557]">
                <Star className="h-4 w-4 text-amber-500 shrink-0" aria-hidden="true" />
                <span>Patient Feedback</span>
              </div>
              <p className="mt-2 text-sm font-semibold text-slate-900 tabular-nums">
                {config.rating.score} / 5 Rating
              </p>
              <p className="mt-0.5 text-xs text-slate-500 tabular-nums">
                Based on {config.rating.reviewCount} Google reviews
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 1 & 2. Welcome & Brief Hospital Introduction */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-sm font-semibold text-teal-700">Welcome to Theolad Hospital</p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#0F3557]">
              Dependable local healthcare in the heart of Bariga, Lagos.
            </h2>
            <p className="text-base leading-relaxed text-slate-600">
              Finding a welcoming, reliable private hospital close to home matters. At Theolad
              Hospital, our focus is on delivering courteous reception, attentive clinical care, and
              clear communication for individuals and families across Bariga and surrounding Lagos
              neighbourhoods.
            </p>
            <p className="text-base leading-relaxed text-slate-600">
              Whether you are visiting in person, calling ahead to confirm opening hours, or
              submitting an appointment enquiry for a family member, our team aims to make every
              step straightforward and reassuring.
            </p>
            <div className="pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F3557] hover:text-teal-700"
              >
                <span>Read more about our philosophy & values</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0F3557]/10 text-[#0F3557]">
                  <HeartHandshake className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-bold text-[#0F3557]">
                  Our Patient Commitment
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-slate-600">
                We uphold honest communication regarding service availability, visiting guidelines,
                and reception enquiries. Every clinical decision and care plan is discussed in
                person by qualified healthcare staff during your visit.
              </p>
              <div className="border-t border-slate-200 pt-4 text-xs text-slate-500">
                Note: This website provides verified contact details and enquiry tools; specific
                treatment availability should always be confirmed directly with the hospital.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Medical Services Overview */}
      <section className="border-y border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-teal-700">Services & Enquiries</p>
              <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-[#0F3557]">
                Medical Services & Hospital Guidance
              </h2>
              <p className="mt-2.5 text-base leading-relaxed text-slate-600">
                Explore our structured enquiry pathways below or contact Theolad Hospital directly
                to confirm specific clinical departments and consultations.
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-[#0F3557] transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              <span>View Services Directory</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {hospitalServicesData.slice(0, 3).map((service) => (
              <div
                key={service.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/50 p-6 transition-colors hover:border-teal-600/40 hover:bg-white"
              >
                <div>
                  <p className="text-xs font-medium text-teal-700">
                    {service.confirmationStatus === 'confirmed'
                      ? 'Confirmed Hospital Service'
                      : 'Hospital Enquiry · Call to Confirm'}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#0F3557]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {service.shortDescription}
                  </p>
                </div>
                <div className="mt-6 border-t border-slate-200 pt-4">
                  <Link
                    to={`/patient-information?topic=${encodeURIComponent(service.enquiryTopic)}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F3557] hover:text-teal-700"
                  >
                    <span>Make an enquiry</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-teal-700">Why Choose Us</p>
          <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-[#0F3557]">
            Built on clarity, courtesy, and local accessibility.
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {whyChooseUsItems.map((item) => (
            <div
              key={item.number}
              className="rounded-xl border border-slate-200 bg-white p-6 sm:p-7"
            >
              <span className="font-display text-sm font-bold text-teal-700 tabular-nums">
                {item.number}
              </span>
              <h3 className="mt-2 font-display text-xl font-bold text-[#0F3557]">{item.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Hospital Image Gallery */}
      <section className="border-y border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-teal-700">Hospital Gallery</p>
            <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-[#0F3557]">
              Our Bariga Facility
            </h2>
            <p className="mt-2 text-base text-slate-600">
              Genuine exterior photography of Theolad Hospital alongside an illustrative overview
              of our patient reception approach.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <HospitalImage
                src={config.media.exteriorPhotoUrl}
                alt={config.media.exteriorPhotoAlt}
                caption="Theolad Hospital exterior building along Ayoka Street / Odunmosun Street, Bariga, Lagos."
                className="h-full rounded-xl border border-slate-200 bg-slate-50"
                imgClassName="h-[280px] sm:h-[340px]"
              />
            </div>
            <div className="lg:col-span-5">
              <HealthcareIllustration variant="facility" />
            </div>
          </div>
        </div>
      </section>

      {/* 6. Patient Information Summary */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="rounded-xl border border-slate-200 bg-white p-8 sm:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-3">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-teal-700">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>Patient Information</span>
              </div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#0F3557] sm:text-3xl">
                Planning a visit or appointment enquiry?
              </h2>
              <p className="text-base leading-relaxed text-slate-600">
                Review visiting guidance, check our Bariga directions map, read answers to common
                patient questions, or prepare an appointment enquiry before speaking with reception.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
              <Link
                to="/patient-information"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#0F3557] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0A2540] whitespace-nowrap shrink-0"
              >
                <span>Patient Information & Enquiries</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/team"
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-[#0F3557] transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                <span>Our Medical Team</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Contact & Appointment Enquiry Call-to-Action */}
      <section className="border-t border-slate-200 bg-[#0F3557] py-16 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-3">
              <h2 className="font-display text-3xl font-bold tracking-tight text-white">
                Speak directly with Theolad Hospital
              </h2>
              <p className="max-w-2xl text-base leading-relaxed text-slate-200">
                For current operating hours, service availability, or directions to 4 Ayoka
                Street, Odunmosun Street, Bariga, Lagos, contact our reception desk by telephone or
                prepare an online enquiry.
              </p>
            </div>
            <div className="flex flex-col items-start gap-3 lg:col-span-5 lg:items-end">
              <div className="flex flex-wrap gap-3">
                <a
                  href={config.telHref}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#0F3557] transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0 tabular-nums"
                >
                  <Phone className="h-4 w-4 text-teal-700" aria-hidden="true" />
                  <span>Call {config.phoneDisplay}</span>
                </a>
                <Link
                  to="/contact"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-white/30 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 whitespace-nowrap shrink-0"
                >
                  <span>Contact Page & Map</span>
                </Link>
              </div>
              <div className="pt-1">
                <WhatsAppActionButton
                  message={whatsappTemplates.general}
                  label="Message via WhatsApp"
                  showVerificationHint={false}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
