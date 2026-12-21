import { useState } from 'react';
import { ArrowRight, HelpCircle, Phone, Plus, X } from 'lucide-react';
import { BRAND, FAQ_ITEMS } from '../data/kshemData';
import { buildQuickWhatsAppUrl } from '../utils/enquiry';

interface FaqSectionProps {
  onScheduleVisit: () => void;
}

export function FaqSection({ onScheduleVisit }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="bg-white py-20 lg:py-28 border-t border-slate-100"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="rounded-3xl border border-slate-200/90 bg-gradient-to-br from-[#F6F8FA] via-white to-[#FAF6EC]/80 p-6 shadow-[0_24px_54px_-24px_rgba(11,31,58,0.12)] sm:p-10 lg:p-14">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left Editorial Column */}
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#0C6E81]/20 bg-[#E6F3F6]/70 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-[#0C6E81]">
                <HelpCircle className="h-3.5 w-3.5" />
                FREQUENTLY ASKED QUESTIONS
              </div>

              <h2
                className="mt-4 font-display text-3xl font-bold leading-[1.15] tracking-tight text-[#0B1F3A] sm:text-4xl lg:text-[42px]"
                style={{ textWrap: 'balance' }}
              >
                Home Buying{' '}
                <span className="text-[#A87D1D]">Questions, Answered.</span>
              </h2>

              <div
                className="mt-4 h-[3px] w-14 bg-[#C99A2E]"
                aria-hidden="true"
              />

              <p className="mt-5 text-base leading-relaxed text-slate-600">
                Everything you need to know about our Studio, 1 BHK, and 2 BHK residences, 80% home loan support, and transparent Sub-Registrar registrations.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={buildQuickWhatsAppUrl('KSHEM REALTY FAQ Enquiry')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-gradient-to-r from-[#0B1F3A] to-[#17365F] px-7 py-2.5 text-sm font-semibold text-white shadow-[0_10px_22px_-6px_rgba(11,31,58,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:from-[#C99A2E] hover:to-[#DFB54B] hover:text-[#071526] hover:shadow-[0_12px_24px_-6px_rgba(201,154,46,0.45)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99A2E]"
                >
                  Ask Our Team
                </a>

                <button
                  type="button"
                  onClick={onScheduleVisit}
                  className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-2.5 text-sm font-semibold text-[#0B1F3A] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C99A2E] hover:shadow-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99A2E]"
                >
                  Schedule Site Visit
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>

              {/* Direct Sales Support Card */}
              <div className="mt-8 rounded-2xl border border-slate-200/80 bg-white/90 p-5 shadow-2xs">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#0C6E81]">
                  DIRECT SALES DESK
                </p>
                <p className="mt-1.5 text-sm text-slate-600">
                  Prefer speaking with a property advisor directly?
                </p>
                <a
                  href={BRAND.phoneHref}
                  className="mt-3 inline-flex items-center gap-2 font-display text-base font-bold text-[#0B1F3A] transition-colors hover:text-[#C99A2E] tabular-nums"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#FAF3E0] text-[#A87D1D]">
                    <Phone className="h-4 w-4" />
                  </span>
                  {BRAND.phoneDisplay}
                </a>
              </div>
            </div>

            {/* Right Accordion Stack */}
            <div className="space-y-3.5 lg:col-span-7">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openId === item.id;
                const numberLabel = String(idx + 1).padStart(2, '0');
                return (
                  <div
                    key={item.id}
                    className={`rounded-2xl border bg-white transition-all duration-300 ${
                      isOpen
                        ? 'border-[#C99A2E]/70 shadow-[0_12px_30px_-14px_rgba(11,31,58,0.14)]'
                        : 'border-slate-200/85 shadow-2xs hover:border-[#C99A2E]/40 hover:shadow-sm'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99A2E] rounded-2xl sm:px-6"
                    >
                      <div className="flex items-start gap-3.5 sm:items-center">
                        <span
                          className={`mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold tabular-nums transition-colors duration-200 sm:mt-0 ${
                            isOpen
                              ? 'bg-[#0B1F3A] text-[#DFB54B]'
                              : 'bg-[#F6F8FA] text-slate-500'
                          }`}
                        >
                          {numberLabel}
                        </span>
                        <span className="font-display text-base font-bold leading-snug text-[#0B1F3A] sm:text-[17px]">
                          {item.question}
                        </span>
                      </div>

                      <span
                        aria-hidden="true"
                        className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-200 ${
                          isOpen
                            ? 'bg-[#0B1F3A] text-white shadow-xs'
                            : 'bg-[#FAF3E0] text-[#0B1F3A]'
                        }`}
                      >
                        {isOpen ? (
                          <X className="h-4 w-4" />
                        ) : (
                          <Plus className="h-4 w-4" />
                        )}
                      </span>
                    </button>

                    <div
                      className={`grid transition-all duration-300 ease-out ${
                        isOpen
                          ? 'grid-rows-[1fr] opacity-100'
                          : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="border-t border-slate-100 px-5 pb-5 pt-4 text-sm leading-relaxed text-slate-600 sm:px-6 sm:pl-[66px] sm:text-[15px]">
                          {item.answer}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
