import { MessageCircle } from 'lucide-react';
import {
  getWhatsAppNumber,
  getWhatsAppUrl,
  isPlaceholderWhatsApp,
} from '../config/academy';

export function WhatsAppFloat() {
  const href = getWhatsAppUrl();
  const isPlaceholder = isPlaceholderWhatsApp(getWhatsAppNumber());

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={
        isPlaceholder
          ? 'Contact Sharma SSC Academy on WhatsApp (demo placeholder number)'
          : 'Contact Sharma SSC Academy on WhatsApp'
      }
      title={
        isPlaceholder
          ? 'WhatsApp link (demo placeholder number — set VITE_WHATSAPP_NUMBER before launch)'
          : 'Chat on WhatsApp'
      }
      className="fixed right-4 bottom-4 z-40 inline-flex h-12 items-center gap-2 rounded-full bg-[#15803D] px-4 text-sm font-semibold text-white shadow-[0_8px_22px_rgba(20,43,75,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#166534] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142B4B] sm:right-6 sm:bottom-6 sm:px-5"
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline whitespace-nowrap">WhatsApp</span>
    </a>
  );
}
