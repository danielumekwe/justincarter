"use client";

import { ReactNode, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface ScrollCarouselProps {
  children: ReactNode;
  variant?: "light" | "dark";
}

export default function ScrollCarousel({
  children,
  variant = "dark",
}: ScrollCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  function updateProgress() {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max <= 0 ? 0 : el.scrollLeft / max);
  }

  function scrollByAmount(direction: 1 | -1) {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: "smooth" });
  }

  const arrowClass =
    variant === "light"
      ? "text-black/50 hover:text-black"
      : "text-white/50 hover:text-white";
  const trackBgClass = variant === "light" ? "bg-black/10" : "bg-white/15";

  return (
    <div>
      <div
        ref={trackRef}
        onScroll={updateProgress}
        className="flex gap-6 overflow-x-auto scroll-smooth pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </div>

      <div className="mt-10 flex items-center gap-4">
        <button
          type="button"
          onClick={() => scrollByAmount(-1)}
          aria-label="Scroll left"
          className={`flex-shrink-0 transition-colors ${arrowClass}`}
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <div className={`relative h-px flex-1 ${trackBgClass}`}>
          <div
            className="absolute inset-y-0 left-0 bg-orange-500 transition-all"
            style={{ width: `${Math.max(progress * 100, 8)}%` }}
          />
        </div>
        <button
          type="button"
          onClick={() => scrollByAmount(1)}
          aria-label="Scroll right"
          className={`flex-shrink-0 transition-colors ${arrowClass}`}
        >
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
