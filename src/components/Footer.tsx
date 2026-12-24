import { MessageCircle } from 'lucide-react';
import { IMAGES } from '../data/seedData';
import type { PageRoute } from '../types';
import { buildWhatsAppUrl, WHATSAPP_CONTACTS } from '../lib/validation';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-800/80">
          <div className="md:col-span-4 space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              aria-label="ASJ Group Home"
              className="inline-flex items-center bg-white px-3.5 py-2 cursor-pointer"
            >
              <span className="relative w-[124px] h-[50px] overflow-hidden flex items-center justify-center shrink-0">
                <img
                  src={IMAGES.logo}
                  alt="ASJ Group"
                  referrerPolicy="no-referrer"
                  className="w-[166%] max-w-none shrink-0 mix-blend-multiply pointer-events-none select-none"
                />
              </span>
            </button>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
              Building Infrastructure. Powering Innovation. A small, growing business handling local
              contracting work and practical software solutions.
            </p>
            <div className="text-xs text-slate-400 space-y-1 pt-1">
              <div>Office: Pune, Maharashtra</div>
              <div>Serving Pune &amp; nearby areas</div>
            </div>
          </div>

          <div className="md:col-span-2 space-y-3">
            <div className="text-xs font-semibold text-white tracking-wide">Businesses</div>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('veltriq')}
                  className="hover:text-sky-400 transition-colors cursor-pointer text-left"
                >
                  ASJ Veltriq Technologies
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('infra')}
                  className="hover:text-orange-400 transition-colors cursor-pointer text-left"
                >
                  ASJ Infraprojects
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <div className="text-xs font-semibold text-white tracking-wide">Group</div>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('careers')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Careers
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Contact Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('admin')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Admin Portal
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <div className="text-xs font-semibold text-white tracking-wide">
              Direct WhatsApp Desks
            </div>
            <div className="space-y-2.5 text-sm">
              <a
                href={buildWhatsAppUrl('veltriq')}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between py-2.5 px-3.5 border border-slate-800 hover:border-sky-500/70 transition-colors group"
              >
                <div>
                  <div className="text-white font-medium group-hover:text-sky-300 transition-colors">
                    ASJ Veltriq Technologies
                  </div>
                  <div className="text-xs text-slate-400 tabular-nums">
                    {WHATSAPP_CONTACTS.veltriq.display}
                  </div>
                </div>
                <MessageCircle className="w-4 h-4 text-sky-400 shrink-0" />
              </a>

              <a
                href={buildWhatsAppUrl('infra')}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between py-2.5 px-3.5 border border-slate-800 hover:border-orange-500/70 transition-colors group"
              >
                <div>
                  <div className="text-white font-medium group-hover:text-orange-300 transition-colors">
                    ASJ Infraprojects
                  </div>
                  <div className="text-xs text-slate-400 tabular-nums">
                    {WHATSAPP_CONTACTS.infra.display}
                  </div>
                </div>
                <MessageCircle className="w-4 h-4 text-orange-400 shrink-0" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <div>© {new Date().getFullYear()} ASJ Group. All rights reserved.</div>
          <div className="flex items-center gap-4">
            <span>contact@asjgroup.in</span>
            <span aria-hidden="true">·</span>
            <span>Pune, Maharashtra</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
