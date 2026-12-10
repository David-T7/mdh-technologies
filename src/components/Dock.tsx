"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef } from "react";
import { site } from "@/content/site";

/*
 * The menu is the logo: five blocks stepping upward, one per place, each
 * with its name. The ball sits on the place you are in and hops when you move.
 * On Home the ball is white (the scene's ball is the one lime thing there);
 * everywhere else it is lime on a blue dock.
 */

const placeOf = (pathname: string) =>
  site.nav.findIndex((p) => (p.href === "/" ? pathname === "/" : pathname === p.href || pathname.startsWith(`${p.href}/`)));

export function Dock() {
  const pathname = usePathname();
  const current = placeOf(pathname);
  const home = pathname === "/";
  const ballRef = useRef<HTMLSpanElement>(null);
  const lastRect = useRef<DOMRect | null>(null);

  // The hop: the ball is rendered on the new block; animate it from where it was
  useLayoutEffect(() => {
    const ball = ballRef.current;
    if (!ball) return;
    const now = ball.getBoundingClientRect();
    const before = lastRect.current;
    lastRect.current = now;
    if (!before || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const dx = before.left - now.left;
    const dy = before.top - now.top;
    if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;
    const lift = Math.min(dy, 0) - 22;
    ball.animate(
      [
        { transform: `translate(${dx}px, ${dy}px)`, easing: "cubic-bezier(0.2, 0.6, 0.35, 1)" },
        { transform: `translate(${dx / 2}px, ${lift}px)`, easing: "cubic-bezier(0.55, 0, 0.8, 0.4)", offset: 0.45 },
        { transform: "translate(0, 0) scale(1.15, 0.82)", offset: 0.88 },
        { transform: "translate(0, 0) scale(1, 1)" },
      ],
      { duration: 440 },
    );
  }, [current]);

  return (
    <nav
      data-dock
      aria-label={site.ui.placesLabel}
      className={`fixed bottom-3 left-1/2 z-50 -translate-x-1/2 rounded-card px-1 shadow-lift ${home ? "bg-simien" : "bg-blue"}`}
    >
      <ul className="flex items-end">
        {site.nav.map((place, i) => {
          const here = i === current;
          return (
            <li key={place.href}>
              <Link
                href={place.href}
                aria-current={here ? "page" : undefined}
                className="group flex min-h-11 flex-col items-center px-1.5 pb-1.5 pt-1 text-white max-[400px]:px-1"
              >
                {/* The step: rising a little with each place */}
                <span className="flex h-[46px] items-end" aria-hidden="true">
                  <span
                    className="relative block w-5 rounded-[21%] bg-white transition-transform duration-200 group-hover:-translate-y-0.5"
                    style={{ height: 8 + i * 4 }}
                  >
                    {here && (
                      <span
                        ref={ballRef}
                        className={`absolute bottom-full left-0 mb-0.5 block size-5 rounded-full ${home ? "bg-white" : "bg-lime"}`}
                        style={{ transformOrigin: "50% 100%" }}
                      />
                    )}
                  </span>
                </span>
                <span className={`whitespace-nowrap text-small leading-5 max-[400px]:text-[12px] max-[340px]:text-[11px] ${here ? "font-medium" : "opacity-90"}`}>
                  {place.label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
