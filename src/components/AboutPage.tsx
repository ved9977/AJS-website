import { ArrowRight } from 'lucide-react';
import { JOURNEY_MILESTONES, LEADERSHIP } from '../data/seedData';
import type { PageRoute } from '../types';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="w-full bg-white text-slate-900">
      {/* Header Band */}
      <section className="bg-slate-950 text-white py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7 space-y-4">
            <div className="text-xs font-medium text-slate-400">About ASJ Group</div>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08] text-balance">
              Building Infrastructure. Powering Innovation.
            </h1>
          </div>
          <div className="lg:col-span-5 text-[15px] text-slate-300 leading-relaxed">
            Started in 2021, ASJ Group is a growing, founder-run business bringing together
            practical contracting work and dependable digital services under one name.
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 sm:py-24 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-14">
          <div className="pt-6 border-t border-slate-900 space-y-4">
            <div className="text-xs font-semibold text-slate-500">Our Vision</div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 leading-snug text-balance">
              To grow steadily through honest work, fair pricing, and lasting client relationships.
            </h2>
            <p className="text-[15px] text-slate-600 leading-relaxed">
              We focus on doing every small and medium project properly—whether preparing a plot
              for construction or setting up a website, ERP, or IT support for a local business.
            </p>
          </div>

          <div className="pt-6 border-t border-slate-300 space-y-4">
            <div className="text-xs font-semibold text-slate-500">Our Mission</div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 leading-snug text-balance">
              Complete site work on time and build practical software that helps teams work easier.
            </h2>
            <p className="text-[15px] text-slate-600 leading-relaxed">
              Through ASJ Infraprojects we deliver excavation and earthworks, demolition works,
              road works and site development, and fabrication and welded structures safely. Through
              ASJ Veltriq Technologies Pvt Ltd we equip schools, colleges, and enterprises with reliable
              cloud, ERP, and IT infrastructure.
            </p>
          </div>
        </div>
      </section>

      {/* Founder & Leadership */}
      <section className="py-20 sm:py-24 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-xl mb-12">
            <div className="text-xs font-medium text-slate-500 mb-3">Founder &amp; Leadership</div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Accountable leadership across both divisions.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {LEADERSHIP.map((leader) => (
              <div
                key={leader.name}
                className="bg-white border border-slate-200 p-6 flex flex-col h-full"
              >
                <div className="w-12 h-12 bg-slate-900 text-white font-display font-bold text-sm flex items-center justify-center mb-5 tracking-wider">
                  {leader.initials}
                </div>
                <h3 className="font-display text-lg font-semibold text-slate-900 leading-snug">
                  {leader.name}
                </h3>
                <div className="text-xs font-medium text-sky-800 mt-1">{leader.role}</div>
                {leader.tenure ? (
                  <div className="text-xs text-slate-500 mt-0.5 mb-4">{leader.tenure}</div>
                ) : (
                  <div className="mb-4" />
                )}
                <p className="text-sm text-slate-600 leading-relaxed mt-auto">{leader.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Journey Timeline */}
      <section className="py-20 sm:py-24 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-xl mb-14">
            <div className="text-xs font-medium text-slate-500 mb-3">Our Journey</div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Steady growth across infrastructure and technology.
            </h2>
          </div>

          <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
            {JOURNEY_MILESTONES.map((step) => (
              <div
                key={`${step.year}-${step.title}`}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 py-7 items-baseline"
              >
                <div className="md:col-span-2 font-mono-tabular text-xl font-bold text-slate-900">
                  {step.year}
                </div>
                <div className="md:col-span-4 font-display text-lg font-semibold text-slate-900">
                  {step.title}
                </div>
                <div className="md:col-span-6 text-[15px] text-slate-600 leading-relaxed">
                  {step.detail}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Explore Businesses */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <button
            type="button"
            onClick={() => onNavigate('veltriq')}
            className="text-left p-8 bg-sky-950 text-white hover:bg-sky-900 transition-colors cursor-pointer group"
          >
            <div className="text-xs text-cyan-300 mb-2">Technology Division</div>
            <div className="font-display text-2xl font-bold mb-3">ASJ Veltriq Technologies Pvt Ltd</div>
            <div className="inline-flex items-center gap-2 text-sm font-medium text-cyan-300">
              <span>Explore Technology</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('infra')}
            className="text-left p-8 bg-zinc-900 text-white hover:bg-zinc-800 transition-colors cursor-pointer group"
          >
            <div className="text-xs text-orange-400 mb-2">Infrastructure Division</div>
            <div className="font-display text-2xl font-bold mb-3">ASJ Infraprojects</div>
            <div className="inline-flex items-center gap-2 text-sm font-medium text-orange-400">
              <span>Explore Infrastructure</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </div>
          </button>
        </div>
      </section>
    </div>
  );
}
