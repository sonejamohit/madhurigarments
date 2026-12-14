import { Children, useCallback, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/utils/format';

interface EditorialCarouselProps {
  children: ReactNode;
  ariaLabel: string;
  /**
   * When true, renders as a touch-sliding carousel on mobile/tablet (< lg)
   * and transitions cleanly to a 4-column editorial grid on desktop.
   * Set false to keep carousel controls active across all breakpoints.
   */
  gridOnDesktop?: boolean;
  className?: string;
}

export function EditorialCarousel({
  children,
  ariaLabel,
  gridOnDesktop = true,
  className,
}: EditorialCarouselProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const items = Children.toArray(children);
  const total = items.length;

  const [activeIndex, setActiveIndex] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(total > 1);
  const [scrollProgress, setScrollProgress] = useState(0);

  const syncScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;

    const maxScroll = Math.max(1, el.scrollWidth - el.clientWidth);
    const current = el.scrollLeft;

    setCanScrollPrev(current > 8);
    setCanScrollNext(current < maxScroll - 8);
    setScrollProgress(Math.min(1, Math.max(0, current / maxScroll)));

    const firstCard = el.firstElementChild as HTMLElement | null;
    if (firstCard) {
      const cardStep = firstCard.offsetWidth + 16;
      const estimatedIndex = Math.round(current / Math.max(1, cardStep));
      setActiveIndex(Math.min(total - 1, Math.max(0, estimatedIndex)));
    }
  }, [total]);

  useEffect(() => {
    syncScrollState();
    window.addEventListener('resize', syncScrollState, { passive: true });
    return () => window.removeEventListener('resize', syncScrollState);
  }, [syncScrollState]);

  const scrollBySlide = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild as HTMLElement | null;
    const step = firstCard ? firstCard.offsetWidth + 16 : el.clientWidth * 0.8;
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  const scrollToIndex = (index: number) => {
    const el = trackRef.current;
    if (!el) return;
    const target = el.children.item(index) as HTMLElement | null;
    if (!target) return;
    el.scrollTo({ left: target.offsetLeft, behavior: 'smooth' });
  };

  return (
    <div className={cn('space-y-5', className)} role="region" aria-roledescription="carousel" aria-label={ariaLabel}>
      {/* Mobile/Tablet Sliding Track (or always-carousel if gridOnDesktop=false) */}
      <div
        ref={trackRef}
        onScroll={syncScrollState}
        className={cn(
          'flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar pb-1 -mx-5 px-5 sm:-mx-8 sm:px-8',
          gridOnDesktop && 'lg:mx-0 lg:px-0 lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible'
        )}
      >
        {items.map((child, idx) => (
          <div
            key={idx}
            className={cn(
              'shrink-0 snap-start w-[76%] xs:w-[72%] sm:w-[46%]',
              gridOnDesktop ? 'lg:w-auto' : 'lg:w-[29%]'
            )}
          >
            {child}
          </div>
        ))}
      </div>

      {/* Sliding Progress & Arrow Controls */}
      <div
        className={cn(
          'flex items-center justify-between gap-4 pt-1',
          gridOnDesktop && 'lg:hidden'
        )}
      >
        {/* Minimal Hairline Progress + Tappable Segment Dots */}
        <div className="flex-1 flex items-center gap-3">
          <div className="relative h-[2px] flex-1 bg-stone overflow-hidden">
            <div
              className="absolute inset-y-0 left-0 bg-charcoal transition-all duration-200 ease-out"
              style={{
                width: `${Math.max(25, (1 / Math.max(1, total)) * 100 + scrollProgress * (100 - (1 / Math.max(1, total)) * 100))}%`,
              }}
            />
          </div>

          <div className="flex items-center gap-1.5" aria-label="Slide indicators">
            {items.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => scrollToIndex(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={cn(
                  'h-1.5 rounded-full transition-all duration-300 cursor-pointer',
                  activeIndex === idx ? 'w-4 bg-charcoal' : 'w-1.5 bg-stone hover:bg-olive'
                )}
              />
            ))}
          </div>
        </div>

        {/* Prev / Next Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => scrollBySlide(-1)}
            disabled={!canScrollPrev}
            aria-label="Previous slide"
            className="flex h-9 w-9 items-center justify-center border border-stone bg-white/80 text-charcoal transition-colors hover:border-charcoal disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollBySlide(1)}
            disabled={!canScrollNext}
            aria-label="Next slide"
            className="flex h-9 w-9 items-center justify-center border border-stone bg-white/80 text-charcoal transition-colors hover:border-charcoal disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
