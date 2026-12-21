import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  GALLERY_ITEMS,
  type GalleryCategory,
  type GalleryItem,
} from '../data/kshemData';

export function GallerySection() {
  const [category, setCategory] = useState<GalleryCategory>('families');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const items: GalleryItem[] = GALLERY_ITEMS.filter(
    (item) => item.category === category
  );

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % items.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, items.length]);

  const activeItem = lightboxIndex !== null ? items[lightboxIndex] : null;

  return (
    <section
      id="gallery"
      className="bg-white py-20 lg:py-28 border-t border-slate-100"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#0C6E81]">
              REAL MOMENTS & ARCHITECTURE
            </p>
            <h2
              className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0B1F3A] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Real Families, Verified Registrations
            </h2>
            <div className="mt-4 h-[3px] w-14 bg-[#C99A2E]" aria-hidden="true" />
            <p className="mt-4 text-base text-slate-600">
              Authentic moments captured with KSHEM REALTY homebuyers at the Joint Sub-Registrar Office and our Thane corporate office, alongside actual architectural elevations of the complex.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Gallery categories"
            className="inline-flex items-center gap-1 rounded-full bg-[#F6F8FA] p-1.5 border border-slate-200 self-start lg:self-end"
          >
            <button
              type="button"
              role="tab"
              aria-selected={category === 'families'}
              onClick={() => {
                setCategory('families');
                setLightboxIndex(null);
              }}
              className={`rounded-full px-5 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99A2E] ${
                category === 'families'
                  ? 'bg-[#0B1F3A] text-white'
                  : 'text-slate-600 hover:text-[#0B1F3A]'
              }`}
            >
              Happy Families (10)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={category === 'architecture'}
              onClick={() => {
                setCategory('architecture');
                setLightboxIndex(null);
              }}
              className={`rounded-full px-5 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99A2E] ${
                category === 'architecture'
                  ? 'bg-[#0B1F3A] text-white'
                  : 'text-slate-600 hover:text-[#0B1F3A]'
              }`}
            >
              Architecture (6)
            </button>
          </div>
        </div>

        {/* Clean responsive gallery grid preserving 100% original faces with object-top */}
        <div
          className={`mt-12 grid gap-5 ${
            category === 'families'
              ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-5'
              : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              aria-label={`View ${item.title}: ${item.subtitle}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-2.5 text-left shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#C99A2E]/80 hover:shadow-lg cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99A2E]"
            >
              <div
                className={`relative w-full overflow-hidden rounded-xl bg-slate-100 ${
                  category === 'families' ? 'aspect-[4/5]' : 'aspect-[16/10]'
                }`}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${
                    category === 'families' ? 'object-top' : 'object-center'
                  }`}
                />
              </div>
              <div className="px-2 pt-3 pb-1.5">
                <h3 className="font-display text-sm font-bold text-[#0B1F3A] truncate">
                  {item.title}
                </h3>
                <p className="mt-0.5 text-xs text-slate-500 truncate">
                  {item.subtitle}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#071526]/95 p-4 backdrop-blur-xs"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-[#0B1F3A] shadow-2xl border border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5">
              <div className="min-w-0">
                <h3 className="font-display text-base font-bold text-white truncate">
                  {activeItem.title}
                </h3>
                <p className="text-xs text-slate-300 truncate">
                  {activeItem.subtitle} · {lightboxIndex + 1} of {items.length}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close image preview"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 text-white hover:bg-white/10 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative flex flex-1 items-center justify-center bg-[#071526] p-3 sm:p-5">
              <img
                src={activeItem.src}
                alt={activeItem.alt}
                referrerPolicy="no-referrer"
                className="max-h-[68vh] w-auto max-w-full rounded-xl object-contain"
              />

              <button
                type="button"
                aria-label="Previous photograph"
                onClick={() =>
                  setLightboxIndex((lightboxIndex - 1 + items.length) % items.length)
                }
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#0B1F3A]/85 text-white border border-white/20 hover:bg-[#C99A2E] hover:text-[#071526] transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                aria-label="Next photograph"
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % items.length)
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#0B1F3A]/85 text-white border border-white/20 hover:bg-[#C99A2E] hover:text-[#071526] transition-colors cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
