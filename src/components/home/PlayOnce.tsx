"use client";

import { useEffect, useRef } from "react";

/**
 * A short clip that plays once, muted, when it comes into view, and stops on
 * its last frame. Never shown wider than its own size. With reduced motion,
 * or without JavaScript, the first frame stays as a picture.
 */
export function PlayOnce({ src, poster, alt, width, height }: { src: string; poster: string; alt: string; width: number; height: number }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          io.disconnect();
          v.play().catch(() => {});
        }
      },
      { threshold: 0.6 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      playsInline
      preload="none"
      width={width}
      height={height}
      aria-label={alt}
      className="block h-auto w-full"
      style={{ maxWidth: width }}
    />
  );
}
