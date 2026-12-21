import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND } from '../data/kshemData';

interface HeaderProps {
  onScheduleVisit: () => void;
}

const NAV_LINKS = [
  { href: '#overview', label: 'Overview' },
  { href: '#configurations', label: 'Configurations' },
  { href: '#amenities', label: 'Amenities' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#contact', label: 'Contact' },
] as const;

export function Header({ onScheduleVisit }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-shadow duration-300 ${
        scrolled
          ? 'bg-white border-b border-slate-200/90 shadow-sm'
          : 'bg-white/98 border-b border-slate-100'
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Official KSHEM REALTY Logo */}
        <a
          href="#top"
          aria-label="KSHEM REALTY home"
          className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99A2E] focus-visible:ring-offset-2 rounded"
        >
          <img
            src={BRAND.logoSrc}
            alt="KSHEM REALTY — Happiness | Peace | Safety | Salvation"
            className="h-12 w-auto object-contain sm:h-[52px]"
            referrerPolicy="no-referrer"
          />
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 text-sm font-medium text-[#1E324B] transition-colors hover:text-[#0B1F3A] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99A2E] rounded"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#C99A2E] transition-all duration-200 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action CTA */}
        <div className="hidden md:flex items-center shrink-0">
          <button
            type="button"
            onClick={onScheduleVisit}
            className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#0B1F3A] to-[#17365F] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_8px_18px_-6px_rgba(11,31,58,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:from-[#C99A2E] hover:to-[#DFB54B] hover:text-[#071526] hover:shadow-[0_10px_22px_-6px_rgba(201,154,46,0.45)] active:translate-y-0 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99A2E] focus-visible:ring-offset-2"
          >
            Schedule Visit
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-slate-200 text-[#0B1F3A] md:hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99A2E]"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-5 py-5 shadow-lg md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="flex min-h-[44px] items-center border-b border-slate-100 text-base font-medium text-[#0B1F3A] hover:text-[#C99A2E]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onScheduleVisit();
            }}
            className="mt-4 flex min-h-[46px] w-full items-center justify-center rounded-full bg-gradient-to-r from-[#0B1F3A] to-[#17365F] px-5 py-3 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:from-[#C99A2E] hover:to-[#DFB54B] hover:text-[#071526] cursor-pointer"
          >
            Schedule a Site Visit
          </button>
        </div>
      )}
    </header>
  );
}
