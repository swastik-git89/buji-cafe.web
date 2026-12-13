import { usePrefersReducedMotion } from '../lib/hooks';
import { CAFE, PLACEHOLDER } from '../data/cafeData';

const HERO_IMAGE =
  'https://images.pexels.com/photos/7898215/pexels-photo-7898215.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

export default function Hero() {
  const reduced = usePrefersReducedMotion();

  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 pt-12 pb-16 md:pt-20 md:pb-24 grid md:grid-cols-2 gap-10 items-center">
        <div className="relative z-10 text-center md:text-left">
          <p className="font-hand text-2xl text-terracotta-400 mb-2 -rotate-2 inline-block">
            welcome to our little corner of
          </p>
          <h1 className="font-serif text-5xl md:text-7xl font-semibold leading-[1.05] text-coffee-700 theme-heading">
            Buji
            <span className="block italic text-terracotta-400">Cafe</span>
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-coffee-600 theme-muted max-w-md mx-auto md:mx-0">
            {CAFE.tagline}
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
            <a
              href="#menu"
              className="inline-flex items-center justify-center rounded-full bg-coffee-700 px-7 py-3.5 text-base font-bold text-cream-100 shadow-lg shadow-coffee-700/20 hover:bg-coffee-600 hover:-translate-y-0.5 transition-all"
            >
              View Menu
            </a>
            <a
              href="#reserve"
              className="inline-flex items-center justify-center rounded-full border-2 border-coffee-700 bg-cream-50 px-7 py-3.5 text-base font-bold text-coffee-700 hover:border-terracotta-400 hover:text-terracotta-400 transition-colors theme-card"
            >
              Reserve a Table
            </a>
          </div>

          <p className="mt-6 font-hand text-xl text-sage-600 rotate-1">
            est. in an old Bandra bungalow ♡
          </p>
        </div>

        <div className="relative flex justify-center">
          <div className="relative w-64 sm:w-80">
            <div className="rounded-3xl overflow-hidden shadow-2xl shadow-coffee-700/25 border-4 border-white rotate-2">
              <img
                src={HERO_IMAGE}
                alt="Warm, cosy coffee shop interior with vintage rustic decor and soft lighting"
                className="w-full h-72 sm:h-96 object-cover"
                loading="eager"
              />
            </div>

            <div className="absolute -bottom-10 -left-8 sm:-left-12">
              <div className="relative bg-cream-50 border border-coffee-700/15 rounded-2xl shadow-lg px-5 pt-5 pb-4 -rotate-6 theme-card">
                {reduced ? (
                  <div className="w-12 h-3 rounded-full bg-coffee-700/25" />
                ) : (
                  <div className="relative h-3" aria-hidden>
                    <span className="steam" style={{ left: '30%', animationDelay: '0s' }} />
                    <span className="steam" style={{ left: '50%', animationDelay: '1.2s' }} />
                    <span className="steam" style={{ left: '70%', animationDelay: '2.3s' }} />
                  </div>
                )}
                <svg viewBox="0 0 64 48" className="w-16 h-12 text-coffee-700" fill="none" aria-hidden>
                  <path
                    d="M8 12h36v18a12 12 0 0 1-12 12H20a12 12 0 0 1-12-12V12Z"
                    fill="currentColor"
                    opacity="0.9"
                  />
                  <path
                    d="M44 16h6a8 8 0 0 1 0 16h-6"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <ellipse cx="26" cy="12" rx="18" ry="4" fill="currentColor" opacity="0.55" />
                </svg>
                <span className="absolute -bottom-2 left-4 font-hand text-lg text-coffee-600 theme-muted">
                  freshly brewed
                </span>
              </div>
            </div>

            <div
              className="absolute -top-6 -right-4 font-hand text-2xl text-sage-600 rotate-6"
              aria-hidden
            >
              sea breeze
              <span className="block text-terracotta-400 text-xl -rotate-3">+ good coffee</span>
            </div>
          </div>
        </div>
      </div>

      <p className="sr-only">
        Address note: {CAFE.addressPlaceholder ? PLACEHOLDER : ''} full address to be confirmed —
        {CAFE.addressLine}
      </p>
    </section>
  );
}
