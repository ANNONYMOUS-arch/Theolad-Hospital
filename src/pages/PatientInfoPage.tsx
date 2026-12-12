import React, {useEffect, useState} from 'react';
import {
  AlertCircle,
  CalendarClock,
  Check,
  ChevronDown,
  Clock,
  Copy,
  MapPin,
  Phone,
  ShieldAlert,
} from 'lucide-react';
import {useSearchParams} from 'react-router-dom';
import {HospitalMap} from '../components/HospitalMap';
import {WhatsAppActionButton} from '../components/WhatsAppActionButton';
import {useHospitalConfig} from '../context/HospitalContext';
import {usePageMeta} from '../hooks/usePageMeta';

interface FaqItem {
  question: string;
  answer: string;
}

const faqs: FaqItem[] = [
  {
    question: 'Does submitting the appointment enquiry form confirm my booking?',
    answer:
      'No. Submitting an enquiry only prepares a structured request for our reception team. Availability is confirmed only after you speak directly with hospital staff or receive direct confirmation from Theolad Hospital.',
  },
  {
    question: 'Is Theolad Hospital open 24 hours?',
    answer:
      'Public directory listings show Theolad Hospital as open 24 hours, which we display as provisional pending formal confirmation by hospital management. We recommend calling 0803 301 9689 before setting out.',
  },
  {
    question: 'What medical details should I include in the online form?',
    answer:
      'Please do not include sensitive medical histories, diagnoses, or private health records in the website enquiry form. Keep your message brief (for example, the type of general enquiry or preferred visit window) and discuss clinical details directly with hospital staff.',
  },
  {
    question: 'How do I confirm available doctors or specific medical services?',
    answer:
      'Please call our reception line on 0803 301 9689 so hospital staff can provide accurate, up-to-date information on available services and consultations.',
  },
  {
    question: 'Where is Theolad Hospital located in Bariga?',
    answer:
      'The listed address is 4 Ayoka Street, Odunmosun Street, Bariga, Lagos 102216, Nigeria. Because online directories occasionally vary, please call ahead if you need landmark guidance.',
  },
];

