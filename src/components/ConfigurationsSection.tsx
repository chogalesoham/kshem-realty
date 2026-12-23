import { useEffect, useState } from 'react';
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
  const [expandedConfig, setExpandedConfig] =
    useState<FlatConfiguration | null>(null);

  const visibleConfigs: FlatConfiguration[] =
    activeTab === 'all'
      ? CONFIGURATIONS
      : CONFIGURATIONS.filter((c) => c.category === activeTab);

  useEffect(() => {
    if (!expandedConfig) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExpandedConfig(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [expandedConfig]);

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
              Explore 2D floor layouts, built-up areas, and carpet areas across our Studio, 1 BHK, and 2 BHK residences. Request our latest official price sheet directly from the sales desk.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter apartment configurations"
            className="inline-flex flex-wrap items-center gap-1 rounded-full bg-white p-1.5 border border-slate-200 self-start lg:self-end"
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
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99A2E] ${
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
              className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#C99A2E] hover:shadow-lg"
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
                      {config.builtUpAreaSqFt}{' '}
                      <span className="text-xs font-medium text-slate-500">
                        sq.ft
                      </span>
                    </div>
                    <p className="text-[11px] font-medium text-slate-500">
                      Built-Up Area
                    </p>
                  </div>
                </div>

                {/* Clean 3D Architectural Floor Plan Preview */}
                <button
                  type="button"
                  onClick={() => setExpandedConfig(config)}
                  aria-label={`Expand ${config.name} 3D floor plan`}
                  className="group/plan relative mt-4 w-full overflow-hidden rounded-xl border border-slate-200/80 bg-[#EDEDED] p-2 transition-colors hover:border-[#C99A2E]/70 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99A2E]"
                >
                  <div className="aspect-square w-full overflow-hidden rounded-lg bg-[#EDEDED]">
                    <img
                      src={config.floorPlanImage}
                      alt={`${config.name} 3D architectural floor plan`}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-contain transition-transform duration-500 group-hover/plan:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-2 flex items-center justify-between px-1 text-[11px] font-semibold text-slate-600">
                    <span>3D Architectural Layout</span>
                    <span className="inline-flex items-center gap-1 text-[#0C6E81] transition-colors group-hover/plan:text-[#0B1F3A]">
                      <Maximize2 className="h-3 w-3" />
                      Expand
                    </span>
                  </div>
                </button>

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

                <ul className="mt-4 space-y-2 text-sm text-slate-600">
                  {config.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <span
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#C99A2E]"
                        aria-hidden="true"
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-4 border-t border-slate-100 pt-3.5 text-xs leading-relaxed text-slate-500">
                  {config.rooms.join('  ·  ')}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onEnquireConfig(config.name)}
                  className="group/btn inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0B1F3A] to-[#17365F] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_18px_-6px_rgba(11,31,58,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:from-[#C99A2E] hover:to-[#DFB54B] hover:text-[#071526] hover:shadow-[0_10px_22px_-6px_rgba(201,154,46,0.45)] active:translate-y-0 active:scale-[0.98] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99A2E] focus-visible:ring-offset-2"
                >
                  Request Price Sheet
                  <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover/btn:translate-x-1" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Interactive Floor Plan Lightbox Modal */}
      {expandedConfig && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${expandedConfig.name} architectural floor plan`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#071526]/90 p-4 backdrop-blur-xs"
          onClick={() => setExpandedConfig(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-slate-200 bg-white p-5 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <p className="text-xs font-semibold tracking-[0.16em] text-[#0C6E81]">
                  {expandedConfig.subtitle.toUpperCase()}
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold text-[#0B1F3A]">
                  {expandedConfig.name}
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Built-Up: {expandedConfig.builtUpAreaSqFt} sq.ft
                  {expandedConfig.carpetAreaSqFt
                    ? ` · Carpet: ${expandedConfig.carpetAreaSqFt} sq.ft`
                    : ''}{' '}
                  · {expandedConfig.wingNote}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setExpandedConfig(null)}
                aria-label="Close floor plan modal"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200 text-[#0B1F3A] hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200 bg-[#EDEDED] p-3 sm:p-4">
              <img
                src={expandedConfig.floorPlanImage}
                alt={`${expandedConfig.name} 3D architectural floor plan`}
                className="mx-auto max-h-[58vh] w-auto max-w-full rounded-xl object-contain"
              />
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-slate-600">
                <strong className="text-[#0B1F3A]">Rooms:</strong>{' '}
                {expandedConfig.rooms.join(' · ')}
              </p>
              <button
                type="button"
                onClick={() => {
                  const name = expandedConfig.name;
                  setExpandedConfig(null);
                  onEnquireConfig(name);
                }}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0B1F3A] to-[#17365F] px-6 py-2.5 text-sm font-semibold text-white shadow-md transition-all hover:from-[#C99A2E] hover:to-[#DFB54B] hover:text-[#071526] cursor-pointer"
              >
                Request Price Sheet
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
