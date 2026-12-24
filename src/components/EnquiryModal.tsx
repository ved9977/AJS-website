import { X } from 'lucide-react';
import { useEffect } from 'react';
import type { EnquiryPrefill } from '../types';
import { SmartEnquiryForm } from './ContactPage';

interface EnquiryModalProps {
  open: boolean;
  prefill: EnquiryPrefill | null;
  onClose: () => void;
}

export function EnquiryModal({ open, prefill, onClose }: EnquiryModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
    >
      <div
        className="w-full max-w-xl bg-white max-h-[92vh] overflow-y-auto shadow-2xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <div className="text-xs font-medium text-slate-500 mb-1">ASJ Group Smart Enquiry</div>
            <h2 id="enquiry-modal-title" className="font-display text-2xl font-bold text-slate-900">
              {prefill?.enquiryType === 'Software Demo'
                ? 'Request a Software Demo'
                : prefill?.enquiryType === 'Project Quotation'
                  ? 'Request a Project Quotation'
                  : prefill?.enquiryType === 'Career Application'
                    ? 'Submit Career Application'
                    : 'Contact ASJ Group'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close enquiry dialog"
            className="w-10 h-10 flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <SmartEnquiryForm prefill={prefill} compact onSuccessDone={onClose} />
      </div>
    </div>
  );
}
