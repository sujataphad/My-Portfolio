"use client";

import { useEffect, useRef } from "react";

export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    document.documentElement.classList.add("has-cursor");

    let x = -100,
      y = -100,
      rx = -100,
      ry = -100,
      dotScale = 1,
      targetDotScale = 1,
      ringScale = 1,
      targetRingScale = 1,
      visible = false,
      initialized = false,
      lastTime = performance.now(),
      frame = 0;

    const updateOpacity = () => {
      if (dot.current) dot.current.style.opacity = visible ? "1" : "0";
      if (ring.current) ring.current.style.opacity = visible ? "0.6" : "0";
    };

    const move = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;

      // Snap ring to cursor on the very first move so it doesn't fly in from the corner
      if (!initialized) {
        rx = x;
        ry = y;
        initialized = true;
      }

      if (!visible) {
        visible = true;
        updateOpacity();
      }

      const isInteractive =
        e.target instanceof Element &&
        Boolean(
          e.target.closest(
            "a, button, [role='button'], input, textarea, select",
          ),
        );

      targetDotScale = isInteractive ? 0.6 : 1;
      targetRingScale = isInteractive ? 1.5 : 1;
    };

    const down = () => {
      targetDotScale *= 0.8;
      targetRingScale *= 0.85;
    };

    const up = (e: MouseEvent) => {
      const isInteractive =
        e.target instanceof Element &&
        Boolean(
          e.target.closest(
            "a, button, [role='button'], input, textarea, select",
          ),
        );
      targetDotScale = isInteractive ? 0.6 : 1;
      targetRingScale = isInteractive ? 1.5 : 1;
    };

    const leave = () => {
      visible = false;
      updateOpacity();
    };

    const animate = (now: number) => {
      const dt = Math.min((now - lastTime) / 16.67, 3);
      lastTime = now;

      const follow = 1 - Math.pow(1 - 0.18, dt);
      const scaleEase = 1 - Math.pow(1 - 0.2, dt);

      rx += (x - rx) * follow;
      ry += (y - ry) * follow;
      dotScale += (targetDotScale - dotScale) * scaleEase;
      ringScale += (targetRingScale - ringScale) * scaleEase;

      if (dot.current) {
        dot.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${dotScale})`;
      }
      if (ring.current) {
        ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%) scale(${ringScale})`;
      }

      frame = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);
    document.addEventListener("mouseleave", leave);
    frame = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
      document.removeEventListener("mouseleave", leave);
      cancelAnimationFrame(frame);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none hidden pointer-fine:block">
      <div
        ref={dot}
        className="fixed left-0 top-0 z-[100] size-1.5 rounded-full bg-deep-mauve opacity-0 transition-opacity duration-200 will-change-transform"
      />
      <div
        ref={ring}
        className="fixed left-0 top-0 z-[99] size-10 text-mauve opacity-0 transition-opacity duration-200 will-change-transform"
      >
        <svg
          viewBox="0 0 32 32"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          className="size-full animate-[spin_10s_linear_infinite]"
        >
          <path d="M16 2 C16 12, 20 16, 30 16 C20 16, 16 20, 16 30 C16 20, 12 16, 2 16 C12 16, 16 12, 16 2 Z" />
        </svg>
      </div>
    </div>
  );
}
