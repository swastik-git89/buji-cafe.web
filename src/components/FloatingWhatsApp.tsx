import { whatsappLink } from '../data/galleryData';

export const WHATSAPP_MESSAGE = "Hi Buji Cafe! I'd like to know more.";

/** Floating WhatsApp button. Sits above the mobile bottom bar so it never covers it. */
export default function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink(WHATSAPP_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Buji Cafe on WhatsApp"
      className="fixed z-40 bottom-20 sm:bottom-6 right-4 sm:right-6 grid place-items-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-xl shadow-black/25 hover:scale-105 active:scale-95 transition-transform"
    >
      <svg viewBox="0 0 24 24" className="w-7 h-7 fill-current" aria-hidden>
        <path d="M12.04 2a9.9 9.9 0 0 0-8.4 15.2L2.05 22l4.94-1.55A9.9 9.9 0 1 0 12.04 2Zm0 1.8a8.1 8.1 0 1 1-4.1 15.1l-.3-.18-2.9.9.92-2.83-.19-.3A8.1 8.1 0 0 1 12.04 3.8Zm-3.1 3.6c-.2 0-.5.07-.72.34-.24.27-.9.9-.9 2.18 0 1.29.92 2.53 1.05 2.7.13.18 1.82 2.9 4.5 3.94 2.22.87 2.67.7 3.15.65.49-.04 1.57-.64 1.8-1.27.2-.62.2-1.16.14-1.27-.05-.11-.22-.18-.47-.3-.24-.13-1.4-.7-1.62-.77-.22-.08-.38-.12-.54.11-.15.24-.6.8-.74.96-.13.17-.27.2-.5.08-.25-.12-1.03-.39-1.96-1.22-.72-.65-1.2-1.44-1.35-1.68-.13-.24-.01-.37.1-.5.1-.1.24-.27.36-.4.12-.15.16-.25.24-.42.08-.17.04-.32-.02-.45-.05-.12-.53-1.35-.75-1.83-.18-.4-.38-.4-.53-.4h-.06Z" />
      </svg>
    </a>
  );
}
