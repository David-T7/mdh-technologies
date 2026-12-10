"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { useHop } from "../useHop";

/*
 * The five product steps as a stair of blocks, each linking to its screen.
 * While the stair is on screen the ball bounces up it one step at a time, each
 * step taking the ball's colour, then sails back down and climbs again — like
 * the hero.
 */

const c = site.home.climb;
const STEP_MS = 620; // a hop (0.4 s) and a breath on each step
const HOP_MS = 400;
const TOP_REST_MS = 1300;
const DOWN_MS = 900; // one long arc back to the first step
const BOTTOM_REST_MS = 450;

export function ClimbStair() {
  const [at, setAt] = useState(0); // the step the ball stands on
  const [lit, setLit] = useState(-1); // steps 0…lit have taken the ball's colour
  const [hopMs, setHopMs] = useState(HOP_MS);
  const ref = useRef<HTMLOListElement>(null);
  const ballRef = useRef<HTMLSpanElement>(null);
  useHop(ballRef, at, hopMs);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const last = c.steps.length - 1;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let timers: number[] = [];
    const later = (ms: number, fn: () => void) => timers.push(window.setTimeout(fn, ms));
    const stop = () => {
      timers.forEach(clearTimeout);
      timers = [];
    };

    /** One climb: up step by step, rest, then one long arc down as the colour drains away; repeat */
    const climb = (start: number) => {
      for (let k = 1; k <= last; k++) {
        later(start + k * STEP_MS - HOP_MS, () => {
          setHopMs(HOP_MS);
          setAt(k);
        });
        later(start + k * STEP_MS, () => setLit(k));
      }
      const down = start + last * STEP_MS + TOP_REST_MS;
      later(down, () => {
        setHopMs(DOWN_MS);
        setAt(0);
      });
      // the steps give the colour back from the top as the ball sails past
      for (let k = last; k >= 0; k--) later(down + (last - k) * (DOWN_MS / (last + 1)), () => setLit(k - 1));
      later(down + DOWN_MS, () => setLit(0));
      later(down + DOWN_MS + BOTTOM_REST_MS, () => climb(0));
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        stop();
        if (!entry.isIntersecting) return;
        if (reduced) {
          // No motion: show the finished climb
          setAt(last);
          setLit(last);
          return;
        }
        // Start from the first step each time the stair comes into view
        setHopMs(HOP_MS);
        setAt(0);
        later(300, () => setLit(0));
        climb(300);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      stop();
    };
  }, []);

  return (
    <nav aria-label={c.headline} className="lg:col-span-5 lg:col-start-8 lg:self-end">
      <ol ref={ref} className="mx-auto flex max-w-[18rem] items-end gap-2 sm:max-w-[26rem] sm:gap-3 lg:mx-0 lg:ml-auto">
        {c.steps.map((s, i) => (
          <li key={s.name} className="min-w-0 flex-1">
            <a href={`#climb-${i}`} className="group flex flex-col items-center text-center">
              {/* Room for the ball above the highest step, so nothing moves as it climbs */}
              {i === c.steps.length - 1 && <span aria-hidden="true" className="mb-1.5 block aspect-square w-full" />}
              {/* Step i is i + 1 blocks high, like the logo; its top block lights up when the ball lands */}
              <span aria-hidden="true" className="relative flex w-full flex-col gap-1.5 transition-transform duration-200 group-hover:-translate-y-1">
                {i === at && (
                  <span
                    ref={ballRef}
                    className="absolute bottom-full left-0 mb-1.5 block aspect-square w-full rounded-full bg-lime"
                    style={{ transformOrigin: "50% 100%" }}
                  />
                )}
                {Array.from({ length: i + 1 }, (_, b) => (
                  <span
                    key={b}
                    className={`block aspect-square w-full rounded-[22%] ${
                      b === 0 && i <= lit ? "bg-lime" : "bg-blue"
                    }`}
                  />
                ))}
              </span>
              <span className="mt-2 block min-h-[2.9em] w-full text-small font-medium leading-tight group-hover:underline">
                {/* A soft hyphen lets "Kindergarten" break on narrow phones; the word itself is unchanged */}
                {s.name.replace("Kindergarten", "Kinder­garten")}
              </span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
