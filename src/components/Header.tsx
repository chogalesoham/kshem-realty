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
  { href: '#faq', label: 'FAQs' },
  { href: '#contact', label: 'Contact' },
] as const;

export function Header({ onScheduleVisit }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHash, setActiveHash] = useState<string>('#overview');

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

  const handleNavClick = (href: string) => {
    setActiveHash(href);
    setMobileOpen(false);
  };

  return (
    <header className="pointer-events-none fixed top-3 left-0 right-0 z-50 px-3 sm:top-4 sm:px-6">
      <div className="mx-auto max-w-7xl">
        {/* Floating Pill Navbar */}
        <div
          className={`pointer-events-auto flex h-[64px] items-center justify-between gap-4 rounded-full border px-4 transition-all duration-300 backdrop-blur-2xl backdrop-saturate-150 sm:h-[68px] sm:px-6 ${
            scrolled
              ? 'border-slate-200/60 bg-white/75 shadow-[0_16px_42px_-12px_rgba(11,31,58,0.18)] ring-1 ring-white/50'
              : 'border-white/45 bg-white/55 shadow-[0_14px_38px_-12px_rgba(7,21,38,0.24)] ring-1 ring-white/30'
          }`}
        >
          {/* Zone 1: Official KSHEM REALTY Logo */}
          <a
            href="#top"
            onClick={() => setActiveHash('#top')}
            aria-label="KSHEM REALTY home"
            className="flex items-center shrink-0 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99A2E] focus-visible:ring-offset-2"
          >
            <img
              src={BRAND.logoSrc}
              alt="KSHEM REALTY — Happiness | Peace | Safety | Salvation"
              className="h-10 w-auto object-contain sm:h-11"
              referrerPolicy="no-referrer"
            />
          </a>

          {/* Zone 2: Clean single-line navigation links with subtle active dot */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeHash === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setActiveHash(link.href)}
                  className={`group relative py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99A2E] rounded ${
                    isActive
                      ? 'text-[#0B1F3A] font-semibold'
                      : 'text-[#1E324B] hover:text-[#0B1F3A]'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-0.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#C99A2E] transition-all duration-200 ${
                      isActive
                        ? 'opacity-100 scale-100'
                        : 'opacity-0 scale-50 group-hover:opacity-75 group-hover:scale-100'
                    }`}
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action CTA */}
          <div className="hidden lg:flex items-center shrink-0">
            <button
              type="button"
              onClick={onScheduleVisit}
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#0B1F3A] to-[#17365F] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_8px_18px_-6px_rgba(11,31,58,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:from-[#C99A2E] hover:to-[#DFB54B] hover:text-[#071526] hover:shadow-[0_10px_22px_-6px_rgba(201,154,46,0.45)] active:translate-y-0 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99A2E] focus-visible:ring-offset-2"
            >
              Schedule Visit
            </button>
          </div>

          {/* Mobile / Tablet menu button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200/90 bg-white/90 text-[#0B1F3A] transition-colors hover:border-[#C99A2E] lg:hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99A2E]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Floating Mobile / Tablet Navigation Drawer */}
        {mobileOpen && (
          <div className="pointer-events-auto mt-3 rounded-3xl border border-white/60 bg-white/82 p-5 shadow-[0_20px_50px_-14px_rgba(11,31,58,0.26)] ring-1 ring-white/40 backdrop-blur-2xl backdrop-saturate-150 lg:hidden">
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="flex min-h-[44px] items-center justify-between rounded-xl px-3 text-base font-medium text-[#0B1F3A] transition-colors hover:bg-[#F6F8FA] hover:text-[#C99A2E]"
                >
                  <span>{link.label}</span>
                  {activeHash === link.href && (
                    <span className="h-2 w-2 rounded-full bg-[#C99A2E]" aria-hidden="true" />
                  )}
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
      </div>
    </header>
  );
}
