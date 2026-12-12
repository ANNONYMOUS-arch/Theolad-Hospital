import React, {useState} from 'react';
import {
  AlertCircle,
  Check,
  Clock,
  Copy,
  Edit3,
  Mail,
  MapPin,
  Phone,
  Star,
} from 'lucide-react';
import {HospitalMap} from '../components/HospitalMap';
import {WhatsAppActionButton} from '../components/WhatsAppActionButton';
import {useHospitalConfig} from '../context/HospitalContext';
import {whatsappTemplates} from '../data/hospitalConfig';
import {usePageMeta} from '../hooks/usePageMeta';

type EnquiryCategory = 'general' | 'appointment' | 'services' | 'directions';

const enquiryCategoryLabels: Record<EnquiryCategory, string> = {
  general: 'General hospital enquiry',
  appointment: 'Appointment enquiry',
  services: 'Medical services enquiry',
  directions: 'Location and directions enquiry',
};

export function ContactPage() {
  const {config, updateAddress} = useHospitalConfig();

  const [isEditingAddress, setIsEditingAddress] = useState(false);
  const [addressDraft, setAddressDraft] = useState(config.address.street);

  const [quickTopic, setQuickTopic] = useState<EnquiryCategory>('general');
  const [senderName, setSenderName] = useState('');
  const [senderPhone, setSenderPhone] = useState('');
  const [contactTopic, setContactTopic] = useState<EnquiryCategory>('general');
  const [messageText, setMessageText] = useState('');
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [preparedContactMsg, setPreparedContactMsg] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  usePageMeta({
    title: 'Contact Us | Theolad Hospital Bariga, Lagos',
    description:
      'Contact Theolad Hospital at 4 Ayoka Street, Odunmosun Street, Bariga, Lagos 102216. Call 0803 301 9689, view Google Maps directions, or send an enquiry.',
  });

  const handleSaveAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (addressDraft.trim().length > 4) {
      updateAddress(addressDraft);
      setIsEditingAddress(false);
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!senderName.trim() || senderName.trim().length < 2) {
      errs.senderName = 'Please enter your name.';
    }
    if (senderPhone.replace(/[^\d+]/g, '').length < 7) {
      errs.senderPhone = 'Please enter a valid phone number.';
    }
    if (!messageText.trim() || messageText.trim().length < 8) {
      errs.messageText = 'Please enter your general enquiry message.';
    }
    setFormErrors(errs);
    if (Object.keys(errs).length > 0) {
      setPreparedContactMsg(null);
      return;
    }

    const composed = [
      'Hello Theolad Hospital,',
      '',
      `Enquiry Type: ${enquiryCategoryLabels[contactTopic]}`,
      `Name: ${senderName.trim()}`,
      `Phone: ${senderPhone.trim()}`,
      `Message: ${messageText.trim()}`,
    ].join('\n');

    setPreparedContactMsg(composed);
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!preparedContactMsg) return;
    try {
      await navigator.clipboard.writeText(preparedContactMsg);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div>
      {/* Header */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
          <p className="text-sm font-semibold text-teal-700">Contact Theolad Hospital</p>
          <h1 className="mt-2 max-w-3xl font-display text-3xl font-bold tracking-tight text-[#0F3557] sm:text-4xl lg:text-5xl">
            Location, Telephone & Enquiries
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Reach Theolad Hospital in Bariga, Lagos directly by phone, confirm directions on Google
            Maps, or prepare a structured enquiry below.
          </p>
        </div>
      </section>

      {/* Main Details + Form */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Official Contact Details */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-7 space-y-6">
              <div>
                <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase">
                  Theolad Hospital
                </p>
                <p className="mt-1 text-xs text-slate-500 tabular-nums inline-flex items-center gap-1.5">
                  <Star className="h-3.5 w-3.5 text-amber-500 fill-amber-500" aria-hidden="true" />
                  <span>
                    {config.rating.score}/5 rating from {config.rating.reviewCount} Google reviews
                  </span>
                </p>
              </div>

              {/* Address (Editable for conflicting directory records) */}
              <div className="border-t border-slate-200 pt-5">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" aria-hidden="true" />
                    <div>
                      <h2 className="font-display text-sm font-bold text-[#0F3557]">
                        Hospital Address
                      </h2>
                      <p className="mt-1 text-sm leading-relaxed text-slate-800">
                        {config.address.full}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setAddressDraft(config.address.street);
                      setIsEditingAddress((prev) => !prev);
                    }}
                    className="inline-flex min-h-[34px] items-center gap-1 rounded-md border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-[#0F3557] shrink-0"
                  >
                    <Edit3 className="h-3 w-3" aria-hidden="true" />
                    <span>{isEditingAddress ? 'Cancel' : 'Edit'}</span>
                  </button>
                </div>

                {isEditingAddress ? (
                  <form onSubmit={handleSaveAddress} className="mt-3 space-y-2.5">
                    <label
                      htmlFor="inline-address-edit"
                      className="block text-xs font-medium text-slate-600"
                    >
                      Update street address (Bariga, Lagos 102216, Nigeria):
                    </label>
                    <input
                      id="inline-address-edit"
                      type="text"
                      value={addressDraft}
                      onChange={(e) => setAddressDraft(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                    />
                    <button
                      type="submit"
                      className="rounded-lg bg-[#0F3557] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#0A2540]"
                    >
                      Update Address Preview
                    </button>
                  </form>
                ) : (
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-500">
                    {config.address.directoryVerificationNote}
                  </p>
                )}
              </div>

              {/* Phone */}
              <div className="border-t border-slate-200 pt-5 space-y-3">
                <div className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" aria-hidden="true" />
                  <div>
                    <h2 className="font-display text-sm font-bold text-[#0F3557]">
                      Telephone Line
                    </h2>
                    <p className="mt-1 text-base font-bold text-slate-900 tabular-nums">
                      {config.phoneDisplay}
                    </p>
                    <p className="text-xs text-slate-500 tabular-nums">{config.phoneE164}</p>
                  </div>
                </div>
                <a
                  href={config.telHref}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#0F3557] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0A2540] tabular-nums"
                >
                  <Phone className="h-4 w-4 text-teal-300" aria-hidden="true" />
                  <span>Click to Call {config.phoneDisplay}</span>
                </a>
              </div>

              {/* WhatsApp Section (Gated on Management Confirmation) */}
              <div className="border-t border-slate-200 pt-5 space-y-3">
                <h2 className="font-display text-sm font-bold text-[#0F3557]">
                  WhatsApp Enquiry ({config.phoneE164})
                </h2>
                <div>
                  <label
                    htmlFor="whatsapp-preset-topic"
                    className="block text-xs font-medium text-slate-600"
                  >
                    Select preset enquiry message:
                  </label>
                  <select
                    id="whatsapp-preset-topic"
                    value={quickTopic}
                    onChange={(e) => setQuickTopic(e.target.value as EnquiryCategory)}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                  >
                    {(Object.keys(enquiryCategoryLabels) as EnquiryCategory[]).map((key) => (
                      <option key={key} value={key}>
                        {enquiryCategoryLabels[key]}
                      </option>
                    ))}
                  </select>
                </div>
                <WhatsAppActionButton
                  message={whatsappTemplates[quickTopic]}
                  label={`Send ${enquiryCategoryLabels[quickTopic]}`}
                  className="w-full"
                />
              </div>

              {/* Official Email (Rendered ONLY if supplied by management) */}
              {config.officialEmail && (
                <div className="border-t border-slate-200 pt-5">
                  <div className="flex items-start gap-2.5">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" aria-hidden="true" />
                    <div>
                      <h2 className="font-display text-sm font-bold text-[#0F3557]">
                        Official Email
                      </h2>
                      <a
                        href={`mailto:${config.officialEmail}`}
                        className="mt-1 inline-block text-sm font-medium text-[#0F3557] underline underline-offset-2"
                      >
                        {config.officialEmail}
                      </a>
                    </div>
                  </div>
                </div>
              )}

              {/* Opening Hours */}
              <div className="border-t border-slate-200 pt-5">
                <div className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" aria-hidden="true" />
                  <div>
                    <h2 className="font-display text-sm font-bold text-[#0F3557]">
                      Opening Hours
                    </h2>
                    <p className="mt-1 text-sm font-semibold text-slate-900">
                      {config.openingHours.listedLabel}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {config.openingHours.isProvisional
                        ? config.openingHours.note
                        : 'Confirmed by Theolad Hospital management.'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
              <h2 className="font-display text-2xl font-bold text-[#0F3557]">
                Contact Enquiry Form
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Prepare a general enquiry for Theolad Hospital reception. Please avoid submitting
                sensitive medical histories or personal health details through this form.
              </p>

              <form onSubmit={handleContactSubmit} noValidate className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-semibold text-slate-800"
                    >
                      Your Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="e.g. Tunde Balogun"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                    />
                    {formErrors.senderName && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                        <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{formErrors.senderName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-semibold text-slate-800"
                    >
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={senderPhone}
                      onChange={(e) => setSenderPhone(e.target.value)}
                      placeholder="e.g. 0803 000 0000"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 tabular-nums focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                    />
                    {formErrors.senderPhone && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                        <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{formErrors.senderPhone}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block text-sm font-semibold text-slate-800"
                  >
                    Enquiry Subject
                  </label>
                  <select
                    id="contact-topic"
                    value={contactTopic}
                    onChange={(e) => setContactTopic(e.target.value as EnquiryCategory)}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                  >
                    {(Object.keys(enquiryCategoryLabels) as EnquiryCategory[]).map((key) => (
                      <option key={key} value={key}>
                        {enquiryCategoryLabels[key]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-semibold text-slate-800"
                  >
                    Enquiry Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    placeholder="Write your general question regarding hours, directions, or hospital reception enquiries..."
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                  />
                  {formErrors.messageText && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{formErrors.messageText}</span>
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex min-h-[46px] items-center justify-center rounded-lg bg-[#0F3557] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0A2540] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
                >
                  Prepare Contact Enquiry
                </button>
              </form>

              {preparedContactMsg && (
                <div className="mt-6 space-y-4 rounded-xl border border-teal-200 bg-slate-50 p-5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-[#0F3557]">
                      Enquiry Ready
                    </h3>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>
                  </div>

                  <pre className="whitespace-pre-wrap rounded-lg border border-slate-200 bg-white p-3.5 font-sans text-xs leading-relaxed text-slate-700">
                    {preparedContactMsg}
                  </pre>

                  <div className="flex flex-wrap items-start gap-3">
                    <WhatsAppActionButton
                      message={preparedContactMsg}
                      label="Send via WhatsApp"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Google Maps Section */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <HospitalMap heightClass="h-[380px] sm:h-[440px]" />
      </section>
    </div>
  );
}
