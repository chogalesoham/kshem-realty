import { useState } from 'react';
import { ArrowRight, Maximize2, X } from 'lucide-react';
import {
  CONFIGURATIONS,
  type ConfigCategory,
  type FlatConfiguration,
} from '../data/kshemData';

interface ConfigurationsSectionProps {
  onEnquireConfig: (configName: string) => void;
}

const FILTER_TABS: { id: ConfigCategory; label: string }[] = [
  { id: 'all', label: 'All Layouts' },
  { id: 'studio', label: 'Studio / 1 RK' },
  { id: '1bhk', label: '1 BHK' },
  { id: '2bhk', label: '2 BHK' },
];

export function ConfigurationsSection({
  onEnquireConfig,
}: ConfigurationsSectionProps) {
  const [activeTab, setActiveTab] = useState<ConfigCategory>('all');
  const [showFloorPlan, setShowFloorPlan] = useState(false);

  const visibleConfigs: FlatConfiguration[] =
    activeTab === 'all'
      ? CONFIGURATIONS
      : CONFIGURATIONS.filter((c) => c.category === activeTab);

  return (
    <section
      id="configurations"
      className="bg-[#F6F8FA] py-20 lg:py-28 border-t border-slate-200/70"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section header & interactive filter tabs */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#0C6E81]">
              RESIDENCE CONFIGURATIONS
            </p>
            <h2
              className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0B1F3A] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Thoughtfully Planned Homes for Every Family
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Explore built-up and carpet areas across our Studio, 1 BHK, and 2 BHK residences. Request our latest official price sheet directly from the sales desk.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter apartment configurations"
            className="inline-flex flex-wrap items-center gap-1 rounded-sm bg-white p-1 border border-slate-200 self-start lg:self-end"
          >
            {FILTER_TABS.map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-sm px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99A2E] ${
                    selected
                      ? 'bg-[#0B1F3A] text-white'
                      : 'text-slate-600 hover:text-[#0B1F3A] hover:bg-slate-50'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Configurations Grid — strictly ZERO pricing figures anywhere */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleConfigs.map((config) => (
            <article
              key={config.id}
              className="group flex flex-col justify-between rounded-sm border border-slate-200 bg-white p-6 transition-all duration-200 hover:border-[#C99A2E] hover:shadow-md"
            >
              <div>
                <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
                  <div>
                    <p className="text-xs font-medium text-[#0C6E81]">
                      {config.subtitle}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-bold text-[#0B1F3A]">
                      {config.name}
                    </h3>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-display text-xl font-bold tabular-nums text-[#0B1F3A]">
                      {config.builtUpAreaSqFt} <span className="text-xs font-medium text-slate-500">sq.ft</span>
                    </div>
                    <p className="text-[11px] font-medium text-slate-500">
                      Built-Up Area
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
                  {config.carpetAreaSqFt && (
                    <>
                      <span className="font-semibold text-[#1E324B] tabular-nums">
                        Carpet: {config.carpetAreaSqFt} sq.ft
                      </span>
                      <span aria-hidden="true">·</span>
                    </>
                  )}
                  <span>{config.wingNote}</span>
                </div>

                <ul className="mt-5 space-y-2 text-sm text-slate-600">
                  {config.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#C99A2E]" aria-hidden="true" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-5 border-t border-slate-100 pt-3.5 text-xs leading-relaxed text-slate-500">
                  {config.rooms.join('  ·  ')}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onEnquireConfig(config.name)}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-sm bg-[#0B1F3A] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#C99A2E] hover:text-[#071526] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99A2E] focus-visible:ring-offset-2"
                >
                  Request Price Sheet
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Clean Price-Free Typical Floor Plan Callout */}
        <div className="mt-12 grid grid-cols-1 items-center gap-8 rounded-sm border border-slate-200 bg-white p-6 sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#0C6E81]">
              ARCHITECTURAL LAYOUT
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold text-[#0B1F3A]">
              Typical Floor Plan (2nd to 4th Floor)
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Inspect the actual corridor spacing, lift placement, ventilation shafts, and room dimensions from our official building plan. Designed with a wide 5&apos; corridor and elevator access serving every residence wing.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setShowFloorPlan(true)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-[#0B1F3A] px-5 py-2.5 text-sm font-semibold text-[#0B1F3A] transition-colors hover:bg-[#0B1F3A] hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99A2E]"
              >
                <Maximize2 className="h-4 w-4" />
                Expand Floor Plan
              </button>
              <button
                type="button"
                onClick={() => onEnquireConfig('Full Floor Plan & Brochure')}
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#0C6E81] hover:text-[#0B1F3A] cursor-pointer"
              >
                Enquire Now
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowFloorPlan(true)}
            aria-label="Open full-size typical floor plan"
            className="group relative overflow-hidden rounded-sm border border-slate-200 bg-slate-50 lg:col-span-7 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99A2E]"
          >
            <img
              src="/assets/processed/typical-floor-plan-clean.jpg"
              alt="Typical floor plan showing 1 BHK A, 1 BHK C, lift, staircase, and 5 foot wide corridor"
              className="aspect-[16/9] w-full object-contain bg-white p-2 transition-transform duration-300 group-hover:scale-[1.02]"
              referrerPolicy="no-referrer"
            />
          </button>
        </div>
      </div>

      {/* Floor Plan Lightbox Modal */}
      {showFloorPlan && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Typical floor plan detailed view"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#071526]/90 p-4 backdrop-blur-xs"
          onClick={() => setShowFloorPlan(false)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-5xl overflow-auto rounded-sm bg-white p-4 sm:p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between gap-4 border-b border-slate-200 pb-3">
              <div>
                <h3 className="font-display text-lg font-bold text-[#0B1F3A]">
                  Typical Floor Plan — 2nd to 4th Floor
                </h3>
                <p className="text-xs text-slate-500">
                  Actual architectural layout · Lift 5&apos;×6&apos; · 5&apos; wide corridor
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowFloorPlan(false)}
                aria-label="Close floor plan modal"
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-slate-200 text-[#0B1F3A] hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <img
              src="/assets/processed/typical-floor-plan-clean.jpg"
              alt="Full-size typical building floor plan showing room dimensions and unit numbers"
              className="w-full h-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      )}
    </section>
  );
}
