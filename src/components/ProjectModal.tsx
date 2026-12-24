import { ArrowUpRight, MessageCircle, X } from 'lucide-react';
import { useEffect } from 'react';
import type { EnquiryPrefill, ProjectItem } from '../types';
import { buildWhatsAppUrl } from '../lib/validation';
import { MediaFrame } from './MediaFrame';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onEnquire: (prefill: EnquiryPrefill) => void;
}

export function ProjectModal({ project, onClose, onEnquire }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;

  const isTech = project.division === 'veltriq';
  const divisionLabel = isTech ? 'ASJ Veltriq Technologies Pvt Ltd' : 'ASJ Infraprojects';
  const accentBtn = isTech
    ? 'bg-sky-700 hover:bg-sky-800 text-white'
    : 'bg-orange-600 hover:bg-orange-700 text-white';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div
        className="relative w-full max-w-2xl bg-white max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-64 sm:h-72 w-full">
          <MediaFrame
            src={project.imageUrl}
            alt={project.title}
            division={project.division}
            className="w-full h-full"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute top-4 right-4 w-10 h-10 bg-slate-950/70 hover:bg-slate-950 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="absolute bottom-5 left-6 right-6 text-white">
            <div className="text-xs font-medium tracking-wide opacity-90 mb-1.5 flex flex-wrap items-center gap-2">
              <span>{divisionLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{project.category}</span>
              <span aria-hidden="true">·</span>
              <span className="capitalize">{project.phase}</span>
            </div>
            <h2 id="project-modal-title" className="font-display text-2xl sm:text-3xl font-semibold text-balance leading-tight">
              {project.title}
            </h2>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-6 border-b border-slate-200 text-sm">
            <div>
              <div className="text-xs text-slate-500 mb-1">Client</div>
              <div className="font-medium text-slate-900">{project.client}</div>
            </div>
            <div>
              <div className="text-xs text-slate-500 mb-1">Location</div>
              <div className="font-medium text-slate-900">{project.location}</div>
            </div>
            <div>
              <div className="text-xs text-slate-500 mb-1">Delivery Year</div>
              <div className="font-medium text-slate-900 tabular-nums">{project.year}</div>
            </div>
            <div>
              <div className="text-xs text-slate-500 mb-1">Status</div>
              <div className="font-medium text-slate-900 capitalize">{project.phase}</div>
            </div>
          </div>

          <div>
            <div className="text-xs font-medium text-slate-500 mb-1.5">Key Deliverable</div>
            <div className={`font-display text-lg font-semibold tabular-nums ${isTech ? 'text-sky-800' : 'text-orange-700'}`}>
              {project.metric}
            </div>
          </div>

          <p className="text-[15px] text-slate-700 leading-relaxed">{project.summary}</p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                onClose();
                onEnquire({
                  division: project.division,
                  enquiryType: isTech ? 'Software Demo' : 'Project Quotation',
                  subject: `Enquiry regarding: ${project.title}`,
                  message: `I would like to discuss a requirement similar to "${project.title}" delivered in ${project.location}.`,
                });
              }}
              className={`px-5 py-2.5 text-sm font-medium inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${accentBtn}`}
            >
              <span>{isTech ? 'Request Similar Solution' : 'Request Project Quote'}</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <a
              href={buildWhatsAppUrl(
                project.division,
                `Hello ${divisionLabel}, I viewed your project "${project.title}" and would like to connect.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 text-sm font-medium text-slate-700 border border-slate-300 hover:bg-slate-50 inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Desk</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
