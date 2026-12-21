import {
  ArrowUpDown,
  Bath,
  Car,
  Cctv,
  Droplets,
  Footprints,
  Frame,
  Grid2x2,
  Landmark,
  ShieldCheck,
  Sun,
  CloudSun,
  Trees,
  UtensilsCrossed,
  BrickWall,
  Zap,
} from 'lucide-react';
import {
  EXTERNAL_AMENITIES,
  INTERNAL_SPECS,
  type ExternalAmenity,
  type InternalSpec,
} from '../data/kshemData';

function ExternalIcon({ icon }: { icon: ExternalAmenity['icon'] }) {
  const cls = 'h-6 w-6 text-[#0C6E81] transition-colors duration-300 group-hover:text-[#071526]';
  switch (icon) {
    case 'car':
      return <Car className={cls} />;
    case 'trees':
      return <Trees className={cls} />;
    case 'shield':
      return <ShieldCheck className={cls} />;
    case 'sun-shade':
      return <CloudSun className={cls} />;
    case 'wall':
      return <BrickWall className={cls} />;
    case 'temple':
      return <Landmark className={cls} />;
    case 'camera':
      return <Cctv className={cls} />;
    case 'solar':
      return <Sun className={cls} />;
    case 'lift':
      return <ArrowUpDown className={cls} />;
    case 'jogging':
      return <Footprints className={cls} />;
  }
}

function InternalIcon({ icon }: { icon: InternalSpec['icon'] }) {
  const cls = 'h-5 w-5 text-[#DFB54B] shrink-0';
  switch (icon) {
    case 'bath':
      return <Bath className={cls} />;
    case 'floor':
      return <Grid2x2 className={cls} />;
    case 'window':
      return <Frame className={cls} />;
    case 'kitchen':
      return <UtensilsCrossed className={cls} />;
    case 'electric':
      return <Zap className={cls} />;
    case 'terrace':
      return <Droplets className={cls} />;
  }
}

export function AmenitiesSection() {
  return (
    <div id="amenities">
      {/* Part A: External & Lifestyle Amenities ("The Lifestyle You Deserve") */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#0C6E81]">
              EXTERNAL & LIFESTYLE AMENITIES
            </p>
            <h2
              className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0B1F3A] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              The Lifestyle You Deserve
            </h2>
            <div className="mt-4 h-[3px] w-14 bg-[#C99A2E]" aria-hidden="true" />
            <p className="mt-4 text-base text-slate-600">
              Every detail of the community campus—from 24/7 security and personal parking to solar power, elevators, and the society temple—is built around comfort and peace of mind.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {EXTERNAL_AMENITIES.map((amenity) => (
              <div
                key={amenity.id}
                className="group relative overflow-hidden rounded-2xl border border-slate-200/85 bg-[#F6F8FA]/70 p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#C99A2E] hover:shadow-xl"
              >
                {/* Hover-revealed related image with dark contrast scrim */}
                <img
                  src={amenity.imageSrc}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="pointer-events-none absolute inset-0 h-full w-full scale-105 object-cover opacity-0 transition-all duration-500 ease-out group-hover:scale-100 group-hover:opacity-100"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071526]/92 via-[#0B1F3A]/80 to-[#0B1F3A]/65 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />

                <div className="relative z-10">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200/80 bg-white shadow-2xs transition-colors duration-300 group-hover:border-[#C99A2E] group-hover:bg-[#DFB54B]">
                    <ExternalIcon icon={amenity.icon} />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#0B1F3A] transition-colors duration-300 group-hover:text-white">
                    {amenity.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 transition-colors duration-300 group-hover:text-slate-200">
                    {amenity.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Part B: Internal Amenities & Flat Specifications (Deep Corporate Navy Section) */}
      <section className="bg-[#0B1F3A] py-20 text-white lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#DFB54B]">
                INTERNAL AMENITIES & FLAT SPECIFICATIONS
              </p>
              <h2
                className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Quality Craftsmanship Inside Every Residence
              </h2>
              <div className="mt-4 h-[3px] w-14 bg-[#C99A2E]" aria-hidden="true" />
              <p className="mt-4 max-w-2xl text-base text-slate-300">
                Each flat comes finished with branded sanitary fittings, granite door frames and kitchen platforms, concealed copper wiring, and 24&quot;×24&quot; vitrified flooring across all rooms and balconies.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-white/15 shadow-lg">
                <img
                  src="/src/assets/images/kshem_interior_living_1797846349040.jpg"
                  alt="Sample interior living room with 24x24 vitrified flooring and anodized aluminum French sliding doors"
                  className="aspect-[16/9] w-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {INTERNAL_SPECS.map((spec) => (
              <div
                key={spec.id}
                className="flex flex-col rounded-2xl border border-white/12 bg-[#122B4D]/70 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C99A2E]/60"
              >
                <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                  <InternalIcon icon={spec.icon} />
                  <h3 className="font-display text-xl font-bold text-white">
                    {spec.title}
                  </h3>
                </div>
                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-200">
                  {spec.details.map((line) => (
                    <li key={line} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C99A2E]"
                        aria-hidden="true"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
