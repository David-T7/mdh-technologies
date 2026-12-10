import { site } from "@/content/site";

/*
 * What we build, as plain icons: a website, an app, a system, a smart helper,
 * and "something I can't describe yet". Drawn on a 64 grid with round joins,
 * in the current text colour.
 */

export type ShapeName = "window" | "phone" | "table" | "bubble" | "stairs";

const S = { fill: "none", stroke: "currentColor", strokeWidth: 4, strokeLinecap: "round", strokeLinejoin: "round" } as const;

function Paths({ shape }: { shape: ShapeName }) {
  switch (shape) {
    // A browser window
    case "window":
      return (
        <>
          <rect x="6" y="12" width="52" height="40" rx="8" {...S} />
          <path d="M6 24h52" {...S} />
          <circle cx="14" cy="18" r="1.6" fill="currentColor" />
          <circle cx="20" cy="18" r="1.6" fill="currentColor" />
          <circle cx="26" cy="18" r="1.6" fill="currentColor" />
          <path d="M16 34h20M16 42h12" {...S} />
        </>
      );
    // A phone
    case "phone":
      return (
        <>
          <rect x="18" y="4" width="28" height="56" rx="7" {...S} />
          <path d="M28 10h8M28 52h8" {...S} />
          <rect x="24" y="20" width="16" height="10" rx="3" {...S} />
          <path d="M24 38h16" {...S} />
        </>
      );
    // A system: a table of records
    case "table":
      return (
        <>
          <rect x="6" y="10" width="52" height="44" rx="8" {...S} />
          <path d="M6 24h52M6 39h52M24 24v30" {...S} />
        </>
      );
    // A smart helper: a speech bubble with a spark
    case "bubble":
      return (
        <>
          <path d="M14 10h36a8 8 0 0 1 8 8v20a8 8 0 0 1-8 8H30l-12 10v-10h-4a8 8 0 0 1-8-8V18a8 8 0 0 1 8-8z" {...S} />
          <path d="M32 18l2.8 7.2L42 28l-7.2 2.8L32 38l-2.8-7.2L22 28l7.2-2.8z" fill="currentColor" stroke="none" />
        </>
      );
    // Something you can't describe yet: a question, and a first step
    case "stairs":
      return (
        <>
          <path d="M24 20a8 8 0 1 1 11 7.4c-2 .8-3 2.4-3 4.6v3" {...S} />
          <circle cx="32" cy="43" r="2.4" fill="currentColor" />
          <path d="M8 58h16v-8h16v-8h16" {...S} />
        </>
      );
  }
}

export function NeedIcon({ shape, className = "" }: { shape: ShapeName; className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <Paths shape={shape} />
    </svg>
  );
}

/** The four things we build, as a row of tiles with their names */
export function NeedTiles({ tone = "light", className = "" }: { tone?: "light" | "blue"; className?: string }) {
  const shapes: ShapeName[] = ["window", "phone", "table", "bubble"];
  const items = shapes.map((shape, i) => ({ shape, label: site.ui.buildTiles[i] }));
  const tile = tone === "light" ? "bg-white text-blue" : "bg-blue text-white";
  return (
    <ul className={`grid grid-cols-2 gap-3 sm:gap-4 ${className}`}>
      {items.map((it, i) => (
        <li key={it.shape} className={`flex flex-col items-center justify-center gap-3 rounded-card p-6 shadow-soft ${tile} ${i % 2 ? "sm:translate-y-8" : ""}`}>
          <NeedIcon shape={it.shape} className="size-16 sm:size-20" />
          <span className="font-display font-semibold">{it.label}</span>
        </li>
      ))}
    </ul>
  );
}
