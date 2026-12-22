import { CheckCircle2, MapPin } from 'lucide-react';

interface OverviewSectionProps {
  onRequestPriceSheet: (configName: string) => void;
}

const HIGHLIGHTS = [
  '8-building gated residential community with secure boundary wall',
  'Prime gated residential neighbourhood by KSHEM REALTY in Kasheli, Thane–Bhiwandi',
  '80% home loan facility available — pay 20% now & rest on possession',
  'Over 100 completed property registrations at the Sub-Registrar office',
];

export function OverviewSection({ onRequestPriceSheet }: OverviewSectionProps) {
  return (
    <section
      id="overview"
      className="bg-white py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left editorial column */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#0C6E81]">
              FLAGSHIP RESIDENTIAL COMMUNITY
            </p>
            <h2
              className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-[#0B1F3A] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Built for Lasting Happiness, Peace & Family Safety
            </h2>
            <div className="mt-4 h-[3px] w-14 bg-[#C99A2E]" aria-hidden="true" />

            <p className="mt-6 text-base leading-relaxed text-slate-600">
              Positioned in the fast-growing Kasheli–Bhiwandi–Thane corridor, KSHEM REALTY delivers well-proportioned Studio, 1 BHK, and 2 BHK homes designed for practical daily living. Every building is crafted with reliable specifications, elevators, designated resident parking, and peaceful community spaces including a landscaped garden and society temple.
            </p>

            <ul className="mt-7 space-y-3.5 border-t border-slate-100 pt-6">
              {HIGHLIGHTS.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-[#1E324B] sm:text-[15px]">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0C6E81]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onRequestPriceSheet('General Project Enquiry')}
                className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-gradient-to-r from-[#0B1F3A] to-[#17365F] px-7 py-3 text-sm font-semibold text-white shadow-[0_10px_22px_-6px_rgba(11,31,58,0.4)] transition-all duration-300 hover:-translate-y-0.5 hover:from-[#C99A2E] hover:to-[#DFB54B] hover:text-[#071526] hover:shadow-[0_12px_24px_-6px_rgba(201,154,46,0.45)] active:translate-y-0 active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99A2E] focus-visible:ring-offset-2"
              >
                Request Price Sheet
              </button>
              <a
                href="#contact"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-slate-200 bg-[#F6F8FA] px-5 py-3 text-sm font-semibold text-[#0B1F3A] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C99A2E]/60 hover:bg-[#FAF3E0] hover:text-[#0B1F3A]"
              >
                <MapPin className="h-4 w-4 text-[#C99A2E]" />
                View Site Location
              </a>
            </div>
          </div>

          {/* Right full-height architectural showcase image */}
          <div className="lg:col-span-6">
            <div className="group relative h-full min-h-[420px] overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-3 shadow-[0_24px_60px_-20px_rgba(11,31,58,0.16)] lg:min-h-[560px]">
              <div className="relative h-full w-full overflow-hidden rounded-2xl bg-slate-100">
                <img
                  src="/assets/processed/kshem-overview-building.jpg"
                  alt="KSHEM REALTY residential building exterior elevation with balconies and landscaped frontage"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  referrerPolicy="no-referrer"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071526]/80 via-[#071526]/15 to-transparent"
                />
                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-3 rounded-2xl border border-white/15 bg-[#071526]/55 px-4 py-3 backdrop-blur-md">
                  <div>
                    <p className="font-display text-sm font-bold text-white sm:text-base">
                      KSHEM REALTY Residential Wing
                    </p>
                    <p className="text-xs text-slate-200">
                      Kasheli, Thane–Bhiwandi · Modern Facade &amp; Boundary Wall
                    </p>
                  </div>
                  <span className="rounded-full bg-[#DFB54B] px-3.5 py-1 text-[11px] font-bold tracking-wide text-[#071526]">
                    8-Building Enclave
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
