"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useStore } from "@/context/StoreContext";
import { LionLogo } from "./Logo";

type Phase = "loading" | "flying" | "done";

export function Preloader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { catalogReady, siteSettings } = useStore();

  const [phase, setPhase] = useState<Phase>("loading");
  const [minElapsed, setMinElapsed] = useState(false);
  const [flyTransform, setFlyTransform] = useState<string>(
    "translate3d(0px, 0px, 0) scale(4.4)"
  );

  const logoWrapRef = useRef<HTMLDivElement>(null);
  const startedFlyRef = useRef(false);

  const enabled = isHome && siteSettings.showPreloader !== false;

  // Ensure a brief minimum splash on Home so the animation never flickers
  useEffect(() => {
    if (!isHome) return;
    const minTimer = window.setTimeout(() => setMinElapsed(true), 450);
    const maxTimer = window.setTimeout(() => setMinElapsed(true), 3500);
    return () => {
      window.clearTimeout(minTimer);
      window.clearTimeout(maxTimer);
    };
  }, [isHome]);

  // Lock body scroll only while the Home preloader is actively covering the screen
  useEffect(() => {
    if (!enabled || phase === "done") return;
    const prevOverflow = document.body.style.overflow;
    if (phase === "loading") {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = prevOverflow;
    }
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [enabled, phase]);

  // If admin disabled preloader in settings, dismiss immediately once settings arrive
  useEffect(() => {
    if (!isHome) return;
    if (catalogReady && siteSettings.showPreloader === false) {
      startedFlyRef.current = true;
      setPhase("done");
    }
  }, [isHome, catalogReady, siteSettings.showPreloader]);

  // Trigger FLIP fly-to-header animation once catalog is ready & minElapsed is true
  useEffect(() => {
    if (!enabled || startedFlyRef.current) return;
    if (!minElapsed) return;
    if (!catalogReady) {
      const fallback = window.setTimeout(() => {
        if (!startedFlyRef.current) startFly();
      }, 3000);
      return () => window.clearTimeout(fallback);
    }

    startFly();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, catalogReady, minElapsed]);

  function startFly() {
    if (startedFlyRef.current) return;
    startedFlyRef.current = true;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const targetEl = Array.from(
      document.querySelectorAll<HTMLElement>('[data-header-logo-icon="true"]')
    ).find((el) => {
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0;
    });
    const sourceEl = logoWrapRef.current;

    if (!prefersReduced && targetEl && sourceEl) {
      // Hide real header icon briefly during flight for a seamless single-icon handoff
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

  if (!enabled || phase === "done") return null;

  const isFlying = phase === "flying";

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[9999] flex items-center justify-center ${
        isFlying ? "pointer-events-none" : "pointer-events-auto"
      }`}
    >
      {/* Full-screen backdrop matching the exact logo color (#D9FF00) that fades out */}
      <div
        className={`absolute inset-0 bg-[#D9FF00] transition-opacity duration-500 ease-out ${
          isFlying ? "opacity-0" : "opacity-100"
        }`}
      />

      {/* Centered Lion Icon ONLY that shrinks & flies directly into the header icon */}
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
        <LionLogo compact variant="dark" />

        {/* Minimal dark progress bar under the icon on #D9FF00, fades out on flight */}
        <div
          className={`absolute top-full mt-3 h-[1.5px] w-8 overflow-hidden rounded-full bg-black/15 transition-opacity duration-200 ${
            isFlying ? "opacity-0" : "opacity-100"
          }`}
        >
          <div className="h-full w-1/2 animate-[pulse_1.1s_ease-in-out_infinite] rounded-full bg-black/75" />
        </div>
      </div>
    </div>
  );
}
