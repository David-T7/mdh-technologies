import Link from "next/link";
import { LOGO_HORIZONTAL, LOGO_STACKED, SYMBOL, SYMBOL_SMALL } from "@/lib/brand";

/**
 * Which version goes where (guideline p. 7):
 *  - "light": white blocks and name, lime ball — on blue or Simien Blue
 *  - "blue":  everything blue — on white or mist (no lime on light grounds)
 *  - "deep":  everything Simien Blue — one-colour use
 */
export type LogoTone = "light" | "blue" | "deep";

const fills: Record<LogoTone, { body: string; ball: string }> = {
  light: { body: "fill-white", ball: "fill-lime" },
  blue: { body: "fill-blue", ball: "fill-blue" },
  deep: { body: "fill-simien", ball: "fill-simien" },
};

type Variant = "horizontal" | "stacked" | "symbol" | "symbol-small";

const geometry = {
  horizontal: { ...SYMBOL, ...LOGO_HORIZONTAL },
  stacked: { ...SYMBOL, ...LOGO_STACKED },
  symbol: { ...SYMBOL, wordmark: null },
  "symbol-small": { ...SYMBOL_SMALL, wordmark: null },
};

/** The logo exactly as drawn in the kit's SVG files; only the fills change by tone. */
export function LogoMark({
  variant = "horizontal",
  tone = "light",
  className = "",
  title = "MDH Technologies",
}: {
  variant?: Variant;
  tone?: LogoTone;
  className?: string;
  /** null for decorative use */
  title?: string | null;
}) {
  const g = geometry[variant];
  const f = fills[tone];
  const [, , vw, vh] = g.viewBox.split(" ").map(Number);
  return (
    <svg
      viewBox={g.viewBox}
      width={vw}
      height={vh}
      className={`block ${className}`}
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
    >
      <g className={`${f.body} transition-[fill] duration-300`}>
        {g.blocks.map((b) => (
          <rect key={`${b.x}-${b.y}`} x={b.x} y={b.y} width={b.size} height={b.size} rx={b.rx} />
        ))}
      </g>
      <circle cx={g.ball.cx} cy={g.ball.cy} r={g.ball.r} className={`${f.ball} transition-[fill] duration-300`} />
      {g.wordmark && <path d={g.wordmark} className={`${f.body} transition-[fill] duration-300`} />}
    </svg>
  );
}

/** Logo linking home. One-line in headers (min 24 px high, p. 6). */
export function Logo({
  tone = "light",
  variant = "horizontal",
  className = "",
}: {
  tone?: LogoTone;
  variant?: Variant;
  className?: string;
}) {
  return (
    <Link href="/" className="inline-flex shrink-0 items-center py-2" aria-label="MDH Technologies, home">
      <LogoMark variant={variant} tone={tone} className={className} title={null} />
    </Link>
  );
}
