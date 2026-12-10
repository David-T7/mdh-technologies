// Run from the repo root: node scripts/gen-brand.mjs
// Generates src/lib/brand.ts from the official kit SVGs in brand-kit/logos/ (geometry copied, never redrawn).
import { readFileSync, writeFileSync } from "node:fs";
const read = (f) => readFileSync(`brand-kit/logos/${f}`, "utf8");
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/(\w+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
function parse(file) {
  const svg = read(file);
  const viewBox = attrs(svg.match(/<svg[^>]*>/)[0]).viewBox;
  const blocks = [...svg.matchAll(/<rect[^>]*\/>/g)].map((m) => attrs(m[0])).filter((r) => r.width !== r.height || !("fill" in r) || r.width < 100)
    .map((r) => ({ x: +r.x, y: +r.y, size: +r.width, rx: +r.rx }));
  const c = attrs(svg.match(/<circle[^>]*\/>/)[0]);
  const path = svg.match(/<path[^>]*d="([^"]+)"/)?.[1];
  return { viewBox, blocks, ball: { cx: +c.cx, cy: +c.cy, r: +c.r }, path };
}
const sym = parse("symbol-white-lime.svg");
const small = parse("symbol-small-white-lime.svg");
const hor = parse("logo-horizontal-white-lime.svg");
const stk = parse("logo-stacked-white-lime.svg");
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
if (!same(sym.blocks, hor.blocks) || !same(sym.blocks, stk.blocks)) throw new Error("logo symbols differ from symbol file");
const colors = Object.fromEntries([...read("colors.css").matchAll(/--([\w-]+):\s*(#[0-9A-Fa-f]{6})/g)].map((m) => [m[1].replace(/-(\w)/g, (_, c) => c.toUpperCase()), m[2]]));
const out = `/**
 * MDH Technologies logo geometry — GENERATED from the official kit in /brand-kit/logos
 * (MDH_website_pack). Copied, never redrawn. Regenerate rather than edit by hand.
 *
 * The symbol: five blocks forming stairs, and one ball (the person) at the top.
 * Blocks are listed in kit order: bottom-left, bottom-middle, top-middle,
 * bottom-right, top-right.
 *
 * Colours (guideline p. 7): on blue or Simien Blue → white blocks, lime ball;
 * on white or mist → everything blue; one-colour print → everything deep (Simien Blue).
 */

/**
 * Brand colours from brand-kit/logos/colors.css, for places CSS variables can't reach
 * (Open Graph image, browser theme colour). Components use the CSS tokens.
 */
export const COLORS = ${JSON.stringify(colors, null, 2)} as const;

export type Block = { x: number; y: number; size: number; rx: number };
export type Ball = { cx: number; cy: number; r: number };

/** symbol-*.svg — use above 48 px */
export const SYMBOL = {
  viewBox: "${sym.viewBox}",
  blocks: ${JSON.stringify(sym.blocks)} as Block[],
  ball: ${JSON.stringify(sym.ball)} as Ball,
};

/** symbol-small-*.svg — wider gaps; use at 48 px and below (guideline p. 6) */
export const SYMBOL_SMALL = {
  viewBox: "${small.viewBox}",
  blocks: ${JSON.stringify(small.blocks)} as Block[],
  ball: ${JSON.stringify(small.ball)} as Ball,
};

/** logo-horizontal-*.svg — one-line logo for headers and low spaces (min 24 px high) */
export const LOGO_HORIZONTAL = {
  viewBox: "${hor.viewBox}",
  width: ${hor.viewBox.split(" ")[2]},
  height: ${hor.viewBox.split(" ")[3]},
  wordmark: "${hor.path}",
};

/** logo-stacked-*.svg — main logo, two-line name (min 40 px high) */
export const LOGO_STACKED = {
  viewBox: "${stk.viewBox}",
  width: ${stk.viewBox.split(" ")[2]},
  height: ${stk.viewBox.split(" ")[3]},
  wordmark: "${stk.path}",
};
`;
writeFileSync("src/lib/brand.ts", out);
console.log(sym.blocks, sym.ball, small.blocks.length);
