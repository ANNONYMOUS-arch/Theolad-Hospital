import React, {useEffect, useState} from 'react';
import {CheckCircle2, RotateCcw, X} from 'lucide-react';
import {useHospitalConfig} from '../context/HospitalContext';

export function ManagementReviewModal() {
  const {
    config,
    isReviewModalOpen,
    setReviewModalOpen,
    updateAddress,
    setWhatsappConfirmed,
    setHoursConfirmed,
    setOfficialEmail,
    resetDefaults,
  } = useHospitalConfig();

  const [streetInput, setStreetInput] = useState(config.address.street);
  const [emailInput, setEmailInput] = useState(config.officialEmail ?? '');
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    setStreetInput(config.address.street);
    setEmailInput(config.officialEmail ?? '');
  }, [config.address.street, config.officialEmail, isReviewModalOpen]);

  if (!isReviewModalOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateAddress(streetInput);
    setOfficialEmail(emailInput || null);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="management-review-title"
    >
      <div className="w-full max-w-lg rounded-xl border border-slate-200 bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <h2
              id="management-review-title"
              className="font-display text-lg font-bold text-[#0F3557]"
            >
              Hospital Management Review Settings
            </h2>
            <p className="text-xs text-slate-600">
              Pre-publication checklist for verifying directory details before launch.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setReviewModalOpen(false)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
            aria-label="Close management review dialog"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSave} className="space-y-5 px-6 py-5">
          <div>
            <label
              htmlFor="mgmt-street-address"
              className="block text-sm font-semibold text-slate-800"
            >
              Confirmed Street Address (Bariga, Lagos 102216)
            </label>
            <p className="mt-0.5 text-xs text-slate-500">
              Public records show conflicting addresses; confirm or update the street line here.
            </p>
            <input
              id="mgmt-street-address"
              type="text"
              value={streetInput}
              onChange={(e) => setStreetInput(e.target.value)}
              className="mt-2 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
            />
          </div>

          <div>
            <label
              htmlFor="mgmt-official-email"
              className="block text-sm font-semibold text-slate-800"
            >
              Official Hospital Email (Optional)
            </label>
            <p className="mt-0.5 text-xs text-slate-500">
              Leave blank if no official hospital email address should be published.
            </p>
            <input
              id="mgmt-official-email"
              type="email"
              value={emailInput}
              placeholder="Not supplied"
              onChange={(e) => setEmailInput(e.target.value)}
              className="mt-2 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
            />
          </div>

          <div className="space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
            <label className="flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                checked={config.whatsappConfirmed}
                onChange={(e) => setWhatsappConfirmed(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-slate-300 text-teal-600 focus:ring-teal-600"
              />
              <span className="text-sm text-slate-700">
                <strong className="font-semibold text-slate-900">
                  Confirm WhatsApp Registration (+2348033019689)
                </strong>
                <span className="block text-xs text-slate-500">
                  Activates direct WhatsApp links across the website and enquiry forms.
                </span>
              </span>
            </label>

            <label className="flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                checked={!config.openingHours.isProvisional}
                onChange={(e) => setHoursConfirmed(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-slate-300 text-teal-600 focus:ring-teal-600"
              />
              <span className="text-sm text-slate-700">
                <strong className="font-semibold text-slate-900">
                  Confirm 24-Hour Operating Schedule
                </strong>
                <span className="block text-xs text-slate-500">
                  Removes the provisional notice from the 24-hour operating hours display.
                </span>
              </span>
            </label>
          </div>

          {savedNotice && (
            <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-medium text-emerald-800">
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Preview settings updated for this browser session.</span>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
            <button
              type="button"
              onClick={resetDefaults}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset Defaults</span>
            </button>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setReviewModalOpen(false)}
                className="min-h-[40px] rounded-lg px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100"
              >
                Close
              </button>
              <button
                type="submit"
                className="min-h-[40px] rounded-lg bg-[#0F3557] px-5 py-2 text-sm font-semibold text-white hover:bg-[#0A2540]"
              >
                Save Preview Changes
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
