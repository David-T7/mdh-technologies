"use client";

import { type RefObject, useLayoutEffect, useRef } from "react";

/*
 * The ball never slides; it hops (guideline p. 17). Render the ball where it
 * should be now; when `key` changes this animates it from where it was, in an
 * arc, 0.4 s, with a small squash on landing. Nothing if reduced motion.
 */

const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export function useHop(ref: RefObject<HTMLElement | null>, key: unknown, duration = 400) {
  const last = useRef<DOMRect | null>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const now = el.getBoundingClientRect();
    const before = last.current;
    last.current = now;
    if (!before || reduced()) return;
    const dx = before.left - now.left;
    const dy = before.top - now.top;
    if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;
    const lift = Math.min(dy, 0) - Math.max(18, now.height * 0.6);
    el.animate(
      [
        { transform: `translate(${dx}px, ${dy}px)`, easing: "cubic-bezier(0.2, 0.6, 0.35, 1)" },
        { transform: `translate(${dx / 2}px, ${lift}px)`, easing: "cubic-bezier(0.55, 0, 0.8, 0.4)", offset: 0.45 },
        { transform: "translate(0, 0) scale(1.15, 0.84)", offset: 0.88 },
        { transform: "translate(0, 0) scale(1, 1)" },
      ],
      { duration },
    );
  }, [ref, key, duration]);
}

/** A ball that misses a step hops again (guideline p. 3): a short hop up that comes back down */
export function missHop(el: HTMLElement | null) {
  if (!el || reduced()) return;
  const h = Math.max(14, el.getBoundingClientRect().height * 0.5);
  el.animate(
    [
      { transform: "translate(0, 0)", easing: "cubic-bezier(0.2, 0.6, 0.35, 1)" },
      { transform: `translate(6%, -${h}px)`, easing: "cubic-bezier(0.55, 0, 0.8, 0.4)", offset: 0.45 },
      { transform: "translate(0, 0) scale(1.12, 0.86)", offset: 0.85 },
      { transform: "translate(0, 0) scale(1, 1)" },
    ],
    { duration: 380 },
  );
}
