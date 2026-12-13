import { useEffect, useState } from 'react';
import { MapPin, Clock, Navigation, Car, TrainFront, BadgeCheck, XCircle } from 'lucide-react';
import { CAFE, HOURS } from '../data/cafeData';
import { useFadeIn } from '../lib/hooks';

function useMumbaiOpenNow() {
  const [state, setState] = useState<{ open: boolean; label: string }>(() => ({
    open: false,
    label: '…',
  }));

  useEffect(() => {
    const compute = () => {
      // Get "now" in India (UTC+5:30) regardless of where the visitor is.
      const nowUtcMinutes = Math.floor(Date.now() / 60000);
      const istMinutes = nowUtcMinutes + 330; // UTC + 5h30m
      const dayMinutes = ((istMinutes % 1440) + 1440) % 1440;
      // Date.now() epoch day 0 is a Thursday; +4 maps 0=Thursday → 0=Sunday index.
      const istDaysSinceEpoch = Math.floor(istMinutes / 1440);
      const sundayIndex = (istDaysSinceEpoch + 4) % 7;

      const today = HOURS[sundayIndex];
      const openToday = today.open ?? null;
      const closeToday = today.close ?? null;

      let open = false;
      if (openToday !== null && closeToday !== null) {
        const openM = openToday * 60;
        const closeM = closeToday * 60;
        open = dayMinutes >= openM && dayMinutes < closeM;
      }

      setState({
        open,
        label: open ? 'Open now' : 'Closed',
      });
    };

    compute();
    const interval = window.setInterval(compute, 60000);
    return () => window.clearInterval(interval);
  }, []);

  return state;
}

export default function Visit() {
  const { ref, visible } = useFadeIn<HTMLElement>();
  const { open, label } = useMumbaiOpenNow();
  const todayIndex = (((Math.floor(Date.now() / 60000) + 330) / 1440 | 0) + 4) % 7;

  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(CAFE.mapQuery)}&output=embed`;
  const directionsHref = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(CAFE.mapQuery)}`;

  return (
    <section
      id="visit"
      ref={ref}
      className={`fade-section ${visible ? 'is-visible' : ''} scroll-mt-20`}
      aria-labelledby="visit-heading"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <div className="text-center mb-10">
          <p className="font-hand text-2xl text-sage-600 mb-1">come find us</p>
          <h2 id="visit-heading" className="font-serif text-4xl md:text-5xl font-semibold text-coffee-700 theme-heading">
            Visit Us
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div className="space-y-5">
            <div className="theme-card bg-cream-50 border border-coffee-700/10 rounded-2xl p-5 shadow-sm">
              <h3 className="flex items-center gap-2 font-serif text-xl font-semibold text-coffee-700 theme-heading">
                <MapPin className="w-5 h-5 text-terracotta-400" aria-hidden />
                Address
              </h3>
              <p className="mt-2 text-sm md:text-base leading-relaxed text-coffee-600 theme-muted">
                {CAFE.addressLine}
              </p>
              {CAFE.addressPlaceholder && (
                <p className="mt-2 inline-flex rounded-full bg-glow/25 border border-glow/60 px-3 py-1 text-xs font-bold text-coffee-700">
                  Placeholder address — update before launch
                </p>
              )}
            </div>

            <div className="theme-card bg-cream-50 border border-coffee-700/10 rounded-2xl p-5 shadow-sm">
              <h3 className="flex items-center justify-between gap-3 font-serif text-xl font-semibold text-coffee-700 theme-heading">
                <span className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-terracotta-400" aria-hidden />
                  Opening Hours
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold border ${
                    open
                      ? 'bg-sage-400/20 border-sage-500/40 text-sage-600'
                      : 'bg-terracotta-400/15 border-terracotta-400/40 text-terracotta-500'
                  }`}
                  role="status"
                >
                  {open ? (
                    <BadgeCheck className="w-4 h-4" aria-hidden />
                  ) : (
                    <XCircle className="w-4 h-4" aria-hidden />
                  )}
                  {label}
                </span>
              </h3>
              <ul className="mt-3 divide-y divide-coffee-700/10">
                {HOURS.map((h, i) => (
                  <li
                    key={h.day}
                    className={`flex items-center justify-between py-1.5 text-sm ${
                      i === todayIndex
                        ? 'font-bold text-coffee-700 theme-heading'
                        : 'text-coffee-600 theme-muted'
                    }`}
                  >
                    <span>
                      {h.day}
                      {i === todayIndex && (
                        <span className="ml-2 font-hand text-base text-terracotta-400">today</span>
                      )}
                    </span>
                    <span>{h.label}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-xs text-coffee-500 theme-muted">
                Times shown in Indian Standard Time.
              </p>
            </div>

            <a
              href={directionsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-full bg-terracotta-400 px-6 py-4 text-base font-bold text-cream-50 shadow-lg shadow-terracotta-400/25 hover:bg-terracotta-500 transition-colors"
            >
              <Navigation className="w-5 h-5" aria-hidden />
              Get Directions
            </a>
          </div>

          <div className="space-y-5">
            <div className="rounded-2xl overflow-hidden border-4 border-white shadow-lg min-h-[280px]">
              <iframe
                title="Map showing Buji Cafe in Bandra West, Mumbai"
                src={mapSrc}
                className="w-full h-[280px] md:h-[320px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="theme-card bg-cream-50 border border-coffee-700/10 rounded-2xl p-4 shadow-sm">
                <h3 className="flex items-center gap-2 text-sm font-bold text-coffee-700 theme-heading">
                  <Car className="w-4 h-4 text-terracotta-400" aria-hidden />
                  Parking
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-coffee-600 theme-muted">
                  {CAFE.parking}
                </p>
              </div>
              <div className="theme-card bg-cream-50 border border-coffee-700/10 rounded-2xl p-4 shadow-sm">
                <h3 className="flex items-center gap-2 text-sm font-bold text-coffee-700 theme-heading">
                  <TrainFront className="w-4 h-4 text-terracotta-400" aria-hidden />
                  Nearest Station
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-coffee-600 theme-muted">
                  {CAFE.nearestStation}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
