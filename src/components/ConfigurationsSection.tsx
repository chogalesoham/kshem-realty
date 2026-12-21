import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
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
    </section>
  );
}
