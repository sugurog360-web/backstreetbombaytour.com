import { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { WalkRoute } from '../data/tours';
import { SafeImage } from './SafeImage';

interface WalkDetailModalProps {
  walk: WalkRoute | null;
  onClose: () => void;
  onEnquire: (walkTitle: string) => void;
}

export function WalkDetailModal({ walk, onClose, onEnquire }: WalkDetailModalProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [walk?.id]);

  useEffect(() => {
    if (!walk) return;

    const total = walk.gallery.length;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && total > 1) {
        setActiveIndex((prev) => (prev + 1) % total);
      } else if (event.key === 'ArrowLeft' && total > 1) {
        setActiveIndex((prev) => (prev - 1 + total) % total);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [walk, onClose]);

  if (!walk) return null;

  const gallery = walk.gallery.length > 0
    ? walk.gallery
    : [{ src: walk.image, alt: walk.imageAlt, caption: walk.title }];
  const current = gallery[Math.min(activeIndex, gallery.length - 1)];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + gallery.length) % gallery.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % gallery.length);
  };

  const objectPosClass =
    current.objectPosition === 'top'
      ? 'object-top'
      : current.objectPosition === 'bottom'
      ? 'object-bottom'
      : 'object-center';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D302E]/70 p-4 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="walk-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-lg border border-[#DCD5C7] bg-[#FFFDF8] text-[#18201E] shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close walk details"
          className="absolute top-3.5 right-3.5 z-20 inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#DCD5C7] bg-[#F8F5EE]/95 text-[#18201E] transition-colors hover:bg-[#EFECE4] cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Main Gallery Frame */}
        <figure className="relative aspect-[16/10] w-full overflow-hidden bg-[#0D302E]">
          <SafeImage
            key={current.src}
            src={current.src}
            alt={current.alt}
            fallbackTitle={walk.title}
            loading="eager"
            className={`h-full w-full object-cover animate-photo-in ${objectPosClass}`}
          />

          {gallery.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous place photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#0D302E]/75 text-[#F8F5EE] transition-colors hover:bg-[#0D302E] cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next place photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#0D302E]/75 text-[#F8F5EE] transition-colors hover:bg-[#0D302E] cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </>
          )}

          <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-black/80 via-black/35 to-transparent px-5 pb-3.5 pt-12 text-xs text-[#F8F5EE]/95">
            <span className="font-medium leading-snug">{current.caption}</span>
            <span className="shrink-0 font-medium tabular-nums text-[#F8F5EE]/85">
              {activeIndex + 1} / {gallery.length}
            </span>
          </figcaption>
        </figure>

        {/* Thumbnail Strip of all places on the route */}
        {gallery.length > 1 && (
          <div className="border-b border-[#DCD5C7] bg-[#EFECE4] px-4 py-3 sm:px-6">
            <div
              className="grid grid-cols-4 gap-2.5"
              role="tablist"
              aria-label="Places along this route"
            >
              {gallery.map((photo, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={photo.src}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveIndex(idx)}
                    className={`group relative aspect-[4/3] overflow-hidden rounded border-2 transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#12413F] opacity-100'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <SafeImage
                      src={photo.src}
                      alt={photo.alt}
                      fallbackTitle={photo.caption}
                      className={`h-full w-full object-cover ${
                        photo.objectPosition === 'top' ? 'object-top' : 'object-center'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Route details */}
        <div className="p-6 sm:p-8">
          <p className="text-xs font-medium text-[#525B57] tabular-nums">
            <span>Route {walk.index}</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>{walk.zone}</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>{walk.categoryLabel}</span>
          </p>

          <h3
            id="walk-modal-title"
            className="mt-2 font-display text-4xl font-semibold tracking-tight text-[#18201E]"
          >
            {walk.title}
          </h3>

          <p className="mt-4 text-[15px] leading-relaxed text-[#525B57]">
            {walk.description}
          </p>

          <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-[#DCD5C7] py-5 sm:grid-cols-3">
            <div>
              <dt className="text-xs font-medium text-[#525B57]">Duration</dt>
              <dd className="mt-1 text-sm font-semibold text-[#18201E] tabular-nums">
                {walk.duration}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-[#525B57]">Best time</dt>
              <dd className="mt-1 text-sm font-semibold text-[#18201E]">{walk.bestTime}</dd>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <dt className="text-xs font-medium text-[#525B57]">Pace</dt>
              <dd className="mt-1 text-sm font-semibold text-[#18201E]">{walk.pace}</dd>
            </div>
          </dl>

          <div className="mt-6">
            <h4 className="text-sm font-semibold text-[#18201E]">Along this route</h4>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#525B57]">
              {walk.highlights.map((point, idx) => (
                <li key={point} className="flex gap-3">
                  <span className="font-medium text-[#12413F] tabular-nums shrink-0">
                    0{idx + 1}.
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 grid gap-3 border-t border-[#DCD5C7] pt-5 text-sm sm:grid-cols-2">
            <div>
              <span className="block text-xs font-medium text-[#525B57]">Starting corner</span>
              <span className="font-medium text-[#18201E]">{walk.meetingArea}</span>
            </div>
            <div>
              <span className="block text-xs font-medium text-[#525B57]">Finishing near</span>
              <span className="font-medium text-[#18201E]">{walk.stationFinish}</span>
            </div>
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={() => onEnquire(walk.title)}
              className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-md bg-[#12413F] px-6 py-3 text-sm font-medium text-[#F8F5EE] transition-colors hover:bg-[#0D302E] whitespace-nowrap cursor-pointer"
            >
              <span>Enquire about {walk.title}</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-12 items-center justify-center rounded-md border border-[#DCD5C7] px-5 py-3 text-sm font-medium text-[#18201E] transition-colors hover:bg-[#EFECE4] whitespace-nowrap cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
