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
                className="inline-flex min-h-[46px] items-center justify-center rounded-sm bg-[#0B1F3A] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#C99A2E] hover:text-[#071526] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99A2E] focus-visible:ring-offset-2"
              >
                Request Price Sheet
              </button>
              <a
                href="#contact"
                className="inline-flex min-h-[46px] items-center gap-2 text-sm font-semibold text-[#0B1F3A] underline decoration-[#C99A2E] decoration-2 underline-offset-6 transition-colors hover:text-[#0C6E81]"
              >
                <MapPin className="h-4 w-4 text-[#C99A2E]" />
                View Site Location
              </a>
            </div>
          </div>

          {/* Right visual composition combining enhanced elevation & real brochure stilt render */}
          <div className="flex flex-col gap-5 lg:col-span-6">
            <div className="relative overflow-hidden rounded-sm bg-slate-100 shadow-md">
              <img
                src="/src/assets/images/kshem_amenities_courtyard_1797846349750.jpg"
                alt="KSHEM REALTY residential buildings framing the landscaped society garden and temple"
                className="aspect-[4/3] w-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="grid grid-cols-2 gap-5">
              <div className="overflow-hidden rounded-sm bg-slate-100 border border-slate-200">
                <img
                  src="/assets/processed/building-elevation-1.jpg"
                  alt="Official brochure elevation view of KSHEM REALTY residential wing"
                  className="aspect-[16/10] w-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <p className="px-3.5 py-2.5 text-xs font-medium text-slate-600">
                  Actual Brochure Elevation · View A
                </p>
              </div>
              <div className="overflow-hidden rounded-sm bg-slate-100 border border-slate-200">
                <img
                  src="/assets/processed/building-elevation-2.jpg"
                  alt="Official brochure elevation view highlighting stilt parking bays"
                  className="aspect-[16/10] w-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <p className="px-3.5 py-2.5 text-xs font-medium text-slate-600">
                  Stilt Parking Wing Elevation
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
