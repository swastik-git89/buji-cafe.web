import { useCallback, useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight, MapPin, RotateCw } from 'lucide-react';
import {
  GALLERY_PHOTOS,
  GALLERY_FILTERS,
  type GalleryFilter,
  type GalleryPhoto,
} from '../data/galleryData';
import { useFadeIn } from '../lib/hooks';

const TILT_CLASSES = ['-rotate-2', 'rotate-1', 'rotate-2', '-rotate-1', 'rotate-3', '-rotate-3'];

function Polaroid({
  photo,
  tiltClass,
  onOpen,
}: {
  photo: GalleryPhoto;
  tiltClass: string;
  onOpen: () => void;
}) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      className={`polaroid ${tiltClass} cursor-pointer select-none`}
      onClick={() => setFlipped((f) => !f)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setFlipped((f) => !f);
        }
      }}
      tabIndex={0}
      role="button"
      aria-pressed={flipped}
      aria-label={`Photo: ${photo.alt}. Activate to flip and read the handwritten caption.`}
    >
      <span className="pinned bg-terracotta-400 border border-coffee-700/30" aria-hidden />
      <div className="polaroid-flip aspect-square">
        <div className="polaroid-face absolute inset-0">
          <img
            src={photo.src}
            alt={photo.alt}
            className="w-full h-full object-cover rounded-sm"
            loading="lazy"
          />
        </div>
        <div className="polaroid-face polaroid-back absolute inset-0 bg-cream-100 rounded-sm grid place-items-center p-4">
          <p className="font-hand text-2xl text-coffee-700 text-center leading-snug rotate-[-2deg]">
            {photo.caption}
          </p>
          <span className="absolute bottom-2 left-0 right-0 text-center font-hand text-base text-coffee-500">
            — at Buji
          </span>
        </div>
      </div>
      <div className="absolute bottom-3 left-0 right-0 flex items-center justify-center gap-1.5 text-coffee-500">
        <RotateCw className="w-3.5 h-3.5" aria-hidden />
        <button
          type="button"
          className="text-xs font-bold underline underline-offset-2"
          onClick={(e) => {
            e.stopPropagation();
            onOpen();
          }}
        >
          view
        </button>
      </div>
    </div>
  );
}

function Lightbox({
  photos,
  index,
  onClose,
  onPrev,
  onNext,
}: {
  photos: GalleryPhoto[];
  index: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const photo = photos[index];
  const touchStartX = { current: 0 };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose, onPrev, onNext]);

  return (
    <div
      className="fixed inset-0 z-50 bg-coffee-900/95 flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-label={`Viewing photo ${index + 1} of ${photos.length}`}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - touchStartX.current;
        if (dx > 60) onPrev();
        if (dx < -60) onNext();
      }}
    >
      <div className="flex items-center justify-between px-4 py-3 text-cream-100">
        <span className="text-sm font-semibold">
          {index + 1} / {photos.length}
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close full screen view"
          className="grid place-items-center w-11 h-11 rounded-full bg-cream-100/10 hover:bg-cream-100/25 transition-colors"
        >
          <X className="w-6 h-6" aria-hidden />
        </button>
      </div>

      <div className="flex-1 min-h-0 flex items-center justify-center gap-2 px-2 pb-2">
        <button
          type="button"
          onClick={onPrev}
          aria-label="Previous photo"
          className="shrink-0 grid place-items-center w-12 h-12 rounded-full bg-cream-100/10 hover:bg-cream-100/25 text-cream-100 transition-colors"
        >
          <ChevronLeft className="w-7 h-7" aria-hidden />
        </button>
        <figure className="max-w-3xl w-full text-center">
          <img
            src={photo.src}
            alt={photo.alt}
            className="mx-auto max-h-[70vh] w-auto rounded-lg object-contain shadow-2xl"
          />
          <figcaption className="mt-4 font-hand text-3xl text-cream-100">
            {photo.caption}
          </figcaption>
        </figure>
        <button
          type="button"
          onClick={onNext}
          aria-label="Next photo"
          className="shrink-0 grid place-items-center w-12 h-12 rounded-full bg-cream-100/10 hover:bg-cream-100/25 text-cream-100 transition-colors"
        >
          <ChevronRight className="w-7 h-7" aria-hidden />
        </button>
      </div>
    </div>
  );
}

export default function Gallery() {
  const [filter, setFilter] = useState<GalleryFilter>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const { ref, visible } = useFadeIn<HTMLElement>();

  const shown = GALLERY_PHOTOS.filter((p) => filter === 'All' || p.category === filter);

  const openAt = useCallback(
    (photo: GalleryPhoto) => {
      setLightboxIndex(shown.findIndex((p) => p.id === photo.id));
    },
    [shown],
  );

  const step = useCallback(
    (dir: 1 | -1) => {
      setLightboxIndex((i) =>
        i === null ? null : (i + dir + shown.length) % shown.length,
      );
    },
    [shown.length],
  );

  return (
    <section
      id="gallery"
      ref={ref}
      className={`fade-section ${visible ? 'is-visible' : ''} scroll-mt-20`}
      aria-labelledby="gallery-heading"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <div className="text-center mb-8">
          <p className="font-hand text-2xl text-terracotta-400 mb-1">pinned, scribbled, loved</p>
          <h2 id="gallery-heading" className="font-serif text-4xl md:text-5xl font-semibold text-coffee-700 theme-heading">
            The Memory Wall
          </h2>
          <p className="mt-3 text-sm md:text-base text-coffee-600 theme-muted max-w-xl mx-auto">
            Tap a polaroid to flip it and read the note on the back. Tap "view" for full screen —
            swipe or use the arrows to flip through.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {GALLERY_FILTERS.map((f) => {
            const selected = f === filter;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={selected}
                onClick={() => setFilter(f)}
                className={`rounded-full px-5 py-2.5 text-sm font-bold border-2 transition-all ${
                  selected
                    ? 'bg-sage-500 border-sage-500 text-cream-50 shadow-md'
                    : 'bg-cream-50 border-coffee-700/15 text-coffee-600 hover:border-sage-500 theme-card'
                }`}
              >
                {f === 'All' ? (
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4" aria-hidden />
                    All
                  </span>
                ) : (
                  f
                )}
              </button>
            );
          })}
        </div>

        <div className="columns-2 md:columns-3 lg:columns-4 gap-5 [&>*]:mb-6">
          {shown.map((photo, i) => (
            <Polaroid
              key={photo.id}
              photo={photo}
              tiltClass={TILT_CLASSES[i % TILT_CLASSES.length]}
              onOpen={() => openAt(photo)}
            />
          ))}
        </div>
      </div>

      {lightboxIndex !== null && shown[lightboxIndex] && (
        <Lightbox
          photos={shown}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onPrev={() => step(-1)}
          onNext={() => step(1)}
        />
      )}
    </section>
  );
}
