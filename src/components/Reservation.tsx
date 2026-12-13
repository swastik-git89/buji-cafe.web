import { useState } from 'react';
import { CalendarDays, Clock, Users, User, Send } from 'lucide-react';
import { CAFE } from '../data/cafeData';
import { whatsappLink } from '../data/galleryData';
import { useFadeIn } from '../lib/hooks';

const TIME_SLOTS = [
  'Breakfast (8:30 – 11:00 am)',
  'Lunch (12:00 – 3:00 pm)',
  'Afternoon (3:00 – 6:00 pm)',
  'Dinner (7:00 – 11:00 pm)',
];

export default function Reservation() {
  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState(TIME_SLOTS[0]);
  const [guests, setGuests] = useState(2);
  const { ref, visible } = useFadeIn<HTMLElement>();

  const message = `Hi Buji Cafe! I'd like to reserve a table.
Name: ${name || '(please add your name)'}
Date: ${date || '(please pick a date)'}
Time: ${time}
Guests: ${guests}`;

  const canSend = name.trim().length > 0 && date !== '';

  const fieldClass =
    'w-full rounded-xl border-2 border-coffee-700/20 bg-cream-50 px-4 py-3 text-base font-semibold text-coffee-700 placeholder:font-normal placeholder:text-coffee-400 focus:border-terracotta-400 focus:outline-none theme-card';
  const labelClass =
    'flex items-center gap-2 text-sm font-bold text-coffee-600 theme-muted mb-1.5';

  return (
    <section
      id="reserve"
      ref={ref}
      className={`fade-section ${visible ? 'is-visible' : ''} scroll-mt-20`}
      aria-labelledby="reserve-heading"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="font-hand text-2xl text-sage-600 mb-1">we'll keep the corner seat</p>
            <h2 id="reserve-heading" className="font-serif text-4xl md:text-5xl font-semibold text-coffee-700 theme-heading">
              Reserve a Table
            </h2>
            <p className="mt-4 text-base md:text-lg leading-relaxed text-coffee-600 theme-muted">
              Fill this in and it becomes a WhatsApp message to the cafe — we'll confirm within the
              hour during opening times. For same-evening tables, a quick call works faster.
            </p>
            <p className="mt-6 font-hand text-2xl text-terracotta-400 rotate-1">
              no deposits, no fuss. just show up hungry.
            </p>
          </div>

          <div className="theme-card bg-cream-50 border border-coffee-700/10 rounded-3xl shadow-md p-6 md:p-8">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (canSend) window.open(whatsappLink(message), '_blank', 'noopener');
              }}
            >
              <div className="mb-4">
                <label htmlFor="res-name" className={labelClass}>
                  <User className="w-4 h-4" aria-hidden /> Your name
                </label>
                <input
                  id="res-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Aisha"
                  autoComplete="name"
                  className={fieldClass}
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label htmlFor="res-date" className={labelClass}>
                    <CalendarDays className="w-4 h-4" aria-hidden /> Date
                  </label>
                  <input
                    id="res-date"
                    type="date"
                    value={date}
                    min={new Date().toISOString().slice(0, 10)}
                    onChange={(e) => setDate(e.target.value)}
                    className={fieldClass}
                    required
                  />
                </div>
                <div>
                  <label htmlFor="res-guests" className={labelClass}>
                    <Users className="w-4 h-4" aria-hidden /> Guests
                  </label>
                  <select
                    id="res-guests"
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className={fieldClass}
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? 'person' : 'people'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mb-6">
                <span className={labelClass} id="res-time-label">
                  <Clock className="w-4 h-4" aria-hidden /> Time
                </span>
                <div
                  className="grid grid-cols-2 gap-2"
                  role="radiogroup"
                  aria-labelledby="res-time-label"
                >
                  {TIME_SLOTS.map((slot) => {
                    const selected = slot === time;
                    return (
                      <button
                        key={slot}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => setTime(slot)}
                        className={`rounded-xl px-3 py-2.5 text-xs md:text-sm font-bold border-2 transition-all ${
                          selected
                            ? 'bg-coffee-700 border-coffee-700 text-cream-100'
                            : 'bg-cream-100 border-coffee-700/15 text-coffee-600 hover:border-terracotta-400 theme-card'
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>

              <a
                href={whatsappLink(message)}
                target="_blank"
                rel="noopener noreferrer"
                aria-disabled={!canSend}
                onClick={(e) => {
                  if (!canSend) e.preventDefault();
                }}
                className={`flex items-center justify-center gap-2 rounded-full px-6 py-4 text-base font-bold shadow-lg transition-all ${
                  canSend
                    ? 'bg-sage-500 text-cream-50 shadow-sage-500/25 hover:bg-sage-600'
                    : 'bg-coffee-700/30 text-coffee-500 pointer-events-none'
                }`}
              >
                <Send className="w-5 h-5" aria-hidden />
                Send reservation on WhatsApp
              </a>
              <p className="mt-3 text-center text-xs text-coffee-500 theme-muted">
                Opens WhatsApp with your details pre-filled. Nothing is sent until you press send
                there.
              </p>
            </form>
          </div>
        </div>
      </div>
      {/* CAFE.phone is used inside whatsappLink; referenced here to keep the placeholder visible in one place */}
      <span className="sr-only">Cafe WhatsApp number: {CAFE.phone} (placeholder)</span>
    </section>
  );
}
