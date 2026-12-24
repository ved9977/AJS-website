import { ArrowRight, MessageCircle, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  IMAGES,
  INFRA_SHOWCASE_MEDIA,
  MACHINERY_FLEET,
  SAFETY_STANDARDS,
  type InfraShowcaseItem,
} from '../data/seedData';
import { buildWhatsAppUrl } from '../lib/validation';
import type {
  EnquiryPrefill,
  GalleryPhoto,
  PageRoute,
  ProjectItem,
  ServiceItem,
} from '../types';
import { MediaFrame } from './MediaFrame';

interface InfrastructureDivisionProps {
  services: ServiceItem[];
  projects: ProjectItem[];
  gallery: GalleryPhoto[];
  onNavigate: (route: PageRoute) => void;
  onSelectProject: (project: ProjectItem) => void;
  onOpenEnquiry: (prefill: EnquiryPrefill) => void;
}

export function InfrastructureDivision({
  services,
  projects,
  onNavigate,
  onSelectProject,
  onOpenEnquiry,
}: InfrastructureDivisionProps) {
  const [phaseFilter, setPhaseFilter] = useState<'all' | 'ongoing' | 'completed'>('all');
  const [showcaseFilter, setShowcaseFilter] = useState<
    'all' | InfraShowcaseItem['category']
  >('all');
  const [activePoster, setActivePoster] = useState<InfraShowcaseItem | null>(null);

  useEffect(() => {
    if (!activePoster) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActivePoster(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activePoster]);

  const visibleShowcase = INFRA_SHOWCASE_MEDIA.filter((item) =>
    showcaseFilter === 'all' ? true : item.category === showcaseFilter,
  );

  const infraServices = services
    .filter((s) => s.division === 'infra' && s.status === 'active')
    .sort((a, b) => a.order - b.order);

  const infraProjects = projects.filter(
    (p) => p.division === 'infra' && (phaseFilter === 'all' ? true : p.phase === phaseFilter),
  );

  return (
    <div className="w-full bg-white text-zinc-900">
      {/* Bold Industrial Hero */}
      <section className="relative bg-zinc-950 text-white overflow-hidden">
        <img
          src={IMAGES.heroInfra}
          alt="ASJ Infraprojects JCB excavator and road roller on site"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/82 to-orange-950/35" />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
          <div className="max-w-2xl space-y-6">
            <div className="text-xs font-medium tracking-wide text-orange-400">
              ASJ Group · Infrastructure Division
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05] text-balance">
              ASJ Infraprojects
            </h1>
            <p className="text-base sm:text-lg text-zinc-200 leading-relaxed max-w-xl">
              Reliable local contracting for excavation and earthworks, demolition works, road works
              and site development, and fabrication and welded structures.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() =>
                  onOpenEnquiry({
                    division: 'infra',
                    enquiryType: 'Project Quotation',
                    subject: 'Quotation request for civil / infrastructure contract',
                  })
                }
                className="px-6 py-3 text-sm font-semibold bg-orange-600 text-white hover:bg-orange-500 transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Request a Quotation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={buildWhatsAppUrl('infra')}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 text-sm font-semibold border border-white/30 text-white hover:bg-white/10 transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Infra Desk</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Inline Division Switcher Bar */}
      <div className="bg-orange-50 border-b border-orange-200/70">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-3 flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2 text-zinc-900 font-medium">
            <span className="text-orange-700">Active Division:</span>
            <span>ASJ Infraprojects</span>
          </div>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="text-zinc-600 hover:text-zinc-900 font-medium transition-colors whitespace-nowrap cursor-pointer"
            >
              ASJ Group Home
            </button>
            <button
              type="button"
              onClick={() => onNavigate('veltriq')}
              className="text-sky-700 hover:text-sky-800 font-semibold transition-colors whitespace-nowrap inline-flex items-center gap-1 cursor-pointer"
            >
              <span>Switch to Veltriq Tech</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Ongoing & Completed Projects */}
      <section className="py-20 sm:py-24 bg-white border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="text-xs font-medium text-orange-700 mb-3">Project Portfolio</div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900">
                Ongoing and completed works.
              </h2>
            </div>

            <div className="inline-flex p-1 bg-zinc-200/80 self-start">
              {(
                [
                  { id: 'all', label: 'All Works' },
                  { id: 'ongoing', label: 'Ongoing' },
                  { id: 'completed', label: 'Completed' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setPhaseFilter(tab.id)}
                  className={`px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    phaseFilter === tab.id
                      ? 'bg-zinc-900 text-white'
                      : 'text-zinc-700 hover:text-zinc-950'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {infraProjects.length === 0 ? (
            <div className="py-12 text-center text-sm text-zinc-500 border border-dashed border-zinc-300">
              No projects match this phase filter.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {infraProjects.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="group text-left flex flex-col h-full cursor-pointer"
                >
                  <div className="aspect-[4/3] w-full mb-4 overflow-hidden">
                    <MediaFrame
                      src={project.imageUrl}
                      alt={project.title}
                      division="infra"
                      className="w-full h-full"
                      imgClassName="transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="text-xs text-zinc-500 mb-2 flex flex-wrap items-center gap-2">
                    <span className="text-orange-700 font-semibold capitalize">
                      {project.phase}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{project.location}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{project.year}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-zinc-900 group-hover:text-orange-700 transition-colors mb-2 leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-sm text-zinc-600 leading-relaxed line-clamp-2 mb-3">
                    {project.summary}
                  </p>
                  <div className="mt-auto text-xs font-semibold text-zinc-900 tabular-nums">
                    {project.metric}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Contracting Services & Expertise */}
      <section className="py-20 sm:py-24 bg-[#f7f7f6] border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14 items-end">
            <div className="lg:col-span-6">
              <div className="text-xs font-medium text-orange-700 mb-3">
                Contracting Services &amp; Expertise
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 text-balance">
                Practical site work done properly and on time.
              </h2>
            </div>
            <div className="lg:col-span-6 text-[15px] text-zinc-600 leading-relaxed max-w-xl lg:justify-self-end">
              From plot excavation, demolition clearing, and road leveling to custom steel
              fabrication and welding, our small team supervises every job directly.
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">
            {infraServices.map((srv, idx) => (
              <div
                key={srv.id}
                className="flex flex-col pt-6 border-t border-zinc-300 h-full"
              >
                <div className="font-mono-tabular text-xs font-medium text-orange-600 mb-3">
                  {String(idx + 1).padStart(2, '0')}.
                </div>
                <h3 className="font-display text-2xl font-bold text-zinc-900 mb-3 leading-snug">
                  {srv.title}
                </h3>
                <p className="text-[15px] text-zinc-600 leading-relaxed mb-5">{srv.summary}</p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-zinc-700 mb-6">
                  {srv.capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2">
                      <span className="text-orange-600 font-bold" aria-hidden="true">
                        –
                      </span>
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
                {srv.metricLabel && (
                  <div className="mt-auto pt-3 border-t border-zinc-200/80 text-xs font-semibold text-zinc-900 tabular-nums">
                    {srv.metricLabel}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Machinery & Equipment Fleet */}
      <section className="py-20 sm:py-24 bg-white border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-5 flex flex-col">
              <div className="text-xs font-medium text-orange-700 mb-3">
                Machinery &amp; Tools
              </div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-zinc-900 mb-4 text-balance">
                Practical equipment for everyday site work.
              </h2>
              <p className="text-sm text-zinc-600 leading-relaxed mb-6">
                We bring the right machines and skilled operators for plot digging, breaking, soil
                leveling, road rolling, and steel welding—without unnecessary overhead.
              </p>
              <div className="mt-auto aspect-[4/3] lg:aspect-auto lg:flex-1 overflow-hidden">
                <MediaFrame
                  src={IMAGES.infraMachinery}
                  alt="ASJ Infraprojects excavator loading soil on site"
                  division="infra"
                  className="w-full h-full"
                />
              </div>
            </div>

            <div className="lg:col-span-7 overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b-2 border-zinc-900 text-xs font-semibold text-zinc-900">
                    <th className="py-3 pr-4">Equipment Class</th>
                    <th className="py-3 px-4 text-right">Units</th>
                    <th className="py-3 px-4">Primary Application</th>
                    <th className="py-3 pl-4 text-right">Availability</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 text-sm">
                  {MACHINERY_FLEET.map((row) => (
                    <tr key={row.asset} className="hover:bg-zinc-50 transition-colors">
                      <td className="py-3.5 pr-4 font-medium text-zinc-900">{row.asset}</td>
                      <td className="py-3.5 px-4 text-right font-mono-tabular text-zinc-900">
                        {row.units}
                      </td>
                      <td className="py-3.5 px-4 text-zinc-600">{row.deployment}</td>
                      <td className="py-3.5 pl-4 text-right text-xs font-medium text-zinc-700 whitespace-nowrap">
                        {row.status}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Branded Work & Service Showcase (User-Provided Posters) */}
      <section className="py-20 sm:py-24 bg-[#f7f7f6] border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-xl">
              <div className="text-xs font-medium text-orange-700 mb-3">
                Work &amp; Capability Showcase
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 text-balance">
                Bitumen, Trimix, and complete road development.
              </h2>
            </div>

            <div className="flex flex-wrap p-1 bg-zinc-200/80 self-start">
              {(
                [
                  { id: 'all', label: 'All (5)' },
                  { id: 'Bitumen & Asphalt', label: 'Bitumen & Asphalt' },
                  { id: 'Trimix & Concrete', label: 'Trimix & Concrete' },
                  { id: 'Site Development', label: 'Site Development' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setShowcaseFilter(tab.id)}
                  className={`px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    showcaseFilter === tab.id
                      ? 'bg-zinc-900 text-white'
                      : 'text-zinc-700 hover:text-zinc-950'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {visibleShowcase.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActivePoster(item)}
                className="group text-left flex flex-col h-full bg-white border border-zinc-200 hover:border-orange-500 transition-colors cursor-pointer"
              >
                <div className="w-full aspect-[4/5] bg-zinc-950 flex items-center justify-center overflow-hidden border-b border-zinc-100">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <div className="text-xs font-semibold text-orange-700 mb-1.5">
                    {item.category}
                  </div>
                  <h3 className="font-display text-lg font-bold text-zinc-900 group-hover:text-orange-700 transition-colors mb-1.5 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-zinc-600 leading-relaxed line-clamp-2 mt-auto">
                    {item.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Quality & Safety Standards */}
      <section className="py-20 sm:py-24 bg-zinc-900 text-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-xl mb-14">
            <div className="text-xs font-medium text-orange-400 mb-3">
              Work Quality &amp; Site Safety
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-balance">
              Simple, honest standards on every job we take up.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {SAFETY_STANDARDS.map((std) => (
              <div key={std.code} className="pt-6 border-t border-zinc-700 space-y-3">
                <div className="font-mono-tabular text-xs font-semibold text-orange-400">
                  {std.code}
                </div>
                <h3 className="font-display text-lg font-bold text-white">{std.title}</h3>
                <p className="text-sm text-zinc-300 leading-relaxed">{std.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Band */}
      <section className="py-16 sm:py-20 bg-orange-600 text-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
              Need an honest estimate for your site or welding work?
            </h2>
            <p className="text-sm text-orange-50/95">
              Send your requirement directly to our ASJ Infraprojects team for a quick quote and
              site visit.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              onOpenEnquiry({
                division: 'infra',
                enquiryType: 'Project Quotation',
              })
            }
            className="px-6 py-3 text-sm font-semibold bg-zinc-950 text-white hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Request a Quotation
          </button>
        </div>
      </section>

      {/* Lightbox Modal for Work Showcase Posters */}
      {activePoster && (
        <div
          className="fixed inset-0 z-50 bg-zinc-950/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActivePoster(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="infra-poster-lightbox-title"
        >
          <button
            type="button"
            onClick={() => setActivePoster(null)}
            aria-label="Close showcase preview"
            className="absolute top-5 right-5 w-11 h-11 bg-zinc-800 text-white hover:bg-zinc-700 flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div
            className="max-w-4xl w-full bg-white shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="md:w-3/5 bg-zinc-950 flex items-center justify-center p-2 max-h-[60vh] md:max-h-[85vh]">
              <img
                src={activePoster.imageUrl}
                alt={activePoster.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain max-h-[58vh] md:max-h-[82vh]"
              />
            </div>
            <div className="md:w-2/5 p-6 sm:p-8 flex flex-col justify-between gap-6 overflow-y-auto">
              <div className="space-y-3">
                <div className="text-xs font-semibold text-orange-700">
                  ASJ Infraprojects · {activePoster.category}
                </div>
                <h3
                  id="infra-poster-lightbox-title"
                  className="font-display text-2xl font-bold text-zinc-900 leading-tight"
                >
                  {activePoster.title}
                </h3>
                <p className="text-sm text-zinc-600 leading-relaxed">{activePoster.caption}</p>
              </div>
              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => {
                    const chosen = activePoster;
                    setActivePoster(null);
                    onOpenEnquiry({
                      division: 'infra',
                      enquiryType: 'Project Quotation',
                      subject: `Quotation: ${chosen.title}`,
                      message: `I would like a quotation for ${chosen.title} (${chosen.category}).`,
                    });
                  }}
                  className="w-full py-3 text-sm font-semibold bg-orange-600 text-white hover:bg-orange-700 transition-colors cursor-pointer"
                >
                  Request a Quotation
                </button>
                <a
                  href={buildWhatsAppUrl(
                    'infra',
                    `Hello ASJ Infraprojects, I would like a quotation for ${activePoster.title}.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 text-sm font-medium text-zinc-700 border border-zinc-300 hover:bg-zinc-50 flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Ask on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