export function PatientInfoPage() {
  const {config} = useHospitalConfig();
  const [searchParams] = useSearchParams();
  const initialTopic = searchParams.get('topic') ?? '';

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('');
  const [enquiry, setEnquiry] = useState(
    initialTopic ? `Regarding: ${initialTopic}` : '',
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  useEffect(() => {
    if (initialTopic) {
      setEnquiry((prev) => (prev.trim() ? prev : `Regarding: ${initialTopic}`));
    }
  }, [initialTopic]);

  usePageMeta({
    title: 'Patient Information & Enquiries | Theolad Hospital Bariga',
    description:
      'Visiting guidance, Bariga directions map, FAQs, and appointment enquiry preparation for Theolad Hospital, Lagos. Call 0803 301 9689.',
  });

  const validateForm = () => {
    const nextErrors: Record<string, string> = {};
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'Please enter the patient or enquirer full name.';
    }
    const digitsOnly = phone.replace(/[^\d+]/g, '');
    if (digitsOnly.length < 7) {
      nextErrors.phone = 'Please enter a valid contact phone number.';
    }
    if (!preferredDate) {
      nextErrors.preferredDate = 'Please select a preferred appointment date.';
    }
    if (!preferredTime) {
      nextErrors.preferredTime = 'Please select a preferred appointment time.';
    }
    if (!enquiry.trim() || enquiry.trim().length < 8) {
      nextErrors.enquiry = 'Please write a short general enquiry (without medical history).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) {
      setPreparedMessage(null);
      return;
    }

    const formatted = [
      'Hello Theolad Hospital Reception,',
      '',
      'I would like to submit an appointment enquiry (subject to hospital confirmation):',
      `- Enquirer / Patient Name: ${name.trim()}`,
      `- Contact Phone: ${phone.trim()}`,
      `- Preferred Date: ${preferredDate}`,
      `- Preferred Time: ${preferredTime}`,
      `- General Enquiry: ${enquiry.trim()}`,
      '',
      'Please let me know availability and next steps. Thank you.',
    ].join('\n');

    setPreparedMessage(formatted);
    setCopied(false);
  };

  const handleCopyMessage = async () => {
    if (!preparedMessage) return;
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <div>
      {/* Header */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
          <p className="text-sm font-semibold text-teal-700">Patient Information</p>
          <h1 className="mt-2 max-w-3xl font-display text-3xl font-bold tracking-tight text-[#0F3557] sm:text-4xl lg:text-5xl">
            Visiting Guidance & Appointment Enquiries
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Everything you need before visiting Theolad Hospital in Bariga, Lagos—including how to
            reach reception, prepare an appointment enquiry, and find directions.
          </p>
        </div>
      </section>

      {/* Contact & Visiting Overview */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0F3557]/10 text-[#0F3557]">
              <Phone className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="font-display text-lg font-bold text-[#0F3557]">
              How to Contact the Hospital
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">
              Speak directly with reception on{' '}
              <a
                href={config.telHref}
                className="font-semibold text-[#0F3557] underline underline-offset-2 tabular-nums"
              >
                {config.phoneDisplay}
              </a>{' '}
              for immediate hospital enquiries, directions, and availability checks.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0F3557]/10 text-[#0F3557]">
              <CalendarClock className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="font-display text-lg font-bold text-[#0F3557]">
              Appointment Enquiries
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">
              Use the form below to prepare an enquiry message with your preferred date and time.
              All appointments are subject to hospital reception confirmation.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0F3557]/10 text-[#0F3557]">
              <Clock className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="font-display text-lg font-bold text-[#0F3557]">
              General Visiting Information
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">
              {config.openingHours.listedLabel}
              {config.openingHours.isProvisional
                ? ' (provisional until confirmed by management).'
                : '.'}{' '}
              Please call ahead to confirm visiting hours for wards or outpatient visits.
            </p>
          </div>
        </div>
      </section>

      {/* Appointment Enquiry Form + Map Split */}
      <section className="border-y border-slate-200 bg-white py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Form */}
            <div className="lg:col-span-6">
              <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-6 sm:p-8">
                <h2 className="font-display text-2xl font-bold text-[#0F3557]">
                  Appointment Enquiry Form
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Complete the fields below to validate and prepare an appointment enquiry message.
                </p>

                {/* Clear non-confirmation & privacy notice */}
                <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-950">
                  <div className="flex items-start gap-2.5">
                    <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-800" aria-hidden="true" />
                    <div className="space-y-1">
                      <p className="font-semibold">
                        Important: Submitting an enquiry does not confirm an appointment.
                      </p>
                      <p>
                        Availability is not guaranteed until confirmed by hospital staff. Please do
                        not enter sensitive medical histories, test results, or detailed health
                        information in this form.
                      </p>
                    </div>
                  </div>
                </div>

                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="block text-sm font-semibold text-slate-800"
                    >
                      Patient or Enquirer’s Name
                    </label>
                    <input
                      id="enquiry-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Adebayo Ogunleye"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                    />
                    {errors.name && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                        <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-phone"
                      className="block text-sm font-semibold text-slate-800"
                    >
                      Phone Number
                    </label>
                    <input
                      id="enquiry-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. 0803 000 0000"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 tabular-nums focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                    />
                    {errors.phone && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                        <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enquiry-date"
                        className="block text-sm font-semibold text-slate-800"
                      >
                        Preferred Appointment Date
                      </label>
                      <input
                        id="enquiry-date"
                        type="date"
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 tabular-nums focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                      />
                      {errors.preferredDate && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{errors.preferredDate}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-time"
                        className="block text-sm font-semibold text-slate-800"
                      >
                        Preferred Appointment Time
                      </label>
                      <input
                        id="enquiry-time"
                        type="time"
                        value={preferredTime}
                        onChange={(e) => setPreferredTime(e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 tabular-nums focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                      />
                      {errors.preferredTime && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{errors.preferredTime}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-message"
                      className="block text-sm font-semibold text-slate-800"
                    >
                      General Enquiry
                    </label>
                    <p className="mt-0.5 text-xs text-slate-500">
                      State your general enquiry only (do not include medical history or symptoms).
                    </p>
                    <textarea
                      id="enquiry-message"
                      rows={4}
                      value={enquiry}
                      onChange={(e) => setEnquiry(e.target.value)}
                      placeholder="e.g. I would like to enquire about consultation availability for a general check-up."
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                    />
                    {errors.enquiry && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                        <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{errors.enquiry}</span>
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-[46px] w-full items-center justify-center rounded-lg bg-[#0F3557] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0A2540] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
                  >
                    Prepare Appointment Enquiry
                  </button>
                </form>

                {preparedMessage && (
                  <div className="mt-6 space-y-4 rounded-xl border border-teal-200 bg-white p-5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-base font-bold text-[#0F3557]">
                        Prepared Enquiry Message
                      </h3>
                      <button
                        type="button"
                        onClick={handleCopyMessage}
                        className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-slate-300 px-3 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copy Text</span>
                          </>
                        )}
                      </button>
                    </div>

                    <pre className="whitespace-pre-wrap rounded-lg border border-slate-200 bg-slate-50 p-3.5 font-sans text-xs leading-relaxed text-slate-700">
                      {preparedMessage}
                    </pre>

                    <div className="flex flex-col gap-3">
                      <WhatsAppActionButton
                        message={preparedMessage}
                        label="Send Prepared Enquiry via WhatsApp"
                      />
                      <a
                        href={config.telHref}
                        className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-[#0F3557] hover:bg-slate-50 tabular-nums"
                      >
                        <Phone className="h-4 w-4 text-teal-700" aria-hidden="true" />
                        <span>Call Reception Directly ({config.phoneDisplay})</span>
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Location & Directions */}
            <div className="space-y-6 lg:col-span-6">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#0F3557]">
                  Location & Directions
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Theolad Hospital is located in Bariga, Lagos. Use the map below to preview the
                  street area or open turn-by-turn directions in Google Maps.
                </p>
              </div>

              <HospitalMap heightClass="h-[340px]" />

              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 space-y-2.5">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-[#0F3557]">{config.address.full}</p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {config.address.directoryVerificationNote}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
        <div className="text-center">
          <p className="text-sm font-semibold text-teal-700">Frequently Asked Questions</p>
          <h2 className="mt-1.5 font-display text-2xl font-bold text-[#0F3557] sm:text-3xl">
            Common Patient & Visitor Questions
          </h2>
        </div>

        <div className="mt-8 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
          {faqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={faq.question}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-slate-50/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal-600"
                >
                  <span className="font-display text-base font-semibold text-[#0F3557]">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-150 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm leading-relaxed text-slate-600">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
