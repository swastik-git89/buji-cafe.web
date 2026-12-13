import { useState } from 'react';
import { MOODS } from '../data/cafeData';
import { useFadeIn } from '../lib/hooks';

export default function MoodPicker() {
  const [moodIndex, setMoodIndex] = useState<number | null>(null);
  const { ref, visible } = useFadeIn<HTMLElement>();
  const mood = moodIndex !== null ? MOODS[moodIndex] : null;

  return (
    <section
      ref={ref}
      className={`fade-section ${visible ? 'is-visible' : ''} scroll-mt-20`}
      aria-labelledby="mood-heading"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <div className="rounded-3xl bg-sage-400/15 border border-sage-500/25 p-6 md:p-10 relative overflow-hidden">
          <span
            className="absolute top-4 right-6 font-hand text-3xl text-sage-600/60 -rotate-6 hidden sm:block"
            aria-hidden
          >
            prescriptions for the soul ✎
          </span>

          <div className="text-center mb-8">
            <p className="font-hand text-2xl text-terracotta-400 mb-1">the mood doctor is in</p>
            <h2 id="mood-heading" className="font-serif text-3xl md:text-5xl font-semibold text-coffee-700 theme-heading">
              How are you feeling today?
            </h2>
          </div>

          <div className="flex flex-wrap justify-center gap-2.5">
            {MOODS.map((m, i) => {
              const selected = moodIndex === i;
              return (
                <button
                  key={m.mood}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setMoodIndex(i)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm md:text-base font-bold border-2 transition-all ${
                    selected
                      ? 'bg-coffee-700 border-coffee-700 text-cream-100 shadow-md'
                      : 'bg-cream-50 border-coffee-700/15 text-coffee-600 hover:border-terracotta-400 theme-card'
                  }`}
                >
                  <span aria-hidden className="text-lg">{m.emoji}</span>
                  {m.mood}
                </button>
              );
            })}
          </div>

          {mood && (
            <div className="mt-8 mx-auto max-w-lg theme-card bg-cream-50 rounded-2xl border border-coffee-700/15 shadow-md p-6 text-center relative">
              <p className="font-hand text-xl text-coffee-500 theme-muted mb-4 -rotate-1">
                the doctor prescribes…
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="rounded-xl bg-cream-100 border border-coffee-700/10 p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-sage-600 mb-1">
                    Drink
                  </p>
                  <p className="font-serif font-semibold text-lg text-coffee-700 theme-heading">
                    {mood.drink}
                  </p>
                </div>
                <div className="rounded-xl bg-cream-100 border border-coffee-700/10 p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-terracotta-400 mb-1">
                    Dish
                  </p>
                  <p className="font-serif font-semibold text-lg text-coffee-700 theme-heading">
                    {mood.dish}
                  </p>
                </div>
              </div>
              <p className="mt-4 font-hand text-xl text-coffee-600 theme-muted leading-snug">
                {mood.note}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
