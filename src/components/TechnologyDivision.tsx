import { ArrowRight, MessageCircle, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  IMAGES,
  VELTRIQ_SHOWCASE_MEDIA,
  type ShowcaseMediaItem,
} from '../data/seedData';
import { buildWhatsAppUrl } from '../lib/validation';
import type { EnquiryPrefill, PageRoute, ProjectItem, ServiceItem } from '../types';
import { MediaFrame } from './MediaFrame';

interface TechnologyDivisionProps {
  services: ServiceItem[];
  projects: ProjectItem[];
  onNavigate: (route: PageRoute) => void;
  onSelectProject: (project: ProjectItem) => void;
  onOpenEnquiry: (prefill: EnquiryPrefill) => void;
}

export function TechnologyDivision({
  services,
  projects,
  onNavigate,
  onSelectProject,
  onOpenEnquiry,
}: TechnologyDivisionProps) {
  const [showcaseFilter, setShowcaseFilter] = useState<
    'all' | ShowcaseMediaItem['category']
  >('all');
  const [activePoster, setActivePoster] = useState<ShowcaseMediaItem | null>(null);

  useEffect(() => {
    if (!activePoster) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePoster(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activePoster]);

  const visibleShowcase = VELTRIQ_SHOWCASE_MEDIA.filter((item) =>
    showcaseFilter === 'all' ? true : item.category === showcaseFilter,
  );

  const techServices = services
    .filter((s) => s.division === 'veltriq' && s.status === 'active')
    .sort((a, b) => a.order - b.order);

  const techProjects = projects.filter((p) => p.division === 'veltriq');

  return (
    <div className="w-full bg-white text-slate-900">
      {/* Hero */}
      <section className="relative bg-slate-950 text-white overflow-hidden">
        <img
          src={IMAGES.heroVeltriq}
          alt="ASJ Veltriq Technologies Pvt Ltd office team"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-sky-950/88 to-cyan-950/45" />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
          <div className="max-w-2xl space-y-6">
            <div className="text-xs font-medium tracking-wide text-cyan-300">
              ASJ Group · Technology Division
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.06] text-balance">
              ASJ Veltriq Technologies Pvt Ltd
            </h1>
            <p className="text-base sm:text-lg text-sky-100/90 leading-relaxed max-w-xl">
              Practical websites, school and college ERP software, cloud setup, and friendly IT
              support built for growing businesses and local institutes.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() =>
                  onOpenEnquiry({
                    division: 'veltriq',
                    enquiryType: 'Software Demo',
                    subject: 'Request for ASJ Veltriq Product Demo',
                  })
                }
                className="px-6 py-3 text-sm font-semibold bg-cyan-400 text-slate-950 hover:bg-cyan-300 transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Request a Demo</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={buildWhatsAppUrl('veltriq')}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 text-sm font-semibold border border-white/30 text-white hover:bg-white/10 transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Tech Desk</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Inline Division Switcher Bar */}
      <div className="bg-sky-50 border-b border-sky-100">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-3 flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2 text-sky-950 font-medium">
            <span className="text-sky-700">Active Division:</span>
            <span>ASJ Veltriq Technologies Pvt Ltd</span>
          </div>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="text-slate-600 hover:text-slate-900 font-medium transition-colors whitespace-nowrap cursor-pointer"
            >
              ASJ Group Home
            </button>
            <button
              type="button"
              onClick={() => onNavigate('infra')}
              className="text-orange-700 hover:text-orange-800 font-semibold transition-colors whitespace-nowrap inline-flex items-center gap-1 cursor-pointer"
            >
              <span>Switch to Infraprojects</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Capabilities & Services */}
      <section className="py-20 sm:py-24 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14 items-end">
            <div className="lg:col-span-6">
              <div className="text-xs font-medium text-sky-700 mb-3">Technology Capabilities</div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
                Simple, dependable software and IT services.
              </h2>
            </div>
            <div className="lg:col-span-6 text-[15px] text-slate-600 leading-relaxed max-w-xl lg:justify-self-end">
              Clear pricing, direct developer support, and practical tools that fit the way your
              team already works.
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
            {techServices.map((srv, idx) => (
              <div
                key={srv.id}
                className="flex flex-col pt-6 border-t border-slate-200 h-full"
              >
                <div className="font-mono-tabular text-xs font-medium text-sky-700 mb-3">
                  {String(idx + 1).padStart(2, '0')}.
                </div>
                <h3 className="font-display text-xl font-semibold text-slate-900 mb-3 leading-snug">
                  {srv.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-5">{srv.summary}</p>
                <ul className="space-y-1.5 text-sm text-slate-700 mb-6">
                  {srv.capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2">
                      <span className="text-sky-600 mt-1 text-xs" aria-hidden="true">
                        –
                      </span>
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
                {srv.metricLabel && (
                  <div className="mt-auto pt-3 border-t border-slate-100 text-xs font-semibold text-sky-800 tabular-nums">
                    {srv.metricLabel}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-20 sm:py-24 bg-[#f4f8fc] border-b border-sky-100">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <div className="text-xs font-medium text-sky-700 mb-3">Technology Portfolio</div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900">
                Recent digital deployments.
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {techProjects.map((project) => (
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
                    division="veltriq"
                    className="w-full h-full"
                    imgClassName="transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="text-xs text-slate-500 mb-2 flex flex-wrap items-center gap-2">
                  <span className="text-sky-700 font-medium">{project.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="capitalize">{project.phase}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{project.year}</span>
                </div>
                <h3 className="font-display text-lg font-semibold text-slate-900 group-hover:text-sky-800 transition-colors mb-2 leading-snug">
                  {project.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed line-clamp-2 mb-3">
                  {project.summary}
                </p>
                <div className="mt-auto text-xs font-semibold text-slate-900 tabular-nums">
                  {project.metric}
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions & Visual Showcase (User-Provided Branded Posters) */}
      <section className="py-20 sm:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-xl">
              <div className="text-xs font-medium text-sky-700 mb-3">
                Solutions Showcase
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
                Software, AI, cloud, and managed IT offerings.
              </h2>
            </div>

            <div className="flex flex-wrap p-1 bg-sky-50 border border-sky-100 self-start">
              {(
                [
                  { id: 'all', label: `All (${VELTRIQ_SHOWCASE_MEDIA.length})` },
                  { id: 'AI & Automation', label: 'AI & Automation' },
                  { id: 'ERP & CRM', label: 'ERP & CRM' },
                  { id: 'Web & Cloud', label: 'Web & Cloud' },
                  { id: 'Managed IT', label: 'Managed IT' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setShowcaseFilter(tab.id)}
                  className={`px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    showcaseFilter === tab.id
                      ? 'bg-sky-700 text-white'
                      : 'text-slate-600 hover:text-sky-900'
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
                className="group text-left flex flex-col h-full bg-white border border-slate-200 hover:border-sky-400 transition-colors cursor-pointer"
              >
                <div className="w-full aspect-square bg-slate-50 flex items-center justify-center overflow-hidden border-b border-slate-100">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <div className="text-xs font-medium text-sky-700 mb-1.5">
                    {item.category}
                  </div>
                  <h3 className="font-display text-lg font-semibold text-slate-900 group-hover:text-sky-800 transition-colors mb-1.5 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed line-clamp-2 mt-auto">
                    {item.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Conversion Band */}
      <section className="py-16 sm:py-20 bg-sky-950 text-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
              Schedule a tailored software or ERP demonstration.
            </h2>
            <p className="text-sm text-sky-200/90">
              Your enquiry routes straight to the ASJ Veltriq Solutions Desk for scoping and demo
              scheduling.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              onOpenEnquiry({
                division: 'veltriq',
                enquiryType: 'Software Demo',
              })
            }
            className="px-6 py-3 text-sm font-semibold bg-cyan-400 text-slate-950 hover:bg-cyan-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Request a Demo
          </button>
        </div>
      </section>

      {/* Lightbox Modal for Solution Posters */}
      {activePoster && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActivePoster(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="poster-lightbox-title"
        >
          <button
            type="button"
            onClick={() => setActivePoster(null)}
            aria-label="Close solution preview"
            className="absolute top-5 right-5 w-11 h-11 bg-slate-800 text-white hover:bg-slate-700 flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div
            className="max-w-4xl w-full bg-white shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="md:w-3/5 bg-slate-50 flex items-center justify-center p-2 max-h-[60vh] md:max-h-[85vh]">
              <img
                src={activePoster.imageUrl}
                alt={activePoster.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain max-h-[58vh] md:max-h-[82vh]"
              />
            </div>
            <div className="md:w-2/5 p-6 sm:p-8 flex flex-col justify-between gap-6 overflow-y-auto">
              <div className="space-y-3">
                <div className="text-xs font-medium text-sky-700">
                  ASJ Veltriq Technologies Pvt Ltd · {activePoster.category}
                </div>
                <h3
                  id="poster-lightbox-title"
                  className="font-display text-2xl font-bold text-slate-900 leading-tight"
                >
                  {activePoster.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {activePoster.caption}
                </p>
              </div>
              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => {
                    const chosen = activePoster;
                    setActivePoster(null);
                    onOpenEnquiry({
                      division: 'veltriq',
                      enquiryType: 'Software Demo',
                      subject: `Enquiry: ${chosen.title}`,
                      message: `I would like a demo or quotation for ${chosen.title} (${chosen.category}).`,
                    });
                  }}
                  className="w-full py-3 text-sm font-semibold bg-sky-700 text-white hover:bg-sky-800 transition-colors cursor-pointer"
                >
                  Request This Solution
                </button>
                <a
                  href={buildWhatsAppUrl(
                    'veltriq',
                    `Hello ASJ Veltriq Technologies Pvt Ltd, I am interested in ${activePoster.title}.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 text-sm font-medium text-slate-700 border border-slate-300 hover:bg-slate-50 flex items-center justify-center gap-2 transition-colors"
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
