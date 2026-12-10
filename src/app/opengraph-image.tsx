import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";
import { COLORS, LOGO_HORIZONTAL, SYMBOL } from "@/lib/brand";

export const alt = `MDH Technologies — ${site.home.opening.headline} ET Learning Hub, Kindergarten to Grade 12.`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social preview: white and lime on blue (guideline p. 7, first choice). */
export default async function OpengraphImage() {
  const sora = await readFile(join(process.cwd(), "src/fonts/sora-latin-700-normal.woff"));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: COLORS.abayBlue,
          color: COLORS.white,
          padding: "72px 80px",
          fontFamily: "Sora",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 640 }}>
          <svg width={330} height={45} viewBox={LOGO_HORIZONTAL.viewBox}>
            {SYMBOL.blocks.map((b) => (
              <rect key={`${b.x}-${b.y}`} x={b.x} y={b.y} width={b.size} height={b.size} rx={b.rx} fill={COLORS.white} />
            ))}
            <circle cx={SYMBOL.ball.cx} cy={SYMBOL.ball.cy} r={SYMBOL.ball.r} fill={COLORS.dallolLime} />
            <path d={LOGO_HORIZONTAL.wordmark} fill={COLORS.white} />
          </svg>
          <div style={{ display: "flex", fontSize: 72, lineHeight: 1.05, letterSpacing: "-0.03em" }}>
            {site.home.opening.headline}
          </div>
          <div style={{ display: "flex", fontSize: 28, color: COLORS.abaySoft }}>
            ET Learning Hub · Kindergarten to Grade 12
          </div>
        </div>
        <div style={{ display: "flex", flex: 1, alignItems: "flex-end", justifyContent: "flex-end" }}>
          <svg width={380} height={380} viewBox={SYMBOL.viewBox}>
            {SYMBOL.blocks.map((b) => (
              <rect key={`${b.x}-${b.y}`} x={b.x} y={b.y} width={b.size} height={b.size} rx={b.rx} fill={COLORS.white} />
            ))}
            <circle cx={SYMBOL.ball.cx} cy={SYMBOL.ball.cy} r={SYMBOL.ball.r} fill={COLORS.dallolLime} />
          </svg>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Sora", data: sora, style: "normal", weight: 700 }] },
  );
}
