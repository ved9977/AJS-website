import { Building2, ChevronDown, Cpu, Globe, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { IMAGES } from '../data/seedData';
import type { PageRoute, ThemeMode } from '../types';

interface HeaderProps {
  route: PageRoute;
  theme: ThemeMode;
  onNavigate: (route: PageRoute) => void;
  onPrimaryAction: () => void;
}

export function Header({ route, theme, onNavigate, onPrimaryAction }: HeaderProps) {
  const [switcherOpen, setSwitcherOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setSwitcherOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const wordmarkLabel =
    theme === 'veltriq'
      ? 'ASJ Veltriq'
      : theme === 'infra'
        ? 'ASJ Infraprojects'
        : 'ASJ Group';

  const primaryLabel =
    theme === 'veltriq'
      ? 'Request Demo'
      : theme === 'infra'
        ? 'Request Quote'
        : 'Contact Us';

  const primaryBtnClass =
    theme === 'veltriq'
      ? 'bg-sky-700 hover:bg-sky-800 text-white'
      : theme === 'infra'
        ? 'bg-orange-600 hover:bg-orange-700 text-white'
        : 'bg-slate-900 hover:bg-slate-800 text-white';

  const activeNavClass =
    theme === 'veltriq'
      ? 'text-sky-800 border-b-2 border-sky-700'
      : theme === 'infra'
        ? 'text-orange-700 border-b-2 border-orange-600'
        : 'text-slate-900 border-b-2 border-slate-900';

  const navLinkBase =
    'py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer';

  const isHomeOverlay = route === 'home';

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        isHomeOverlay
          ? 'bg-white/95 backdrop-blur-md border-b border-slate-200/80'
          : 'bg-white border-b border-slate-200'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Logo */}
        <button
          type="button"
          onClick={() => {
            onNavigate('home');
            setMobileOpen(false);
          }}
          aria-label={wordmarkLabel}
          className="inline-flex items-center gap-3 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span className="relative w-[108px] h-[44px] overflow-hidden flex items-center justify-center shrink-0">
            <img
              src={IMAGES.logo}
              alt="ASJ Group"
              referrerPolicy="no-referrer"
              className="w-[166%] max-w-none shrink-0 mix-blend-multiply pointer-events-none select-none"
            />
          </span>
          {theme !== 'group' && (
            <>
              <span className="h-5 w-px bg-slate-300 hidden sm:block" aria-hidden="true" />
              <span
                className={`hidden sm:inline font-display text-sm font-semibold tracking-tight ${
                  theme === 'veltriq' ? 'text-sky-800' : 'text-orange-700'
                }`}
              >
                {theme === 'veltriq' ? 'Veltriq Tech' : 'Infraprojects'}
              </span>
            </>
          )}
        </button>

        {/* Zone 2: Concise single-line navigation links with integrated business switcher dropdown */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className={`${navLinkBase} ${route === 'about' ? activeNavClass : 'text-slate-600 hover:text-slate-900'}`}
          >
            About
          </button>

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setSwitcherOpen((v) => !v)}
              aria-expanded={switcherOpen}
              aria-haspopup="menu"
              className={`${navLinkBase} inline-flex items-center gap-1 ${
                route === 'veltriq' || route === 'infra'
                  ? activeNavClass
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <span>Businesses</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${switcherOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {switcherOpen && (
              <div
                role="menu"
                className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-80 bg-white border border-slate-200 shadow-xl p-2 z-50"
              >
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    onNavigate('home');
                    setSwitcherOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2.5 flex items-start gap-3 transition-colors cursor-pointer ${
                    route === 'home' ? 'bg-slate-100' : 'hover:bg-slate-50'
                  }`}
                >
                  <Globe className="w-4 h-4 mt-0.5 text-slate-700 shrink-0" />
                  <div>
                    <div className="text-sm font-semibold text-slate-900">ASJ Group Home</div>
                    <div className="text-xs text-slate-500">Corporate portal & dual-division gateway</div>
                  </div>
                </button>

                <div className="my-1.5 border-t border-slate-100" />

                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    onNavigate('veltriq');
                    setSwitcherOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2.5 flex items-start gap-3 transition-colors cursor-pointer ${
                    route === 'veltriq' ? 'bg-sky-50' : 'hover:bg-sky-50/60'
                  }`}
                >
                  <Cpu className="w-4 h-4 mt-0.5 text-sky-700 shrink-0" />
                  <div>
                    <div className="text-sm font-semibold text-slate-900">
                      ASJ Veltriq Technologies
                    </div>
                    <div className="text-xs text-slate-500">
                      Software, ERP, cloud & digital systems
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    onNavigate('infra');
                    setSwitcherOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2.5 flex items-start gap-3 transition-colors cursor-pointer ${
                    route === 'infra' ? 'bg-orange-50' : 'hover:bg-orange-50/60'
                  }`}
                >
                  <Building2 className="w-4 h-4 mt-0.5 text-orange-600 shrink-0" />
                  <div>
                    <div className="text-sm font-semibold text-slate-900">ASJ Infraprojects</div>
                    <div className="text-xs text-slate-500">
                      Earthworks, demolition, roads &amp; fabrication
                    </div>
                  </div>
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => onNavigate('careers')}
            className={`${navLinkBase} ${route === 'careers' ? activeNavClass : 'text-slate-600 hover:text-slate-900'}`}
          >
            Careers
          </button>

          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className={`${navLinkBase} ${route === 'contact' ? activeNavClass : 'text-slate-600 hover:text-slate-900'}`}
          >
            Contact
          </button>

          <button
            type="button"
            onClick={() => onNavigate('admin')}
            className={`${navLinkBase} ${route === 'admin' ? activeNavClass : 'text-slate-600 hover:text-slate-900'}`}
          >
            Admin
          </button>
        </nav>

        {/* Zone 3: Single primary action button */}
        <div className="hidden md:flex items-center shrink-0">
          <button
            type="button"
            onClick={onPrimaryAction}
            className={`px-4 py-2 text-xs font-semibold tracking-wide transition-colors whitespace-nowrap shrink-0 cursor-pointer ${primaryBtnClass}`}
          >
            {primaryLabel}
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden w-11 h-11 flex items-center justify-center text-slate-900 cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-slate-200 px-5 py-4 space-y-1">
          {[
            { id: 'home' as PageRoute, label: 'ASJ Group Home' },
            { id: 'veltriq' as PageRoute, label: 'ASJ Veltriq Technologies' },
            { id: 'infra' as PageRoute, label: 'ASJ Infraprojects' },
            { id: 'about' as PageRoute, label: 'About ASJ Group' },
            { id: 'careers' as PageRoute, label: 'Careers' },
            { id: 'contact' as PageRoute, label: 'Contact Us' },
            { id: 'admin' as PageRoute, label: 'Admin Portal' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onNavigate(item.id);
                setMobileOpen(false);
              }}
              className={`w-full text-left px-3 py-3 text-sm font-medium border-b border-slate-100 last:border-b-0 cursor-pointer ${
                route === item.id ? 'text-slate-950 font-semibold' : 'text-slate-600'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onPrimaryAction();
              }}
              className={`w-full py-3 text-sm font-semibold cursor-pointer ${primaryBtnClass}`}
            >
              {primaryLabel}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
