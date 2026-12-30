import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect } from 'react';
import type { ProjectMedia } from '../data/portfolio';

interface MediaLightboxProps {
  items: ProjectMedia[];
  activeIndex: number;
  title: string;
  onClose: () => void;
  onSelect: (index: number) => void;
}

/**
 * Lightweight accessible fullscreen lightbox for project screenshots, GIFs, and videos.
 * Supports Escape to close and Left/Right arrow keys to browse multiple files.
 */
export function MediaLightbox({
  items,
  activeIndex,
  title,
  onClose,
  onSelect,
}: MediaLightboxProps) {
  const current = items[activeIndex];
  const hasMultiple = items.length > 1;

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (hasMultiple && event.key === 'ArrowRight') {
        onSelect((activeIndex + 1) % items.length);
      }
      if (hasMultiple && event.key === 'ArrowLeft') {
        onSelect((activeIndex - 1 + items.length) % items.length);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, hasMultiple, items.length, onClose, onSelect]);

  if (!current) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${title} media preview`}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-6"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close preview"
        className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/60 text-white transition-colors hover:bg-white hover:text-black"
      >
        <X className="h-5 w-5" aria-hidden="true" />
      </button>

      {hasMultiple ? (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect((activeIndex - 1 + items.length) % items.length);
            }}
            aria-label="Previous media"
            className="absolute left-4 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/60 text-white transition-colors hover:bg-white hover:text-black"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect((activeIndex + 1) % items.length);
            }}
            aria-label="Next media"
            className="absolute right-4 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/60 text-white transition-colors hover:bg-white hover:text-black"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </>
      ) : null}

      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[88vh] w-full max-w-5xl flex-col items-center gap-3"
      >
        {current.type === 'video' ? (
          <video
            src={current.src}
            poster={current.poster || undefined}
            controls
            autoPlay
            playsInline
            className="max-h-[76vh] w-auto max-w-full rounded-xl border border-white/15 bg-black"
          />
        ) : (
          <img
            src={current.src}
            alt={current.alt}
            className="max-h-[76vh] w-auto max-w-full rounded-xl border border-white/15 object-contain"
          />
        )}

        <div className="flex flex-wrap items-center justify-center gap-3 text-center text-sm text-neutral-300">
          <span>{current.caption || current.alt}</span>
          {hasMultiple ? (
            <span className="font-mono text-xs text-neutral-400">
              {activeIndex + 1} / {items.length}
            </span>
          ) : null}
        </div>
      </div>
    </div>
  );
}
