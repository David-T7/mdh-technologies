"use client";

import { useEffect, useId, useRef, useState } from "react";
import { site } from "@/content/site";

/*
 * A working lab, like the one in the app: two sliders move the blue curve
 * y = ½(x − h)² + k onto the dashed one. When it fits, the ball lands on it.
 * Plain SVG, no libraries.
 */

const W = 320;
const H = 240;
const X0 = -5;
const X1 = 6;
const Y0 = -5;
const Y1 = 5;
const px = (x: number) => ((x - X0) / (X1 - X0)) * W;
const py = (y: number) => H - ((y - Y0) / (Y1 - Y0)) * H;
const TARGET = { h: 2, k: -2 };

function curve(h: number, k: number) {
  const pts: string[] = [];
  for (let x = X0; x <= X1 + 1e-9; x += 0.1) {
    const y = 0.5 * (x - h) ** 2 + k;
    if (y > Y1 + 1) continue;
    pts.push(`${px(x).toFixed(1)},${py(y).toFixed(1)}`);
  }
  return pts.join(" ");
}

export function CurveLab() {
  const t = site.home.climb.lab;
  const [h, setH] = useState(0);
  const [k, setK] = useState(0);
  const fits = h === TARGET.h && k === TARGET.k;
  const ballRef = useRef<SVGGElement>(null);
  const id = useId();

  useEffect(() => {
    if (fits && ballRef.current && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      ballRef.current.animate(
        [
          { transform: "translateY(-120px)", easing: "cubic-bezier(0.55, 0, 0.8, 0.4)" },
          { transform: "translateY(0) scale(1.15, 0.85)", offset: 0.8 },
          { transform: "translateY(0) scale(1, 1)" },
        ],
        { duration: 420 },
      );
    }
  }, [fits]);

  const grid = [];
  for (let x = X0; x <= X1; x++) grid.push(<line key={`x${x}`} x1={px(x)} x2={px(x)} y1={0} y2={H} />);
  for (let y = Y0; y <= Y1; y++) grid.push(<line key={`y${y}`} x1={0} x2={W} y1={py(y)} y2={py(y)} />);

  return (
    <figure className="w-full max-w-[320px] shrink-0 rounded-card bg-white p-4 shadow-soft">
      <figcaption className="font-display text-small font-semibold text-simien">{t.title}</figcaption>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 block h-auto w-full" role="img" aria-label={t.curveLabel}>
        <g className="stroke-soft" strokeWidth="1">{grid}</g>
        <g className="stroke-slate" strokeWidth="1.5">
          <line x1={0} x2={W} y1={py(0)} y2={py(0)} />
          <line x1={px(0)} x2={px(0)} y1={0} y2={H} />
        </g>
        <polyline points={curve(TARGET.h, TARGET.k)} fill="none" className="stroke-deep" strokeWidth="3" strokeDasharray="8 7" strokeLinecap="round" />
        <polyline points={curve(h, k)} fill="none" className="stroke-blue" strokeWidth="4" strokeLinecap="round" />
        {fits && (
          <g ref={ballRef} style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}>
            <circle cx={px(TARGET.h)} cy={py(TARGET.k) - 11} r={11} className="fill-lime" />
          </g>
        )}
      </svg>
      <div className="mt-4 grid gap-3 text-small text-simien">
        <label htmlFor={`${id}-h`} className="grid gap-1">
          {t.widthLabel}
          <input id={`${id}-h`} type="range" min={-2} max={4} step={1} value={h} onChange={(e) => setH(+e.target.value)} className="h-11 accent-blue" />
        </label>
        <label htmlFor={`${id}-k`} className="grid gap-1">
          {t.shiftLabel}
          <input id={`${id}-k`} type="range" min={-4} max={2} step={1} value={k} onChange={(e) => setK(+e.target.value)} className="h-11 accent-blue" />
        </label>
      </div>
      <p aria-live="polite" className="mt-2 min-h-6 font-display text-small font-semibold text-blue">
        {fits ? t.fits : ""}
      </p>
    </figure>
  );
}
