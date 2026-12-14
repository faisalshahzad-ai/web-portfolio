import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

interface HorizontalSliderProps<T> {
  items: T[];
  renderItem: (item: T, index: number) => React.ReactNode;
  ariaLabel: string;
  itemWidthClass?: string;
}

export function HorizontalSlider<T>({
  items,
  renderItem,
  ariaLabel,
  itemWidthClass = 'w-[84vw] sm:w-[46vw] lg:w-[36vw] max-w-[460px]',
}: HorizontalSliderProps<T>) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const dragState = useRef({ active: false, startX: 0, scrollLeft: 0, moved: false });

  const updateMetrics = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 4) {
      setProgress(100);
      setCanPrev(false);
      setCanNext(false);
      return;
    }
    const ratio = (el.scrollLeft / maxScroll) * 100;
    setProgress(Math.min(100, Math.max(0, ratio)));
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft < maxScroll - 8);
  }, []);

  useEffect(() => {
    updateMetrics();
    window.addEventListener('resize', updateMetrics);
    return () => window.removeEventListener('resize', updateMetrics);
  }, [items.length, updateMetrics]);

  const scrollByStep = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(280, Math.round(el.clientWidth * 0.72));
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const el = trackRef.current;
    if (!el) return;
    dragState.current = {
      active: true,
      startX: e.clientX,
      scrollLeft: el.scrollLeft,
      moved: false,
    };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.active || !trackRef.current) return;
    const dx = e.clientX - dragState.current.startX;
    if (Math.abs(dx) > 5) dragState.current.moved = true;
    trackRef.current.scrollLeft = dragState.current.scrollLeft - dx;
  };

  const onPointerUp = () => {
    dragState.current.active = false;
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      scrollByStep(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      scrollByStep(-1);
    }
  };

  return (
    <div className="relative">
      <div
        ref={trackRef}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label={ariaLabel}
        onScroll={updateMetrics}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
        onClickCapture={(e) => {
          if (dragState.current.moved) {
            e.preventDefault();
            e.stopPropagation();
            dragState.current.moved = false;
          }
        }}
        data-cursor="Drag"
        className="flex gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory cursor-grab active:cursor-grabbing pb-2 focus-visible:outline-offset-4"
      >
        {items.map((item, idx) => (
          <div key={idx} className={`shrink-0 snap-start ${itemWidthClass}`}>
            {renderItem(item, idx)}
          </div>
        ))}
      </div>

      {/* Carousel Controls & Progress Indicator */}
      <div className="mt-6 flex items-center justify-between gap-6">
        <div className="flex-1 h-[1px] bg-current/15 relative overflow-hidden">
          <div
            className="absolute top-0 left-0 h-full transition-all duration-200"
            style={{
              width: `${Math.max(18, progress)}%`,
              backgroundColor: 'var(--av-accent)',
            }}
          />
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => scrollByStep(-1)}
            disabled={!canPrev}
            aria-label="Previous slides"
            className="w-11 h-11 rounded-full border border-current/25 inline-flex items-center justify-center transition-all duration-200 hover:bg-current/10 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByStep(1)}
            disabled={!canNext}
            aria-label="Next slides"
            className="w-11 h-11 rounded-full border border-current/25 inline-flex items-center justify-center transition-all duration-200 hover:bg-current/10 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
