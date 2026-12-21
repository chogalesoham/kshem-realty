import { MapPin, Phone } from 'lucide-react';
import { BRAND } from '../data/kshemData';

const QUICK_LINKS = [
  { href: '#overview', label: 'Project Overview' },
  { href: '#configurations', label: 'Configurations' },
  { href: '#amenities', label: 'Amenities & Specs' },
  { href: '#gallery', label: 'Happy Families & Gallery' },
  { href: '#faq', label: 'FAQs' },
  { href: '#contact', label: 'Schedule a Site Visit' },
];

export function Footer() {
  return (
    <footer className="bg-[#071526] text-slate-300 border-t-2 border-[#C99A2E]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Official Brand Column */}
          <div className="md:col-span-5">
            <div className="inline-block rounded-2xl bg-white px-4 py-3">
              <img
                src={BRAND.logoSrc}
                alt="KSHEM REALTY official logo"
                className="h-14 w-auto object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-300">
              Developing thoughtfully planned residential spaces at KSHEM REALTY, Kasheli, Thane–Bhiwandi—anchored in Happiness, Peace, Safety, and Salvation.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-bold tracking-[0.14em] text-[#DFB54B]">
              QUICK LINKS
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Corporate Office Contact */}
          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-bold tracking-[0.14em] text-[#DFB54B]">
              CORPORATE OFFICE
            </h3>
            <div className="mt-4 space-y-3 text-sm leading-relaxed">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C99A2E]" />
                <span>{BRAND.officeAddress}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#C99A2E]" />
                <a
                  href={BRAND.phoneHref}
                  className="font-semibold text-white hover:text-[#DFB54B] tabular-nums"
                >
                  {BRAND.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Legal Disclaimer */}
        <div className="mt-12 border-t border-white/10 pt-8 text-xs leading-relaxed text-slate-400">
          <p>
            <strong className="text-slate-300">Disclaimer:</strong>{' '}
            All architectural renders, photographs, floor plans, specifications, and amenities displayed on this website are indicative and subject to modification by the developer or competent authorities without prior notice. Prospective buyers are requested to verify official approvals, registration details, sanctioned plans, and current terms directly at the KSHEM REALTY corporate office prior to making any booking decision.
          </p>
          <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-slate-300">
              © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
            </p>
            <p className="text-slate-400">{BRAND.tagline}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
