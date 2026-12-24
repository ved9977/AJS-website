import { MessageCircle, X } from 'lucide-react';
import { useState } from 'react';
import { buildWhatsAppUrl, WHATSAPP_CONTACTS } from '../lib/validation';
import type { ThemeMode } from '../types';

interface WhatsAppWidgetProps {
  theme: ThemeMode;
}

export function WhatsAppWidget({ theme }: WhatsAppWidgetProps) {
  const [open, setOpen] = useState(false);

  const btnBg =
    theme === 'veltriq'
      ? 'bg-sky-700 hover:bg-sky-800'
      : theme === 'infra'
        ? 'bg-orange-600 hover:bg-orange-700'
        : 'bg-slate-900 hover:bg-slate-800';

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2">
      {open && (
        <div className="w-72 bg-white border border-slate-200 shadow-2xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="text-sm font-semibold text-slate-900">Chat on WhatsApp</div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close WhatsApp options"
              className="text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="text-xs text-slate-500">
            Select the business division to start a direct WhatsApp conversation.
          </p>
          <div className="space-y-2">
            <a
              href={buildWhatsAppUrl('veltriq')}
              target="_blank"
              rel="noopener noreferrer"
              className="block p-3 border border-slate-200 hover:border-sky-600 hover:bg-sky-50/50 transition-colors"
            >
              <div className="text-xs font-semibold text-sky-800">ASJ Veltriq Technologies Pvt Ltd</div>
              <div className="text-xs text-slate-500 mt-0.5 tabular-nums">
                Software &amp; ERP · {WHATSAPP_CONTACTS.veltriq.display}
              </div>
            </a>
            <a
              href={buildWhatsAppUrl('infra')}
              target="_blank"
              rel="noopener noreferrer"
              className="block p-3 border border-slate-200 hover:border-orange-600 hover:bg-orange-50/50 transition-colors"
            >
              <div className="text-xs font-semibold text-orange-700">ASJ Infraprojects</div>
              <div className="text-xs text-slate-500 mt-0.5 tabular-nums">
                Contracting · {WHATSAPP_CONTACTS.infra.display}
              </div>
            </a>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Open WhatsApp contact options"
        className={`h-12 px-4 text-white shadow-lg flex items-center gap-2 text-xs font-semibold transition-colors cursor-pointer ${btnBg}`}
      >
        <MessageCircle className="w-4 h-4 shrink-0" />
        <span className="hidden sm:inline whitespace-nowrap">WhatsApp</span>
      </button>
    </div>
  );
}
