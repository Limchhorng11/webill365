import { useState, useRef, useEffect } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import Button from '../ui/Button';
import { content } from '../../data/content';
import flagEN from '../../assets/EN.png';
import flagKH from '../../assets/KH.png';
import flagCH from '../../assets/CH.png';

const flagMap = { en: flagEN, kh: flagKH, cn: flagCH };

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeLang, setActiveLang] = useState('en');
  const [langOpen, setLangOpen] = useState(false);
  const dropdownRef = useRef(null);

  const languages = content.nav.languages.map((l) => ({ ...l, flag: flagMap[l.code] || l.flag }));
  const currentLang = languages.find((l) => l.code === activeLang);

  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setLangOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const selectLang = (code) => { setActiveLang(code); setLangOpen(false); };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Background layer — separate so backdrop-blur doesn't create stacking context over dropdown */}
      <div className={`absolute inset-0 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-xl' : ''}`} />
      <nav aria-label="Global" className="relative flex items-center justify-between p-4 sm:p-6 lg:px-8 max-w-7xl mx-auto">
        {/* Logo — left */}
        <div className="flex lg:flex-1 min-w-0">
          <a href="/" className="-m-1.5 p-1.5">
            <img src="/assets/logo/webill365xppcbank-logo.svg" alt="WeBill365 x PPCBank" className="h-5 sm:h-6 md:h-7 w-auto max-w-[200px] sm:max-w-none" />
          </a>
        </div>

        {/* Mobile hamburger — right on mobile */}
        <div className="flex md:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-text-body hover:text-text-heading transition-colors cursor-pointer"
          >
            <Menu className="size-6" />
          </button>
        </div>

        {/* Desktop center + right */}
        <div className="hidden md:flex md:items-center md:gap-6">
          {/* Language Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setLangOpen(!langOpen)}
              className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-text-body hover:text-text-heading transition-colors cursor-pointer"
            >
              <img src={currentLang.flag} alt={currentLang.label} className="w-6 h-6 rounded-full object-cover" />
              {currentLang.label}
              <ChevronDown size={14} className={`text-text-muted transition-transform duration-200 ${langOpen ? 'rotate-180' : ''}`} />
            </button>

            {langOpen && (
              <div className="absolute right-0 top-full mt-2 w-40 bg-white rounded-xl border border-border shadow-lg py-1.5 z-50 animate-fade-in">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => selectLang(lang.code)}
                    className={`w-full flex items-center gap-2.5 px-4 py-2 text-sm transition-colors cursor-pointer ${
                      activeLang === lang.code
                        ? 'text-primary bg-primary-light font-semibold'
                        : 'text-text-body hover:bg-surface-light'
                    }`}
                  >
                    <img src={lang.flag} alt={lang.label} className="w-6 h-6 rounded-full object-cover" />
                    {lang.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <a href="/signin" className="text-sm font-semibold text-text-heading hover:text-text-muted transition-colors">
            {content.nav.signIn} <span aria-hidden="true">&rarr;</span>
          </a>

          <Button variant="primary" size="small" href="/start">{content.nav.startNow}</Button>
        </div>
      </nav>

      {/* ── Mobile fullscreen menu ── */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          {/* Backdrop */}
          <div className="fixed inset-0 bg-black/20" onClick={() => setMobileOpen(false)} />

          {/* Panel */}
          <div className="fixed inset-y-0 right-0 w-full max-w-sm bg-white px-6 py-6 shadow-xl overflow-y-auto animate-slide-up">
            <div className="flex items-center justify-between">
              <a href="/" className="-m-1.5 p-1.5 min-w-0 flex-1">
                <img src="/assets/logo/webill365xppcbank-logo.svg" alt="WeBill365 x PPCBank" className="h-5 w-auto max-w-[200px]" />
              </a>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="-m-2.5 rounded-md p-2.5 text-text-muted hover:text-text-heading transition-colors cursor-pointer"
              >
                <X className="size-6" />
              </button>
            </div>

            <div className="mt-6 flow-root">
              <div className="-my-6 divide-y divide-border">
                {/* Language */}
                <div className="space-y-1 py-6">
                  <p className="text-xs text-text-muted uppercase tracking-wider mb-2">Language</p>
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => { setActiveLang(lang.code); setMobileOpen(false); }}
                      className={`w-full flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-base font-semibold transition-colors cursor-pointer ${
                        activeLang === lang.code
                          ? 'text-primary bg-primary-light'
                          : 'text-text-heading hover:bg-surface-light'
                      }`}
                    >
                      <img src={lang.flag} alt={lang.label} className="w-6 h-6 rounded-full object-cover" />
                      {lang.label}
                    </button>
                  ))}
                </div>

                {/* Actions */}
                <div className="py-6 space-y-3">
                  <a
                    href="/signin"
                    className="block rounded-lg px-3 py-2.5 text-base font-semibold text-text-heading hover:bg-surface-light transition-colors"
                  >
                    {content.nav.signIn}
                  </a>
                  <Button variant="primary" href="/start" className="w-full">
                    {content.nav.startNow}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
