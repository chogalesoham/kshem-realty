import { MessageCircle, Phone } from 'lucide-react';
import { BRAND } from '../data/kshemData';
import { buildQuickWhatsAppUrl } from '../utils/enquiry';

export function WhatsAppFloat() {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      <a
        href={BRAND.phoneHref}
        aria-label={`Call KSHEM REALTY at ${BRAND.phoneDisplay}`}
        className="group inline-flex h-12 items-center gap-2.5 rounded-full border border-[#C99A2E]/60 bg-gradient-to-r from-[#0B1F3A] to-[#17365F] px-4 text-sm font-semibold text-white shadow-[0_10px_25px_-5px_rgba(11,31,58,0.5)] ring-1 ring-white/15 transition-all duration-300 hover:-translate-y-0.5 hover:from-[#C99A2E] hover:to-[#DFB54B] hover:text-[#071526] hover:shadow-[0_12px_28px_-5px_rgba(201,154,46,0.55)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99A2E] focus-visible:ring-offset-2 sm:px-5"
      >
    
        <Phone className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:rotate-12" />
        <span className="hidden sm:inline whitespace-nowrap">Call Now</span>
      </a>

      <a
        href={buildQuickWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with KSHEM REALTY on WhatsApp"
        className="group inline-flex h-12 items-center gap-2.5 rounded-full bg-gradient-to-r from-[#1E8E4E] to-[#17703D] px-4 text-sm font-semibold text-white shadow-[0_10px_25px_-5px_rgba(30,142,78,0.5)] ring-1 ring-white/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-5px_rgba(30,142,78,0.6)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99A2E] focus-visible:ring-offset-2 sm:px-5"
      >
        <MessageCircle className="h-5 w-5 shrink-0 transition-transform duration-300 group-hover:scale-110" />
        <span className="hidden sm:inline whitespace-nowrap">WhatsApp Us</span>
      </a>
    </div>
  );
}
