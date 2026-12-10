"use client";

import { useEffect, useRef, useState } from "react";
import { SYMBOL } from "@/lib/brand";
import { site } from "@/content/site";
import { useHop } from "../useHop";

/*
 * Five blocks, five beliefs. As each belief scrolls past, one block drops into
 * its place in the logo beside it; after the fifth, the ball lands on top.
 * Nothing waits: the words are always there, the logo only follows along.
 * Without JavaScript (or with reduced motion) the logo is simply complete.
 */

const b = site.company.beliefs;
const pct = (n: number) => `${(n / 120) * 100}%`;
// Fill order: bottom row left to right, then the second row: a stair being built
const ORDER = [0, 1, 3, 2, 4];

export function BeliefStack() {
  const [count, setCount] = useState(5);
  const listRef = useRef<HTMLOListElement>(null);
  const ballRef = useRef<HTMLSpanElement>(null);
  useHop(ballRef, count >= 5 ? 1 : 0);

  useEffect(() => {
    const list = listRef.current;
    if (!list || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const items = Array.from(list.querySelectorAll<HTMLElement>("[data-belief]"));
    const seen = new Set<number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const i = Number((e.target as HTMLElement).dataset.belief);
          // Counted once it has passed the middle of the screen, going down or already above
          if (e.isIntersecting || e.boundingClientRect.top < 0) seen.add(i);
          else seen.delete(i);
        }
        let n = 0;
        while (seen.has(n)) n++;
        setCount(n);
      },
      { rootMargin: "0px 0px -50% 0px" },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const size = SYMBOL.blocks[0].size;
  return (
    <section data-ground="blue" aria-labelledby="beliefs-title" className="ground-blue">
      <div className="wrap grid gap-10 py-24 md:py-32 lg:grid-cols-12 lg:gap-6">
        <div className="max-lg:contents lg:col-span-5">
          <h2 id="beliefs-title" className="text-heading">
            {b.headline}
          </h2>
          {/* On phones a small logo rides along at the top; on wide screens a big one beside the words */}
          <div className="ground-blue sticky top-0 z-10 -mx-[var(--gutter)] mt-0 px-[var(--gutter)] py-3 lg:top-24 lg:mx-0 lg:mt-14 lg:bg-transparent lg:p-0">
            <div aria-hidden="true" className="relative aspect-square w-14 md:w-20 lg:w-[min(100%,340px)]">
              {SYMBOL.blocks.map((blk, k) => {
                const on = ORDER.indexOf(k) < count;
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
                      opacity: on ? 1 : 0.14,
                      transform: on ? "none" : "translateY(-40%)",
                      transition: "transform 0.6s cubic-bezier(0.34, 1.45, 0.64, 1), opacity 0.25s ease",
                    }}
                  />
                );
              })}
              {count >= 5 && (
                <span
                  ref={ballRef}
                  className="absolute block rounded-full bg-lime"
                  style={{ left: pct(82), top: 0, width: pct(size), height: pct(size), transformOrigin: "50% 100%" }}
                />
              )}
            </div>
          </div>
        </div>

        <ol ref={listRef} className="lg:col-span-6 lg:col-start-7">
          {b.items.map((it, i) => (
            <li key={it.word} data-belief={i} className="flex min-h-[45svh] flex-col justify-center border-t border-deep py-12 first:border-t-0 first:pt-0 lg:min-h-[55svh]">
              <h3 className="font-display text-hero font-bold">{it.word}</h3>
              <p className="mt-4 max-w-[34ch] text-subheading">{it.line}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
