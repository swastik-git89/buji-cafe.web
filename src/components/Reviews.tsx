import { useEffect, useState } from 'react';
import { Star, MessageCircleHeart, Send, Loader2 } from 'lucide-react';
import { supabase, type CafeReview } from '../lib/supabase';
import { useFadeIn } from '../lib/hooks';

function Stars({ value, className = 'w-4 h-4' }: { value: number; className?: string }) {
  return (
    <span className="inline-flex gap-0.5" role="img" aria-label={`Rated ${value} out of 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          className={`${className} ${n <= value ? 'fill-glow text-glow' : 'text-coffee-700/25'}`}
          aria-hidden
        />
      ))}
    </span>
  );
}

export default function Reviews() {
  const [reviews, setReviews] = useState<CafeReview[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const { ref, visible } = useFadeIn<HTMLElement>();

  useEffect(() => {
    supabase
      .from('cafe_reviews')
      .select('id, guest_name, rating, comment, created_at')
      .eq('approved', true)
      .order('created_at', { ascending: false })
      .limit(24)
      .then(
        ({ data, error }) => {
          if (error) {
            setLoadError(true);
          } else {
            setReviews(data ?? []);
          }
          setLoading(false);
        },
        () => {
          setLoadError(true);
          setLoading(false);
        },
      );
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setSubmitError(null);
    const { error } = await supabase
      .from('cafe_reviews')
      .insert({ guest_name: name.trim(), rating, comment: comment.trim() });
    setSubmitting(false);
    if (error) {
      setSubmitError('Something went wrong sending your review. Please try again.');
      return;
    }
    setSubmitted(true);
  };

  const fieldClass =
    'w-full rounded-xl border-2 border-coffee-700/20 bg-cream-50 px-4 py-3 text-base text-coffee-700 placeholder:text-coffee-400 focus:border-terracotta-400 focus:outline-none theme-card';

  return (
    <section
      ref={ref}
      id="reviews"
      className={`fade-section ${visible ? 'is-visible' : ''} scroll-mt-20`}
      aria-labelledby="reviews-heading"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <div className="text-center mb-10">
          <p className="font-hand text-2xl text-terracotta-400 mb-1">word of mouth, wall edition</p>
          <h2 id="reviews-heading" className="font-serif text-4xl md:text-5xl font-semibold text-coffee-700 theme-heading">
            What People Say
          </h2>
        </div>

        {loading && (
          <p className="flex items-center justify-center gap-2 text-coffee-600 theme-muted" role="status">
            <Loader2 className="w-5 h-5 animate-spin" aria-hidden /> Fetching reviews…
          </p>
        )}

        {loadError && !loading && (
          <p className="text-center text-coffee-600 theme-muted">
            We couldn't load the reviews right now. Please try again in a bit.
          </p>
        )}

        {!loading && !loadError && reviews.length === 0 && (
          <div className="mx-auto max-w-lg text-center theme-card bg-cream-50 border border-coffee-700/10 rounded-2xl p-8 shadow-sm">
            <MessageCircleHeart className="w-10 h-10 mx-auto text-terracotta-400" aria-hidden />
            <p className="mt-4 font-hand text-2xl text-coffee-600 theme-muted">
              be the first to leave a note on our wall
            </p>
            <p className="mt-2 text-sm text-coffee-500 theme-muted">
              We only publish real reviews from real guests — this wall is empty until you fill it.
            </p>
          </div>
        )}

        {reviews.length > 0 && (
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {reviews.map((review) => (
              <li
                key={review.id}
                className="theme-card bg-cream-50 border border-coffee-700/10 rounded-2xl p-5 shadow-sm"
              >
                <Stars value={review.rating} />
                <p className="mt-3 text-sm md:text-base leading-relaxed text-coffee-600 theme-muted">
                  "{review.comment}"
                </p>
                <p className="mt-3 font-hand text-xl text-coffee-700 theme-heading">
                  — {review.guest_name}
                </p>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-12 mx-auto max-w-xl theme-card bg-cream-50 border border-coffee-700/10 rounded-3xl shadow-md p-6 md:p-8">
          {submitted ? (
            <div className="text-center py-4">
              <p className="font-hand text-3xl text-sage-600">thank you!</p>
              <p className="mt-3 text-sm md:text-base text-coffee-600 theme-muted leading-relaxed">
                Your note is on its way. We read every review and publish them ourselves, so yours
                will appear here once we've had a look (usually within a day or two).
              </p>
            </div>
          ) : (
            <form onSubmit={submit}>
              <h3 className="font-serif text-2xl font-semibold text-coffee-700 theme-heading text-center">
                Write us a note
              </h3>
              <div className="mt-5">
                <label htmlFor="rev-name" className="block text-sm font-bold text-coffee-600 theme-muted mb-1.5">
                  Your name
                </label>
                <input
                  id="rev-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Rahul"
                  autoComplete="name"
                  className={fieldClass}
                  required
                  maxLength={60}
                />
              </div>
              <div className="mt-4">
                <span className="block text-sm font-bold text-coffee-600 theme-muted mb-1.5" id="rev-rating-label">
                  Your rating
                </span>
                <div className="flex gap-1.5" role="radiogroup" aria-labelledby="rev-rating-label">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      role="radio"
                      aria-checked={rating === n}
                      aria-label={`${n} star${n > 1 ? 's' : ''}`}
                      onClick={() => setRating(n)}
                      className="p-1.5 rounded-lg hover:bg-coffee-700/5 transition-colors"
                    >
                      <Star
                        className={`w-8 h-8 ${n <= rating ? 'fill-glow text-glow' : 'text-coffee-700/25'}`}
                        aria-hidden
                      />
                    </button>
                  ))}
                </div>
              </div>
              <div className="mt-4">
                <label htmlFor="rev-comment" className="block text-sm font-bold text-coffee-600 theme-muted mb-1.5">
                  Your review
                </label>
                <textarea
                  id="rev-comment"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="What did you eat, drink, feel?"
                  rows={3}
                  className={`${fieldClass} resize-none`}
                  required
                  maxLength={500}
                />
              </div>
              {submitError && (
                <p className="mt-3 text-sm font-semibold text-terracotta-500" role="alert">
                  {submitError}
                </p>
              )}
              <button
                type="submit"
                disabled={submitting}
                className="mt-5 w-full flex items-center justify-center gap-2 rounded-full bg-coffee-700 px-6 py-3.5 text-base font-bold text-cream-100 shadow-md hover:bg-coffee-600 transition-colors disabled:opacity-60"
              >
                {submitting ? (
                  <Loader2 className="w-5 h-5 animate-spin" aria-hidden />
                ) : (
                  <Send className="w-5 h-5" aria-hidden />
                )}
                {submitting ? 'Sending…' : 'Send review'}
              </button>
              <p className="mt-3 text-center text-xs text-coffee-500 theme-muted">
                Reviews appear after the cafe approves them. No fake reviews here, ever.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
