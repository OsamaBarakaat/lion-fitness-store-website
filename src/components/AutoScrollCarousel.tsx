"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useStore } from "@/context/StoreContext";

interface AutoScrollCarouselProps {
  children: React.ReactNode;
  autoIntervalMs?: number;
  stepPx?: number;
  showProgress?: boolean;
  className?: string;
}

export function AutoScrollCarousel({
  children,
  autoIntervalMs = 3200,
  stepPx = 300,
  showProgress = true,
  className = "",
}: AutoScrollCarouselProps) {
  const { dir } = useStore();
  const trackRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0.25);

  const updateProgress = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 4) {
      setProgress(1);
      return;
    }
    const current = Math.abs(el.scrollLeft);
    const ratio = Math.min(1, Math.max(0.15, (current + el.clientWidth * 0.25) / (maxScroll + el.clientWidth * 0.25)));
    setProgress(ratio);
  }, []);

  const scrollStep = useCallback(
    (direction: "next" | "prev") => {
      const el = trackRef.current;
      if (!el) return;
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll <= 4) return;

      const delta =
        direction === "next"
          ? dir === "rtl"
            ? -stepPx
            : stepPx
          : dir === "rtl"
          ? stepPx
          : -stepPx;

      const currentAbs = Math.abs(el.scrollLeft);
      if (direction === "next" && currentAbs >= maxScroll - 12) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else if (direction === "prev" && currentAbs <= 12) {
        el.scrollTo({ left: dir === "rtl" ? -maxScroll : maxScroll, behavior: "smooth" });
      } else {
        el.scrollBy({ left: delta, behavior: "smooth" });
      }
    },
    [dir, stepPx]
  );

  useEffect(() => {
    updateProgress();
  }, [updateProgress, children]);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      scrollStep("next");
    }, autoIntervalMs);
    return () => clearInterval(id);
  }, [paused, autoIntervalMs, scrollStep]);

  return (
    <div
      className={`group/carousel relative ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
    >
      {/* Scrollable Horizontal Track — generous py-3 px-1 prevents hover lift/border/shadow clipping */}
      <div
        ref={trackRef}
        onScroll={updateProgress}
        className="no-scrollbar flex gap-3 sm:gap-4 overflow-x-auto scroll-smooth py-3 px-1"
      >
        {children}
      </div>

      {/* Left / Right Controls */}
      <button
        type="button"
        onClick={() => scrollStep("prev")}
        aria-label="Scroll previous"
        className="absolute start-1 top-1/2 z-10 hidden -translate-y-1/2 h-9 w-9 items-center justify-center rounded-full border border-[#243424] bg-[#111611]/95 text-white shadow-md transition hover:border-[#D9FF00] hover:bg-[#D9FF00] hover:text-[#070A07] md:group-hover/carousel:flex"
      >
        {dir === "rtl" ? (
          <ChevronRight className="h-4 w-4" />
        ) : (
          <ChevronLeft className="h-4 w-4" />
        )}
      </button>
      <button
        type="button"
        onClick={() => scrollStep("next")}
        aria-label="Scroll next"
        className="absolute end-1 top-1/2 z-10 hidden -translate-y-1/2 h-9 w-9 items-center justify-center rounded-full border border-[#243424] bg-[#111611]/95 text-white shadow-md transition hover:border-[#D9FF00] hover:bg-[#D9FF00] hover:text-[#070A07] md:group-hover/carousel:flex"
      >
        {dir === "rtl" ? (
          <ChevronLeft className="h-4 w-4" />
        ) : (
          <ChevronRight className="h-4 w-4" />
        )}
      </button>

      {/* Thin Progress Bar Track */}
      {showProgress && (
        <div className="mt-3 h-[3px] w-full overflow-hidden rounded-full bg-[#1E2A1E]">
          <div
            className="h-full rounded-full bg-[#D9FF00] transition-all duration-300"
            style={{ width: `${Math.round(progress * 100)}%` }}
          />
        </div>
      )}
    </div>
  );
}
