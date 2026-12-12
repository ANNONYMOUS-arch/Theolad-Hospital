import {ArrowRight, Info, Phone, Stethoscope, UserRound} from 'lucide-react';
import {Link} from 'react-router-dom';
import {HospitalImage} from '../components/HospitalImage';
import {useHospitalConfig} from '../context/HospitalContext';
import {verifiedTeamMembers} from '../data/teamData';
import {usePageMeta} from '../hooks/usePageMeta';

export function TeamPage() {
  const {config} = useHospitalConfig();

  usePageMeta({
    title: 'Our Medical Team | Theolad Hospital Bariga, Lagos',
    description:
      'Medical team information for Theolad Hospital in Bariga, Lagos. Contact the hospital directly on 0803 301 9689 for confirmed clinician details.',
  });

  const hasVerifiedProfiles = verifiedTeamMembers.length > 0;

  return (
    <div>
      {/* Header */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
          <p className="text-sm font-semibold text-teal-700">Our Medical Team</p>
          <h1 className="mt-2 max-w-3xl font-display text-3xl font-bold tracking-tight text-[#0F3557] sm:text-4xl lg:text-5xl">
            Doctors & Healthcare Professionals
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Verified clinician names, professional designations, qualifications, and biographies are
            published here only after formal approval by Theolad Hospital management.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        {hasVerifiedProfiles ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {verifiedTeamMembers.map((member) => (
              <article
                key={member.id}
                className="overflow-hidden rounded-xl border border-slate-200 bg-white"
              >
                {member.portraitUrl ? (
                  <HospitalImage
                    src={member.portraitUrl}
                    alt={member.portraitAlt ?? `${member.name} — ${member.designation}`}
                    className="h-64 border-b border-slate-200 bg-slate-100"
                  />
                ) : (
                  <div className="flex h-56 items-center justify-center border-b border-slate-200 bg-slate-100 text-slate-400">
                    <UserRound className="h-14 w-14" aria-hidden="true" />
                  </div>
                )}
                <div className="p-6">
                  <h2 className="font-display text-xl font-bold text-[#0F3557]">{member.name}</h2>
                  <p className="mt-1 text-sm font-semibold text-teal-700">{member.designation}</p>
                  <p className="mt-1 text-xs font-medium text-slate-500">{member.qualifications}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{member.biography}</p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="space-y-10">
            {/* Professional Notice */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                <div className="flex items-start gap-3.5 max-w-3xl">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#0F3557]/10 text-[#0F3557]">
                    <Info className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-2.5">
                    <h2 className="font-display text-xl font-bold text-[#0F3557] sm:text-2xl">
                      Medical Team Profiles Available Directly from the Hospital
                    </h2>
                    <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                      Verified profiles for Theolad Hospital’s doctors, nurses, and healthcare
                      professionals have not yet been published online. To protect accuracy and
                      avoid listing unverified names, qualifications, or registrations, please
                      contact the hospital directly to confirm clinician availability and
                      specialties.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <a
                    href={config.telHref}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#0F3557] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0A2540] whitespace-nowrap shrink-0 tabular-nums"
                  >
                    <Phone className="h-4 w-4 text-teal-300" aria-hidden="true" />
                    <span>Call {config.phoneDisplay}</span>
                  </a>
                  <Link
                    to="/patient-information"
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-[#0F3557] transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
                  >
                    <span>Appointment Enquiry</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Publication Format Preview (Clearly labeled as template, no invented doctors) */}
            <div className="space-y-4">
              <div>
                <p className="text-xs font-semibold tracking-wide text-teal-700">
                  Management Directory Structure
                </p>
                <h2 className="mt-1 font-display text-xl font-bold text-[#0F3557]">
                  Clinician Profile Format (Pending Management Submission)
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Once hospital management supplies verified profiles and portraits, each team
                  member appears in the structured format below.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {[1, 2, 3].map((slot) => (
                  <div
                    key={slot}
                    className="overflow-hidden rounded-xl border border-dashed border-slate-300 bg-white/70"
                  >
                    <div className="flex h-44 flex-col items-center justify-center border-b border-slate-200 bg-slate-100/80 px-4 text-center">
                      <Stethoscope
                        className="mb-2 h-8 w-8 text-slate-400"
                        aria-hidden="true"
                      />
                      <span className="text-xs font-medium text-slate-500">
                        Verified Portrait Area
                      </span>
                    </div>
                    <div className="space-y-2 p-6">
                      <p className="font-display text-base font-semibold text-slate-700">
                        Clinician Name (Pending Approval)
                      </p>
                      <p className="text-xs font-medium text-teal-700">
                        Professional Designation · Qualifications
                      </p>
                      <p className="text-xs leading-relaxed text-slate-500">
                        Approved short biography supplied by Theolad Hospital management will be
                        displayed here.
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
