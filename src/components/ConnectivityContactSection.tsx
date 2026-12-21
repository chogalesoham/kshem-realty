import { useEffect, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  TrainFront,
} from 'lucide-react';
import {
  BRAND,
  CONFIGURATIONS,
  CONNECTIVITY_POINTS,
  MAP_LOCATIONS,
  METRO_LINE_5_STATIONS,
} from '../data/kshemData';
import {
  buildMailtoEnquiryUrl,
  buildWhatsAppEnquiryUrl,
  validateEnquiry,
  type EnquiryFormData,
} from '../utils/enquiry';

interface ConnectivityContactSectionProps {
  selectedConfig: string;
}

type MapTab = keyof typeof MAP_LOCATIONS;

export function ConnectivityContactSection({
  selectedConfig,
}: ConnectivityContactSectionProps) {
  const [mapTab, setMapTab] = useState<MapTab>('site');
  const [formData, setFormData] = useState<EnquiryFormData>({
    name: '',
    phone: '',
    configuration: selectedConfig || '1 BHK (Type A)',
    preferredTime: 'Morning (10 AM – 1 PM)',
    message: '',
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof EnquiryFormData, string>>
  >({});
  const [submittedData, setSubmittedData] = useState<EnquiryFormData | null>(
    null
  );

  useEffect(() => {
    if (selectedConfig) {
      setFormData((prev) => ({ ...prev, configuration: selectedConfig }));
      setSubmittedData(null);
    }
  }, [selectedConfig]);

  const activeMap = MAP_LOCATIONS[mapTab];

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = validateEnquiry(formData);
    setErrors(result.errors);
    if (!result.valid) {
      return;
    }
    setSubmittedData({ ...formData });
  };

  return (
    <div id="contact">
      {/* Connectivity & Brochure Location Plan */}
      <section className="bg-[#F6F8FA] py-20 lg:py-24 border-t border-slate-200/80">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#0C6E81]">
                LOCATION & CONNECTIVITY
              </p>
              <h2
                className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0B1F3A] sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Connected to Thane, Bhiwandi & Beyond
              </h2>
              <div className="mt-4 h-[3px] w-14 bg-[#C99A2E]" aria-hidden="true" />
              <p className="mt-4 text-base text-slate-600">
                Situated at KSHEM REALTY, behind Datta Mandir near Kasheli Toll Naka—giving residents effortless road, bus, and upcoming Metro Line-5 connectivity.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
                {CONNECTIVITY_POINTS.map((point) => (
                  <div
                    key={point.title}
                    className="border-t border-slate-200 pt-4"
                  >
                    <h3 className="font-display text-sm font-bold text-[#0B1F3A]">
                      {point.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                      {point.detail}
                    </p>
                  </div>
                ))}
              </div>

              {/* Clean Upcoming Metro Line-5 Corridor Strip */}
              <div className="mt-8 rounded-sm border border-slate-200 bg-white p-5">
                <div className="flex items-center gap-2 text-sm font-bold text-[#0B1F3A]">
                  <TrainFront className="h-4 w-4 text-[#0C6E81]" />
                  <span>Upcoming Metro Line-5 (Thane – Bhiwandi – Kalyan)</span>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-x-1.5 gap-y-1.5 text-xs leading-relaxed text-slate-600">
                  {METRO_LINE_5_STATIONS.map((station, i) => {
                    const isKey = station === 'Kasheli' || station === 'Balkum Naka' || station === 'Kapurbawdi';
                    return (
                      <span key={station} className="inline-flex items-center gap-1.5 whitespace-nowrap">
                        <span
                          className={
                            isKey
                              ? 'font-bold text-[#0C6E81]'
                              : 'text-slate-600'
                          }
                        >
                          {station}
                        </span>
                        {i < METRO_LINE_5_STATIONS.length - 1 && (
                          <span className="text-slate-300" aria-hidden="true">
                            →
                          </span>
                        )}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Official Brochure Location Plan Map */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-sm border border-slate-200 bg-white shadow-sm">
                <img
                  src="/assets/processed/location-plan-map.jpg"
                  alt="Official brochure location map showing Mumbai-Nashik Highway, Kasheli Toll Naka, Datta Mandir, Balkum Naka, and Thane Station Road"
                  className="aspect-[4/3] w-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 px-5 py-3.5 text-xs text-slate-600">
                  <span className="font-semibold text-[#0B1F3A]">
                    Official Project Location Plan
                  </span>
                  <span>Near Kasheli Toll Naka · Behind Datta Mandir</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form & Interactive Google Map */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left: Site Visit & Callback Enquiry Form */}
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#0C6E81]">
                GET IN TOUCH
              </p>
              <h2
                className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0B1F3A] sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Schedule a Site Visit
              </h2>
              <div className="mt-4 h-[3px] w-14 bg-[#C99A2E]" aria-hidden="true" />
              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                Leave your details to arrange a guided site tour or request the official price sheet and floor plan brochure directly from our sales team.
              </p>

              {submittedData ? (
                <div
                  role="status"
                  className="mt-8 rounded-sm border border-[#0C6E81]/30 bg-[#E6F3F6]/60 p-6"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#0C6E81]" />
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#0B1F3A]">
                        Enquiry Ready for {submittedData.name}
                      </h3>
                      <p className="mt-1 text-sm text-slate-700">
                        Thank you for your interest in{' '}
                        <strong>{submittedData.configuration}</strong>. Send your enquiry instantly via WhatsApp or email to confirm your visit slot with our team.
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-3">
                    <a
                      href={buildWhatsAppEnquiryUrl(submittedData)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-[#1E8E4E] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#17703D]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Send on WhatsApp
                    </a>
                    <a
                      href={buildMailtoEnquiryUrl(submittedData)}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-[#0B1F3A] bg-white px-5 py-2.5 text-sm font-semibold text-[#0B1F3A] transition-colors hover:bg-[#0B1F3A] hover:text-white"
                    >
                      <Mail className="h-4 w-4" />
                      Send via Email
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedData(null)}
                      className="inline-flex min-h-[44px] items-center px-3 text-sm font-medium text-slate-600 underline underline-offset-4 hover:text-[#0B1F3A] cursor-pointer"
                    >
                      Edit details
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="mt-8 space-y-5"
                >
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="block text-sm font-semibold text-[#0B1F3A]"
                    >
                      Full Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="enquiry-name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => {
                        setFormData((p) => ({ ...p, name: e.target.value }));
                        if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                      }}
                      placeholder="Enter your full name"
                      className={`mt-1.5 w-full rounded-sm border bg-white px-4 py-3 text-sm text-[#0B1F3A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#C99A2E] ${
                        errors.name ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs font-medium text-red-600">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enquiry-phone"
                        className="block text-sm font-semibold text-[#0B1F3A]"
                      >
                        Phone / WhatsApp <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="enquiry-phone"
                        name="phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => {
                          setFormData((p) => ({ ...p, phone: e.target.value }));
                          if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
                        }}
                        placeholder="+91 98XXX XXXXX"
                        className={`mt-1.5 w-full rounded-sm border bg-white px-4 py-3 text-sm text-[#0B1F3A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#C99A2E] ${
                          errors.phone ? 'border-red-500' : 'border-slate-300'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs font-medium text-red-600">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-config"
                        className="block text-sm font-semibold text-[#0B1F3A]"
                      >
                        Preferred Configuration <span className="text-red-600">*</span>
                      </label>
                      <select
                        id="enquiry-config"
                        name="configuration"
                        value={formData.configuration}
                        onChange={(e) => {
                          setFormData((p) => ({
                            ...p,
                            configuration: e.target.value,
                          }));
                          if (errors.configuration) {
                            setErrors((p) => ({ ...p, configuration: undefined }));
                          }
                        }}
                        className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-3 text-sm text-[#0B1F3A] focus:outline-none focus:ring-2 focus:ring-[#C99A2E]"
                      >
                        <option value="General Project Enquiry">
                          General Project Enquiry
                        </option>
                        <option value="Full Floor Plan & Brochure">
                          Full Floor Plan & Brochure
                        </option>
                        {CONFIGURATIONS.map((c) => (
                          <option key={c.id} value={c.name}>
                            {c.name} — {c.builtUpAreaSqFt} sq.ft
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-time"
                      className="block text-sm font-semibold text-[#0B1F3A]"
                    >
                      Preferred Visit Slot
                    </label>
                    <select
                      id="enquiry-time"
                      name="preferredTime"
                      value={formData.preferredTime}
                      onChange={(e) =>
                        setFormData((p) => ({
                          ...p,
                          preferredTime: e.target.value,
                        }))
                      }
                      className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-3 text-sm text-[#0B1F3A] focus:outline-none focus:ring-2 focus:ring-[#C99A2E]"
                    >
                      <option value="Morning (10 AM – 1 PM)">
                        Morning (10 AM – 1 PM)
                      </option>
                      <option value="Afternoon (1 PM – 4 PM)">
                        Afternoon (1 PM – 4 PM)
                      </option>
                      <option value="Evening (4 PM – 7 PM)">
                        Evening (4 PM – 7 PM)
                      </option>
                      <option value="Callback Only">Callback Only</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-message"
                      className="block text-sm font-semibold text-[#0B1F3A]"
                    >
                      Message
                    </label>
                    <textarea
                      id="enquiry-message"
                      name="message"
                      rows={3}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData((p) => ({ ...p, message: e.target.value }))
                      }
                      placeholder="Any questions regarding building availability, home loans, or directions..."
                      className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-4 py-3 text-sm text-[#0B1F3A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#C99A2E]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-[50px] w-full items-center justify-center rounded-sm bg-[#0B1F3A] px-7 py-3 text-sm font-bold text-white transition-colors hover:bg-[#C99A2E] hover:text-[#071526] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99A2E] focus-visible:ring-offset-2"
                  >
                    Submit Enquiry & Request Price Sheet
                  </button>
                </form>
              )}
            </div>

            {/* Right: Corporate Office Info & Interactive Google Map */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-sm border border-slate-200 bg-[#F6F8FA] p-5">
                  <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#0C6E81]">
                    <MapPin className="h-4 w-4" />
                    CORPORATE OFFICE
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#0B1F3A]">
                    {BRAND.officeAddress}
                  </p>
                </div>

                <div className="rounded-sm border border-slate-200 bg-[#F6F8FA] p-5">
                  <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#0C6E81]">
                    <Phone className="h-4 w-4" />
                    PHONE & WHATSAPP
                  </div>
                  <a
                    href={BRAND.phoneHref}
                    className="mt-2.5 block font-display text-lg font-bold text-[#0B1F3A] hover:text-[#0C6E81] tabular-nums"
                  >
                    {BRAND.phoneDisplay}
                  </a>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="mt-1 block text-xs text-slate-600 hover:text-[#0C6E81]"
                  >
                    {BRAND.email}
                  </a>
                </div>
              </div>

              {/* Interactive Google Maps Toggle */}
              <div className="flex flex-1 flex-col overflow-hidden rounded-sm border border-slate-200 bg-white">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-[#F6F8FA] p-2">
                  <div
                    role="tablist"
                    aria-label="Switch Google Map location"
                    className="inline-flex items-center gap-1"
                  >
                    {(Object.keys(MAP_LOCATIONS) as MapTab[]).map((key) => {
                      const loc = MAP_LOCATIONS[key];
                      const selected = mapTab === key;
                      return (
                        <button
                          key={key}
                          type="button"
                          role="tab"
                          aria-selected={selected}
                          onClick={() => setMapTab(key)}
                          className={`rounded-sm px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                            selected
                              ? 'bg-[#0B1F3A] text-white'
                              : 'text-slate-600 hover:bg-white hover:text-[#0B1F3A]'
                          }`}
                        >
                          {loc.label}
                        </button>
                      );
                    })}
                  </div>
                  <a
                    href={activeMap.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-2 text-xs font-semibold text-[#0C6E81] hover:text-[#0B1F3A]"
                  >
                    Open Map
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>

                <div className="relative min-h-[300px] flex-1 bg-slate-100">
                  <iframe
                    key={mapTab}
                    title={`${activeMap.title} on Google Maps`}
                    src={activeMap.embedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full min-h-[300px] w-full border-0"
                  />
                </div>

                <div className="border-t border-slate-100 px-4 py-3 text-xs text-slate-600">
                  <strong className="text-[#0B1F3A]">{activeMap.title}:</strong>{' '}
                  {activeMap.address}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
