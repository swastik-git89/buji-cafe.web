import { CalendarDays, Clock, Mic2, Palette, Guitar, Hammer } from 'lucide-react';
import { EVENTS } from '../data/cafeData';
import { useFadeIn } from '../lib/hooks';

const TAG_ICONS: Record<string, typeof Mic2> = {
  'Music & Words': Mic2,
  Workshop: Hammer,
  'Live Music': Guitar,
};

export default function Events() {
  const { ref, visible } = useFadeIn<HTMLElement>();

  return (
    <section
      id="events"
      ref={ref}
      className={`fade-section ${visible ? 'is-visible' : ''} scroll-mt-20`}
      aria-labelledby="events-heading"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <div className="text-center mb-10">
          <p className="font-hand text-2xl text-sage-600 mb-1">something always brewing</p>
          <h2 id="events-heading" className="font-serif text-4xl md:text-5xl font-semibold text-coffee-700 theme-heading">
            Events at Buji
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          {EVENTS.map((event) => {
            const Icon = TAG_ICONS[event.tag] ?? Palette;
            return (
              <article
                key={event.title}
                className="theme-card bg-cream-50 border border-coffee-700/10 rounded-2xl p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all"
              >
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="inline-flex items-center gap-2 rounded-full bg-sage-400/20 border border-sage-500/30 px-3 py-1 text-xs font-bold text-sage-600">
                    <Icon className="w-3.5 h-3.5" aria-hidden />
                    {event.tag}
                  </span>
                  <span className="font-hand text-lg text-terracotta-400">{event.when}</span>
                </div>
                <h3 className="font-serif text-2xl font-semibold text-coffee-700 theme-heading">
                  {event.title}
                </h3>
                <p className="mt-2 text-sm md:text-base leading-relaxed text-coffee-600 theme-muted">
                  {event.desc}
                </p>
                <p className="mt-4 flex items-center gap-2 text-xs font-semibold text-coffee-500 theme-muted">
                  <CalendarDays className="w-4 h-4" aria-hidden />
                  Dates can change — check our Instagram for updates
                </p>
              </article>
            );
          })}
        </div>

        <p className="mt-8 flex items-center justify-center gap-2 text-center text-sm text-coffee-500 theme-muted">
          <Clock className="w-4 h-4 shrink-0" aria-hidden />
          Want to perform, teach or host something? Walk in and talk to us, or DM on Instagram.
        </p>
      </div>
    </section>
  );
}
