"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function Slideshow({
  images,
  alt,
  framed = false,
}: {
  images: string[];
  alt: string;
  framed?: boolean;
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (
      images.length < 2 ||
      paused ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const id = setInterval(() => setIndex((i) => (i + 1) % images.length), 3500);
    return () => clearInterval(id);
  }, [images.length, paused]);

  const prev = () => setIndex((i) => (i - 1 + images.length) % images.length);
  const next = () => setIndex((i) => (i + 1) % images.length);

  const slideshow = (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className={`group relative aspect-video w-full overflow-hidden bg-champagne ${
        framed ? "rounded-[18px]" : ""
      }`}
    >
      {images.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt={`${alt} screenshot ${i + 1}`}
          fill
          sizes="(min-width: 768px) 672px, 100vw"
          className={`object-cover object-top transition-all duration-700 ease-out ${
            i === index ? "scale-100 opacity-100" : "scale-[1.02] opacity-0"
          }`}
        />
      ))}

      {/* Soft prev/next buttons (only when multiple images) */}
      {images.length > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              prev();
            }}
            aria-label="Previous screenshot"
            className="absolute left-3 top-1/2 z-20 flex size-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/50 bg-cream/80 text-xs text-deep-mauve opacity-0 backdrop-blur-sm transition-all duration-300 hover:bg-cream group-hover:opacity-100"
          >
            ←
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              next();
            }}
            aria-label="Next screenshot"
            className="absolute right-3 top-1/2 z-20 flex size-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/50 bg-cream/80 text-xs text-deep-mauve opacity-0 backdrop-blur-sm transition-all duration-300 hover:bg-cream group-hover:opacity-100"
          >
            →
          </button>

          {/* Minimal pill indicators */}
          <div className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-white/40 bg-cream/75 px-2.5 py-1.5 backdrop-blur-sm">
            {images.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setIndex(i);
                }}
                aria-label={`Show screenshot ${i + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === index
                    ? "w-4 bg-deep-mauve"
                    : "w-1.5 bg-mauve/40 hover:bg-mauve/70"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );

  if (!framed) return slideshow;

  return (
    <div className="rounded-[24px] border border-white/60 bg-white/45 p-2 shadow-[0_18px_40px_-15px_rgba(92,70,58,0.18)] backdrop-blur-sm">
      {slideshow}
    </div>
  );
}