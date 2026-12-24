import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import type { EnquiryPrefill, GroupDivisionKey, JobOpening } from '../types';

interface CareersPageProps {
  jobs: JobOpening[];
  onApply: (prefill: EnquiryPrefill) => void;
}

export function CareersPage({ jobs, onApply }: CareersPageProps) {
  const [divisionFilter, setDivisionFilter] = useState<'all' | GroupDivisionKey>('all');

  const openJobs = jobs.filter(
    (job) =>
      job.status === 'open' &&
      (divisionFilter === 'all' ? true : job.division === divisionFilter),
  );

  const getDivisionName = (d: GroupDivisionKey) =>
    d === 'veltriq'
      ? 'ASJ Veltriq Technologies Pvt Ltd'
      : d === 'infra'
        ? 'ASJ Infraprojects'
        : 'ASJ Group Corporate';

  return (
    <div className="w-full bg-white text-slate-900">
      <section className="bg-slate-950 text-white py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-4">
            <div className="text-xs font-medium text-slate-400">Careers at ASJ Group</div>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08] text-balance">
              Build real systems and lasting structures with us.
            </h1>
          </div>
          <div className="lg:col-span-5 text-[15px] text-slate-300 leading-relaxed">
            We hire civil engineers, site supervisors, quantity surveyors, software architects, and
            cloud engineers who take pride in measurable delivery.
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Current Openings
              </h2>
              <p className="text-sm text-slate-500 mt-1 tabular-nums">
                {openJobs.length} open {openJobs.length === 1 ? 'role' : 'roles'} matching filter
              </p>
            </div>

            <div className="inline-flex flex-wrap p-1 bg-slate-100 self-start">
              {(
                [
                  { id: 'all', label: 'All Divisions' },
                  { id: 'veltriq', label: 'Veltriq Tech' },
                  { id: 'infra', label: 'Infraprojects' },
                  { id: 'group', label: 'Group' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setDivisionFilter(tab.id)}
                  className={`px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    divisionFilter === tab.id
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {openJobs.length === 0 ? (
            <div className="py-16 text-center border border-dashed border-slate-300 text-sm text-slate-500">
              No open roles in this division right now. You can still submit a general application.
            </div>
          ) : (
            <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
              {openJobs.map((job) => (
                <div
                  key={job.id}
                  className="py-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
                >
                  <div className="lg:col-span-5 space-y-1.5">
                    <div className="text-xs text-slate-500 flex flex-wrap items-center gap-2">
                      <span
                        className={
                          job.division === 'veltriq'
                            ? 'text-sky-700 font-semibold'
                            : job.division === 'infra'
                              ? 'text-orange-700 font-semibold'
                              : 'text-slate-700 font-semibold'
                        }
                      >
                        {getDivisionName(job.division)}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{job.department}</span>
                    </div>
                    <h3 className="font-display text-xl font-semibold text-slate-900">
                      {job.title}
                    </h3>
                    <div className="text-xs text-slate-600 flex flex-wrap items-center gap-2 pt-0.5">
                      <span>{job.location}</span>
                      <span aria-hidden="true">·</span>
                      <span>{job.workMode}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{job.experience}</span>
                    </div>
                  </div>

                  <p className="lg:col-span-5 text-sm text-slate-600 leading-relaxed">
                    {job.summary}
                  </p>

                  <div className="lg:col-span-2 flex lg:justify-end">
                    <button
                      type="button"
                      onClick={() =>
                        onApply({
                          division: job.division,
                          enquiryType: 'Career Application',
                          subject: `Application: ${job.title}`,
                          message: `I am interested in applying for the ${job.title} position (${job.location}) at ${getDivisionName(job.division)}. Please share the next steps for submitting my resume.`,
                        })
                      }
                      className="px-4 py-2.5 text-xs font-semibold bg-slate-900 text-white hover:bg-slate-800 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Apply Now</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
