import { MessageCircle } from 'lucide-react';
import { buildQuickWhatsAppUrl } from '../utils/enquiry';

export function WhatsAppFloat() {
  return (
    <a
      href={buildQuickWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with KSHEM REALTY on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex h-13 items-center gap-2 rounded-full bg-[#1E8E4E] px-4 text-sm font-semibold text-white shadow-lg transition-transform duration-200 hover:scale-105 hover:bg-[#17703D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99A2E] focus-visible:ring-offset-2 sm:px-5"
    >
      <MessageCircle className="h-5 w-5 shrink-0" />
      <span className="hidden sm:inline whitespace-nowrap">WhatsApp Us</span>
    </a>
  );
}
