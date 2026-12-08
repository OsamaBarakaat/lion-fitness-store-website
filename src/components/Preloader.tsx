"use client";

import React, { useEffect, useRef, useState } from "react";
import { useStore } from "@/context/StoreContext";
import { LionLogo } from "./Logo";

type Phase = "loading" | "flying" | "done";

export function Preloader() {
  const { catalogReady } = useStore();
  const [phase, setPhase] = useState<Phase>("loading");
  const [minElapsed, setMinElapsed] = useState(false);
  const [flyTransform, setFlyTransform] = useState<string>(
    "translate3d(0px, 0px, 0) scale(1.6)"
  );

  const logoWrapRef = useRef<HTMLDivElement>(null);
  const startedFlyRef = useRef(false);

  // Ensure a brief minimum splash so the animation never flickers
  useEffect(() => {
    const minTimer = window.setTimeout(() => setMinElapsed(true), 500);
    // Safety fallback if the API takes too long
    const maxTimer = window.setTimeout(() => setMinElapsed(true), 3500);
    return () => {
      window.clearTimeout(minTimer);
      window.clearTimeout(maxTimer);
    };
  }, []);

  // Lock body scroll while preloader is covering the screen
  useEffect(() => {
    if (phase === "done") return;
    const prevOverflow = document.body.style.overflow;
    if (phase === "loading") {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = prevOverflow;
    }
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [phase]);

  // Trigger FLIP fly-to-header animation once catalog is ready & minElapsed is true
  useEffect(() => {
    if (startedFlyRef.current) return;
    if (!minElapsed) return;
    if (!catalogReady) {
      // If catalogReady is still false after 3.5s, allow proceeding anyway
      const fallback = window.setTimeout(() => {
        if (!startedFlyRef.current) startFly();
      }, 3000);
      return () => window.clearTimeout(fallback);
    }

    startFly();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [catalogReady, minElapsed]);

  function startFly() {
    if (startedFlyRef.current) return;
    startedFlyRef.current = true;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const targetEl = document.querySelector<HTMLElement>('[data-header-logo="true"]');
    const sourceEl = logoWrapRef.current;

    if (!prefersReduced && targetEl && sourceEl) {
      // Hide real header logo briefly during flight for a seamless single-logo handoff
      targetEl.style.opacity = "0";

      const targetRect = targetEl.getBoundingClientRect();
      const sourceCenterX = window.innerWidth / 2;
      const sourceCenterY = window.innerHeight / 2;
      const targetCenterX = targetRect.left + targetRect.width / 2;
      const targetCenterY = targetRect.top + targetRect.height / 2;

      const dx = Math.round(targetCenterX - sourceCenterX);
      const dy = Math.round(targetCenterY - sourceCenterY);

      setPhase("flying");
      requestAnimationFrame(() => {
        setFlyTransform(`translate3d(${dx}px, ${dy}px, 0) scale(1)`);
      });

      window.setTimeout(() => {
        targetEl.style.opacity = "1";
        setPhase("done");
      }, 720);
    } else {
      setPhase("flying");
      window.setTimeout(() => {
        if (targetEl) targetEl.style.opacity = "1";
        setPhase("done");
      }, 350);
    }
  }

  if (phase === "done") return null;

  const isFlying = phase === "flying";

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[9999] flex items-center justify-center ${
        isFlying ? "pointer-events-none" : "pointer-events-auto"
      }`}
    >
      {/* Backdrop layer that fades out smoothly */}
      <div
        className={`absolute inset-0 bg-[#070A07] transition-opacity duration-500 ease-out ${
          isFlying ? "opacity-0" : "opacity-100"
        }`}
      >
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-72 w-72 rounded-full bg-[#D9FF00]/10 blur-[110px]" />
      </div>

      {/* Centered Logo that flies to the header */}
      <div
        ref={logoWrapRef}
        style={{
          transform: flyTransform,
          transition: isFlying
            ? "transform 700ms cubic-bezier(0.22, 1, 0.36, 1)"
            : "none",
          transformOrigin: "center center",
        }}
        className="relative z-10 flex flex-col items-center will-change-transform"
      >
        <div
          className={`transition-all duration-300 ${
            isFlying ? "" : "drop-shadow-[0_0_28px_rgba(217,255,0,0.22)]"
          }`}
        >
          <LionLogo />
        </div>

        {/* Subtle loading bar under the logo, fades out as soon as flight starts */}
        <div
          className={`mt-5 h-0.5 w-28 overflow-hidden rounded-full bg-white/10 transition-opacity duration-200 ${
            isFlying ? "opacity-0" : "opacity-100"
          }`}
        >
          <div className="h-full w-1/2 animate-[pulse_1.1s_ease-in-out_infinite] rounded-full bg-[#D9FF00]" />
        </div>
      </div>
    </div>
  );
}
