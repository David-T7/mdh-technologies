"use client";

import { useEffect, useRef, useState } from "react";
import { SYMBOL } from "@/lib/brand";
import { useHop } from "./useHop";

/*
 * "The stairs were our logo all along." Five loose blocks fall into the exact
 * places of the logo (the kit's own geometry), then the ball lands on the
 * first one and hops up to the top. Once, when it comes into view. White and
 * lime: for blue and Simien Blue grounds.
 */

const pct = (n: number) => `${(n / 120) * 100}%`;
// Where each block starts, before it falls into place (in blocks), and how it's turned
const LOOSE = [
  { dx: -1.4, dy: -2.2, r: -18 },
  { dx: 0.6, dy: -3.1, r: 12 },
  { dx: -0.8, dy: -4.0, r: 22 },
  { dx: 1.5, dy: -2.6, r: -9 },
  { dx: 0.3, dy: -4.6, r: 15 },
];
// The ball: on the first block, then the top of the middle column, then its place in the logo
const BALL_STOPS = [
  { x: 0, y: 41 },
  { x: 41, y: 0 },
  { x: 82, y: 0 },
];

export function LogoReveal({ className = "" }: { className?: string }) {
  const [built, setBuilt] = useState(false);
  const [stop, setStop] = useState(-1); // -1: no ball yet
  const ref = useRef<HTMLDivElement>(null);
  const ballRef = useRef<HTMLSpanElement>(null);
  useHop(ballRef, stop);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timers: number[] = [];
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        if (reduced) {
          setBuilt(true);
          setStop(2);
          return;
        }
        setBuilt(true);
        timers.push(window.setTimeout(() => setStop(0), 1000));
        timers.push(window.setTimeout(() => setStop(1), 1500));
        timers.push(window.setTimeout(() => setStop(2), 2000));
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);

  const b = SYMBOL.blocks[0].size;
  return (
    <div ref={ref} aria-hidden="true" className={`relative aspect-square w-full ${className}`}>
      {SYMBOL.blocks.map((blk, i) => {
        const loose = LOOSE[i];
        return (
          <span
            key={`${blk.x}-${blk.y}`}
            className="absolute block bg-white"
            style={{
              left: pct(blk.x),
              top: pct(blk.y),
              width: pct(blk.size),
              height: pct(blk.size),
              borderRadius: `${(blk.rx / blk.size) * 100}%`,
              transform: built ? "none" : `translate(${loose.dx * 100}%, ${loose.dy * 100}%) rotate(${loose.r}deg)`,
              opacity: built ? 1 : 0,
              transition: "transform 0.75s cubic-bezier(0.34, 1.35, 0.64, 1), opacity 0.3s ease",
              transitionDelay: `${i * 90}ms`,
            }}
          />
        );
      })}
      {stop >= 0 && (
        <span
          ref={ballRef}
          className="absolute block rounded-full bg-lime"
          style={{
            left: pct(BALL_STOPS[stop].x),
            top: pct(BALL_STOPS[stop].y),
            width: pct(b),
            height: pct(b),
            transformOrigin: "50% 100%",
          }}
        />
      )}
    </div>
  );
}
