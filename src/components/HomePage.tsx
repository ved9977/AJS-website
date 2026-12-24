import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { CORE_VALUES, IMAGES } from '../data/seedData';
import type { EnquiryPrefill, PageRoute, ProjectItem } from '../types';
import { MediaFrame } from './MediaFrame';

interface HomePageProps {
  projects: ProjectItem[];
  onNavigate: (route: PageRoute) => void;
  onSelectProject: (project: ProjectItem) => void;
  onOpenEnquiry: (prefill: EnquiryPrefill) => void;
}

export function HomePage({
  projects,
  onNavigate,
  onSelectProject,
  onOpenEnquiry,
}: HomePageProps) {
  const [hoveredSide, setHoveredSide] = useState<'none' | 'veltriq' | 'infra'>('none');
  const [projectFilter, setProjectFilter] = useState<'all' | 'veltriq' | 'infra'>('all');

  const visibleProjects = projects
    .filter((p) => (projectFilter === 'all' ? true : p.division === projectFilter))
    .slice(0, 6);

  return (
    <div className="w-full">
      {/* 1. Full-Screen Split Gateway Hero */}
      <section
        aria-label="ASJ Group Business Divisions"
        className="relative w-full min-h-[calc(100svh-4rem)] lg:h-[calc(100svh-4rem)] lg:min-h-[600px] lg:max-h-[880px] flex flex-col lg:flex-row overflow-hidden bg-slate-950"
        onMouseLeave={() => setHoveredSide('none')}
      >
        {/* Left Side: ASJ Veltriq Technologies */}
        <button
          type="button"
          onClick={() => onNavigate('veltriq')}
          onMouseEnter={() => setHoveredSide('veltriq')}
          onFocus={() => setHoveredSide('veltriq')}
          onBlur={() => setHoveredSide('none')}
          style={{
            flexGrow: hoveredSide === 'veltriq' ? 1.38 : hoveredSide === 'infra' ? 0.72 : 1,
          }}
          className="split-panel relative flex-1 min-h-[340px] lg:min-h-0 flex flex-col justify-end text-left p-8 sm:p-12 lg:p-14 lg:pr-24 overflow-hidden cursor-pointer focus-visible:outline-offset-[-4px] focus-visible:outline-sky-400"
        >
          <img
            src={IMAGES.heroVeltriq}
            alt="ASJ Veltriq Technologies cloud engineering atrium"
            referrerPolicy="no-referrer"
            className="split-panel-img absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-sky-950/60 to-slate-950/35" />

          <div className="relative z-10 max-w-md space-y-4">
            <div className="text-xs font-medium tracking-wide text-cyan-300">
              Technology Division
            </div>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-[1.08] text-balance">
              ASJ Veltriq Technologies
            </h1>
            <p className="text-sm sm:text-[15px] text-slate-200 leading-relaxed max-w-sm">
              Enterprise software, school and college ERP, cloud computing, IT networking, and
              digital transformation.
            </p>
            <div className="pt-2 inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 border-b border-cyan-300/60 pb-1">
              <span>Explore Technology</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>
        </button>

        {/* Crisp centre hairline divider */}
        <div className="hidden lg:block w-px bg-white/25 z-20 shrink-0" aria-hidden="true" />
        <div className="lg:hidden h-px w-full bg-white/25 z-20 shrink-0" aria-hidden="true" />

        {/* Right Side: ASJ Infraprojects */}
        <button
          type="button"
          onClick={() => onNavigate('infra')}
          onMouseEnter={() => setHoveredSide('infra')}
          onFocus={() => setHoveredSide('infra')}
          onBlur={() => setHoveredSide('none')}
          style={{
            flexGrow: hoveredSide === 'infra' ? 1.38 : hoveredSide === 'veltriq' ? 0.72 : 1,
          }}
          className="split-panel relative flex-1 min-h-[340px] lg:min-h-0 flex flex-col justify-end lg:items-end lg:text-right text-left p-8 sm:p-12 lg:p-14 lg:pl-24 overflow-hidden cursor-pointer focus-visible:outline-offset-[-4px] focus-visible:outline-orange-400"
        >
          <img
            src={IMAGES.heroInfra}
            alt="ASJ Infraprojects active building and site development work"
            referrerPolicy="no-referrer"
            className="split-panel-img absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/92 via-zinc-900/55 to-zinc-950/35" />

          <div className="relative z-10 max-w-md space-y-4 lg:flex lg:flex-col lg:items-end">
            <div className="text-xs font-medium tracking-wide text-orange-400">
              Infrastructure Division
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-[1.08] text-balance">
              ASJ Infraprojects
            </h2>
            <p className="text-sm sm:text-[15px] text-zinc-200 leading-relaxed max-w-sm">
              Excavation and earthworks, demolition works, road works and site development,
              fabrication and welded structures.
            </p>
            <div className="pt-2 inline-flex items-center gap-2 text-sm font-semibold text-orange-400 border-b border-orange-400/60 pb-1">
              <span>Explore Infrastructure</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>
        </button>

        {/* Centre ASJ Group Brand Emblem & Tagline */}
        <div className="pointer-events-none lg:absolute lg:inset-0 flex items-center justify-center z-30 py-6 lg:py-0 bg-slate-950 lg:bg-transparent order-first lg:order-none">
          <div className="bg-white/95 backdrop-blur-md border border-slate-200/80 px-7 py-5 text-center shadow-2xl max-w-[300px]">
            <div className="relative w-[176px] h-[72px] mx-auto overflow-hidden flex items-center justify-center mb-2.5">
              <img
                src={IMAGES.logo}
                alt="ASJ Group"
                referrerPolicy="no-referrer"
                className="w-[166%] max-w-none shrink-0 mix-blend-multiply pointer-events-none select-none"
              />
            </div>
            <p className="text-xs font-medium text-slate-700 leading-snug text-balance">
              Building Infrastructure. Powering Innovation.
            </p>
          </div>
        </div>
      </section>

      {/* 2. About ASJ Group */}
      <section className="bg-white py-20 sm:py-24 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <div className="text-xs font-medium text-slate-500 mb-3">About ASJ Group</div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 leading-[1.12] text-balance">
                Focused local businesses under one trusted name.
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-5 text-[15px] text-slate-600 leading-relaxed max-w-2xl">
              <p>
                ASJ Group is a growing, founder-led business serving local organizations, property
                owners, and schools. Each division focuses on what it does best—practical software
                solutions and dependable on-site contracting work.
              </p>
              <p>
                Whether you need a business website, ERP/CRM system, plot excavation, demolition,
                road work, or welded steel fabrication, you work directly with our team from first
                call to handover.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="text-sm font-semibold text-slate-900 border-b border-slate-900 pb-0.5 inline-flex items-center gap-1.5 hover:text-sky-800 hover:border-sky-800 transition-colors cursor-pointer"
                >
                  <span>Read About Our Team</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Our Core Values */}
      <section className="bg-slate-50 py-20 sm:py-24 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-xl mb-12">
            <div className="text-xs font-medium text-slate-500 mb-3">Our Core Values</div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 text-balance">
              Standards that govern every site and every system we deliver.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-10">
            {CORE_VALUES.map((value) => (
              <div key={value.index} className="pt-6 border-t border-slate-300 space-y-3">
                <div className="font-mono-tabular text-xs font-medium text-slate-500">
                  {value.index}.
                </div>
                <h3 className="font-display text-lg font-semibold text-slate-900">
                  {value.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Featured Projects (Interactive Portfolio Filter) */}
      <section className="bg-white py-20 sm:py-24 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="text-xs font-medium text-slate-500 mb-3">Featured Projects</div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 text-balance">
                Selected mandates across both divisions.
              </h2>
            </div>

            <div className="inline-flex items-center p-1 bg-slate-100 self-start">
              {(
                [
                  { id: 'all', label: 'All Projects' },
                  { id: 'veltriq', label: 'Technology' },
                  { id: 'infra', label: 'Infrastructure' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setProjectFilter(tab.id)}
                  className={`px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    projectFilter === tab.id
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {visibleProjects.map((project) => {
              const isTech = project.division === 'veltriq';
              return (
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
                      division={project.division}
                      className="w-full h-full"
                      imgClassName="transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-2">
                    <span className={isTech ? 'text-sky-700 font-medium' : 'text-orange-700 font-medium'}>
                      {isTech ? 'Veltriq Tech' : 'Infraprojects'}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{project.location}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{project.year}</span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-slate-900 group-hover:underline underline-offset-4 mb-2 leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed line-clamp-2 mb-3">
                    {project.summary}
                  </p>
                  <div className="mt-auto pt-2 text-xs font-medium text-slate-800 tabular-nums">
                    {project.metric}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Work With Us */}
      <section className="bg-slate-900 text-white py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="text-xs font-medium text-slate-400">Work With Us</div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight leading-[1.12] text-balance">
              Partner with an execution-focused corporate group.
            </h2>
            <p className="text-[15px] text-slate-300 leading-relaxed max-w-xl">
              Whether you are planning an institutional ERP rollout, a commercial construction
              tender, or your next career move in engineering or software, our team responds through
              dedicated division desks.
            </p>
          </div>
          <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
            <button
              type="button"
              onClick={() => onOpenEnquiry({ division: 'group', enquiryType: 'General Enquiry' })}
              className="px-6 py-3 text-sm font-semibold bg-white text-slate-900 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Submit an Enquiry
            </button>
            <button
              type="button"
              onClick={() => onNavigate('careers')}
              className="px-6 py-3 text-sm font-semibold border border-white/30 text-white hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              View Open Positions
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
