"use client";

import { useEffect, useRef, useState } from "react";

export default function GridMotion({
  items = [],
  rows = 4,
  aspectRatio = 1.33,
  gap = 16,
  radius = 14,
  angle = -12,
  speed = 24,
  direction = "alternate",
  parallax = 0.5,
  spotlight = 0.6,
  dim = 0.35,
  fade = 0.5,
  grayscale = false,
  tileColor = "#1E2128",
}) {
  const containerRef = useRef(null);
  const [pointer, setPointer] = useState({ x: 0.5, y: 0.5, active: false });

  useEffect(() => {
    if ((!parallax && !spotlight) || typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    const handleMove = (e) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      setPointer({ x, y, active: true });
    };

    const handleLeave = () => {
      setPointer((prev) => ({ ...prev, active: false }));
    };

    const el = containerRef.current;
    if (!el) return;
    el.addEventListener("mousemove", handleMove, { passive: true });
    el.addEventListener("mouseleave", handleLeave, { passive: true });
    return () => {
      el.removeEventListener("mousemove", handleMove);
      el.removeEventListener("mouseleave", handleLeave);
    };
  }, [parallax, spotlight]);

  const safeItems = items.length > 0 ? items : ["CodeThadam"];
  const offsetX = pointer.active ? (pointer.x - 0.5) * 32 * parallax : 0;
  const offsetY = pointer.active ? (pointer.y - 0.5) * 18 * parallax : 0;

  return (
    <div
      ref={containerRef}
      className="relative h-full w-full overflow-hidden select-none"
      aria-hidden="true"
      style={
        fade > 0
          ? {
              maskImage:
                "radial-gradient(ellipse 78% 76% at 50% 50%, rgba(0,0,0,1) 42%, rgba(0,0,0,0.45) 72%, rgba(0,0,0,0) 100%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 78% 76% at 50% 50%, rgba(0,0,0,1) 42%, rgba(0,0,0,0.45) 72%, rgba(0,0,0,0) 100%)",
            }
          : undefined
      }
    >
      <style>{`
        @keyframes gridMotionLeft {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        @keyframes gridMotionRight {
          0% { transform: translate3d(-50%, 0, 0); }
          100% { transform: translate3d(0, 0, 0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .grid-motion-track {
            animation: none !important;
          }
        }
      `}</style>

      {/* Angled grid wrapper */}
      <div
        className="flex h-[165%] w-[165%] -translate-x-[20%] -translate-y-[20%] flex-col justify-center transition-transform duration-500 ease-out"
        style={{
          gap: `${gap}px`,
          transform: `translate3d(${offsetX}px, ${offsetY}px, 0) rotate(${angle}deg)`,
          filter: grayscale ? "grayscale(100%)" : undefined,
        }}
      >
        {Array.from({ length: rows }).map((_, rowIdx) => {
          const isReverse =
            direction === "alternate" ? rowIdx % 2 === 1 : direction === "right";
          const rowDuration = Math.max(18, speed * 1.6 + rowIdx * 5);
          const rotated = [
            ...safeItems.slice((rowIdx * 2) % safeItems.length),
            ...safeItems.slice(0, (rowIdx * 2) % safeItems.length),
          ];
          const doubled = [...rotated, ...rotated];

          return (
            <div
              key={rowIdx}
              className="grid-motion-track flex w-max shrink-0 items-stretch"
              style={{
                gap: `${gap}px`,
                animation: `${isReverse ? "gridMotionRight" : "gridMotionLeft"} ${rowDuration}s linear infinite`,
              }}
            >
              {doubled.map((item, itemIdx) => {
                const isImageUrl = typeof item === "string";
                return (
                  <div
                    key={`${rowIdx}-${itemIdx}`}
                    className="relative shrink-0 overflow-hidden border border-white/10 shadow-lg"
                    style={{
                      width: "190px",
                      aspectRatio: String(aspectRatio),
                      borderRadius: `${radius}px`,
                      backgroundColor: tileColor,
                    }}
                  >
                    {isImageUrl ? (
                      <img
                        src={item}
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-cover object-center opacity-90"
                      />
                    ) : (
                      item
                    )}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>

      {/* Subtle transparent dim & radial spotlight overlay */}
      {(dim > 0 || spotlight > 0) && (
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle 280px at ${pointer.x * 100}% ${pointer.y * 100}%, rgba(0, 0, 0, ${Math.max(0, dim - spotlight * 0.35)}) 0%, rgba(0, 0, 0, ${Math.min(0.65, dim + 0.2)}) 100%)`,
          }}
        />
      )}
    </div>
  );
}
