import { Coffee, CalendarCheck, Navigation, Phone } from 'lucide-react';
import { whatsappLink } from '../data/galleryData';
import { WHATSAPP_MESSAGE } from './FloatingWhatsApp';

const ITEMS = [
  { href: '#menu', label: 'Menu', icon: Coffee },
  { href: '#reserve', label: 'Reserve', icon: CalendarCheck },
  { href: '#visit', label: 'Directions', icon: Navigation },
];

export default function MobileBottomBar() {
  return (
    <nav
      aria-label="Quick actions"
      className="sm:hidden fixed bottom-0 inset-x-0 z-40 bg-coffee-700 text-cream-100 border-t border-glow/25 shadow-[0_-4px_20px_rgba(0,0,0,0.25)]"
    >
      <div className="grid grid-cols-5 h-16">
        {ITEMS.map(({ href, label, icon: Icon }) => (
          <a
            key={href}
            href={href}
            className="flex flex-col items-center justify-center gap-1 text-[11px] font-bold min-h-[44px] active:bg-cream-100/10"
          >
            <Icon className="w-5 h-5" aria-hidden />
            {label}
          </a>
        ))}
        <a
          href={whatsappLink(WHATSAPP_MESSAGE)}
          target="_blank"
          rel="noopener noreferrer"
          className="col-span-2 flex items-center justify-center gap-2 text-sm font-bold bg-[#25D366] text-white m-2.5 rounded-full active:scale-95 transition-transform"
        >
          <Phone className="w-5 h-5" aria-hidden />
          WhatsApp
        </a>
      </div>
    </nav>
  );
}
