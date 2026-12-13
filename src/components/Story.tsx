import { Coffee, Sunrise, HeartHandshake } from 'lucide-react';
import { useFadeIn } from '../lib/hooks';

export default function Story() {
  const { ref, visible } = useFadeIn<HTMLElement>();

  return (
    <section
      id="story"
      ref={ref}
      className={`fade-section ${visible ? 'is-visible' : ''} scroll-mt-20`}
    >
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <div className="grid md:grid-cols-5 gap-10 items-center">
          <div className="md:col-span-2 relative">
            <div className="rounded-3xl overflow-hidden shadow-xl border-4 border-white -rotate-2">
              <img
                src="https://images.pexels.com/photos/36855991/pexels-photo-36855991.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
                alt="Charming vintage cafe corner with floral curtains and rustic wooden furniture"
                className="w-full h-80 object-cover"
                loading="lazy"
              />
            </div>
            <span className="absolute -bottom-5 left-6 font-hand text-2xl text-terracotta-400 rotate-3">
              the reading corner →
            </span>
          </div>

          <div className="md:col-span-3">
            <p className="font-hand text-2xl text-sage-600 mb-1">a note from us</p>
            <h2 className="font-serif text-4xl md:text-5xl font-semibold text-coffee-700 theme-heading leading-tight">
              Our Story
            </h2>

            <div className="mt-6 space-y-4 text-base md:text-lg leading-relaxed text-coffee-600 theme-muted">
              <p>
                Buji began with a simple thought — Bandra has a thousand fast evenings and very few
                slow ones. So we found a spot under an old bungalow's slope-roof shadow, put the
                kettle on, and decided to keep it that way.
              </p>
              <p>
                The chairs don't match. The art on the walls was painted by our friends (and by
                guests, on open-mic nights, after the second coffee). The playlist leans on old
                Hindi film songs when the cook is in a good mood. Nothing here is perfect, and
                that's exactly the point.
              </p>
              <p>
                Come in with a book, a friend, your laptop or your melancholy. We'll save you the
                corner seat.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              {[
                { icon: Coffee, label: 'Small-batch roasts' },
                { icon: Sunrise, label: 'All-day breakfast' },
                { icon: HeartHandshake, label: "Everyone's welcome" },
              ].map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-2 rounded-full bg-cream-50 border border-coffee-700/15 px-4 py-2 text-sm font-semibold text-coffee-600 theme-card"
                >
                  <Icon className="w-4 h-4 text-terracotta-400" aria-hidden />
                  {label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
