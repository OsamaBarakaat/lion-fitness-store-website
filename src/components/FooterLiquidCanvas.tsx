"use client";

import React, { useEffect, useRef } from "react";

interface LavaBlob {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  phase: number;
  color: string;
}

const LAVA_COLORS = [
  "rgba(11, 122, 47, 0.55)",
  "rgba(36, 216, 0, 0.35)",
  "rgba(217, 255, 0, 0.28)",
  "rgba(11, 95, 38, 0.5)",
];

export function FooterLiquidCanvas({
  pointerRef,
}: {
  pointerRef: React.MutableRefObject<{
    x: number;
    y: number;
    active: boolean;
    ripples: Array<{ x: number; y: number; r: number; alpha: number }>;
  }>;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let width = 0;
    let height = 0;
    const smoothPointer = { x: 0, y: 0, r: 0 };

    const blobs: LavaBlob[] = Array.from({ length: 11 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.35,
      vy: (i % 2 === 0 ? -1 : 1) * (0.25 + Math.random() * 0.35),
      r: 38 + Math.random() * 44,
      phase: Math.random() * Math.PI * 2,
      color: LAVA_COLORS[i % LAVA_COLORS.length],
    }));

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      blobs.forEach((b) => {
        if (b.x <= 1) b.x *= width;
        if (b.y <= 1) b.y *= height;
      });
    };

    resize();
    window.addEventListener("resize", resize);

    let time = 0;
    const draw = () => {
      time += 0.015;
      ctx.clearRect(0, 0, width, height);

      // Heated lava-lamp base pools along bottom & top
      const basePool = ctx.createLinearGradient(0, height - 70, 0, height);
      basePool.addColorStop(0, "rgba(11, 122, 47, 0)");
      basePool.addColorStop(1, "rgba(11, 122, 47, 0.38)");
      ctx.fillStyle = basePool;
      ctx.fillRect(0, height - 70, width, 70);

      // Update & draw buoyant wax blobs (they merge via the SVG gooey filter)
      for (const b of blobs) {
        b.x += b.vx + Math.sin(time + b.phase) * 0.25;
        b.y += b.vy;

        // Gentle horizontal wrap
        if (b.x < -b.r) b.x = width + b.r;
        if (b.x > width + b.r) b.x = -b.r;

        // Thermal convection bounce at top & bottom
        if (b.y < b.r * 0.5) {
          b.y = b.r * 0.5;
          b.vy = Math.abs(b.vy) * (0.85 + Math.random() * 0.3);
        } else if (b.y > height - b.r * 0.5) {
          b.y = height - b.r * 0.5;
          b.vy = -Math.abs(b.vy) * (0.85 + Math.random() * 0.3);
        }

        // Mouse/touch repulsion/attraction swirl
        if (pointerRef.current.active) {
          const dx = pointerRef.current.x - b.x;
          const dy = pointerRef.current.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 180 && dist > 1) {
            b.x += (dx / dist) * 0.45;
            b.y += (dy / dist) * 0.45;
          }
        }

        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fillStyle = b.color;
        ctx.fill();
      }

      // Interactive cursor/touch lava wax blob that merges with nearby blobs
      const targetR = pointerRef.current.active ? 54 : 0;
      smoothPointer.r += (targetR - smoothPointer.r) * 0.1;
      if (pointerRef.current.active) {
        smoothPointer.x += (pointerRef.current.x - smoothPointer.x) * 0.14;
        smoothPointer.y += (pointerRef.current.y - smoothPointer.y) * 0.14;
      }

      if (smoothPointer.r > 2) {
        ctx.beginPath();
        ctx.arc(smoothPointer.x, smoothPointer.y, smoothPointer.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(217, 255, 0, 0.36)";
        ctx.fill();
      }

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, [pointerRef]);

  return (
    <>
      {/* SVG Gooey Filter for authentic Lava Lamp metaball merging */}
      <svg className="pointer-events-none absolute h-0 w-0" aria-hidden="true">
        <defs>
          <filter id="lf-lava-goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="16" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -8"
              result="goo"
            />
          </filter>
        </defs>
      </svg>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{ filter: "url(#lf-lava-goo)" }}
        className="pointer-events-none absolute inset-0 h-full w-full opacity-85"
      />
    </>
  );
}
