import { Phone, Mail, Instagram, Coffee, MapPin, Car, TrainFront } from 'lucide-react';
import { CAFE } from '../data/cafeData';
import { whatsappLink } from '../data/galleryData';

export default function Footer() {
  return (
    <footer className="relative bg-coffee-700 text-cream-100 mt-8">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="grid place-items-center w-10 h-10 rounded-full bg-cream-100 text-coffee-700">
                <Coffee className="w-5 h-5" aria-hidden />
              </span>
              <span className="font-serif font-semibold text-2xl">Buji Cafe</span>
            </div>
            <p className="mt-4 font-hand text-xl text-glow leading-snug">
              slow coffee, warm people, sea breeze.
            </p>
            <p className="mt-4 flex items-start gap-2 text-sm leading-relaxed text-cream-100/80">
              <MapPin className="w-4 h-4 mt-0.5 shrink-0" aria-hidden />
              {CAFE.addressLine}
              {CAFE.addressPlaceholder && (
                <span className="ml-1 rounded bg-glow/20 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-glow">
                  placeholder
                </span>
              )}
            </p>
          </div>

          <div>
            <h2 className="font-serif text-lg font-semibold text-glow">Talk to us</h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={`tel:+${CAFE.phone}`}
                  className="inline-flex items-center gap-2.5 text-cream-100/90 hover:text-glow transition-colors"
                >
                  <Phone className="w-4 h-4" aria-hidden />
                  +{CAFE.phone} <span className="text-xs text-cream-100/60">(placeholder)</span>
                </a>
              </li>
              <li>
                <a
                  href={whatsappLink("Hi Buji Cafe! I'd like to know more.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-cream-100/90 hover:text-glow transition-colors"
                >
                  <Phone className="w-4 h-4" aria-hidden />
                  WhatsApp us
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CAFE.email}`}
                  className="inline-flex items-center gap-2.5 text-cream-100/90 hover:text-glow transition-colors"
                >
                  <Mail className="w-4 h-4" aria-hidden />
                  {CAFE.email} <span className="text-xs text-cream-100/60">(placeholder)</span>
                </a>
              </li>
              <li>
                <a
                  href={CAFE.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-cream-100/90 hover:text-glow transition-colors"
                >
                  <Instagram className="w-4 h-4" aria-hidden />
                  {CAFE.instagramHandle}{' '}
                  <span className="text-xs text-cream-100/60">(placeholder)</span>
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-serif text-lg font-semibold text-glow">Getting here</h2>
            <ul className="mt-4 space-y-4 text-sm leading-relaxed text-cream-100/85">
              <li className="flex items-start gap-2.5">
                <Car className="w-4 h-4 mt-0.5 shrink-0" aria-hidden />
                {CAFE.parking}
              </li>
              <li className="flex items-start gap-2.5">
                <TrainFront className="w-4 h-4 mt-0.5 shrink-0" aria-hidden />
                {CAFE.nearestStation}
              </li>
            </ul>
            <p className="mt-6 text-xs text-cream-100/60">
              All photos are stock placeholders. Menu items and prices are examples — tell us the
              real ones and we'll swap them in.
            </p>
          </div>
        </div>

        <div className="mt-12 border-t border-cream-100/15 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cream-100/60">
          <p>© {new Date().getFullYear()} Buji Cafe, Bandra. Made with too much coffee.</p>
          <p className="font-hand text-lg text-glow/80">see you at the corner table ☕</p>
        </div>
      </div>
    </footer>
  );
}

