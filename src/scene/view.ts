/*
 * One camera, shared by the 3D scene and the still pictures drawn before it
 * loads, so the 3D can take over without anything jumping.
 *
 * The camera is orthographic (no perspective), looking from the front-left
 * and above: the cube shows three faces (top, left, front), and the stairs'
 * risers face the viewer as they climb to the right. Pure maths, no three.js.
 */

import { COLORS } from "@/lib/brand";
import { BALL_RADIUS, FORMATIONS, type Vec3 } from "./formations";

const YAW = (32 * Math.PI) / 180; // camera swung this far to the left
const PITCH_DOWN = (27 * Math.PI) / 180; // and looking down this much

/** Unit vector from the scene toward the camera */
export const VIEW_DIR: Vec3 = [
  -Math.sin(YAW) * Math.cos(PITCH_DOWN),
  Math.sin(PITCH_DOWN),
  Math.cos(YAW) * Math.cos(PITCH_DOWN),
];

const cross = (a: Vec3, b: Vec3): Vec3 => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
const dot = (a: Vec3, b: Vec3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const norm = (a: Vec3): Vec3 => {
  const l = Math.hypot(...a);
  return [a[0] / l, a[1] / l, a[2] / l];
};

const forward = VIEW_DIR.map((v) => -v) as Vec3;
/** Screen-right and screen-up, in world space */
export const RIGHT = norm(cross(forward, [0, 1, 0]));
export const UP = norm(cross(RIGHT, forward));

/** World point → camera plane (X right, Y up), in world units */
export const project = (p: Vec3): [number, number] => [dot(p, RIGHT), dot(p, UP)];

export type Box = { minX: number; maxX: number; minY: number; maxY: number };

/** Projected bounds of a set of unit blocks (and the ball) */
export function boundsOf(centres: Vec3[], ballIndex?: number): Box {
  const b: Box = { minX: Infinity, maxX: -Infinity, minY: Infinity, maxY: -Infinity };
  centres.forEach((c, i) => {
    const h = i === ballIndex ? BALL_RADIUS : 0.5;
    for (const sx of [-h, h]) for (const sy of [-h, h]) for (const sz of [-h, h]) {
      const [x, y] = project([c[0] + sx, c[1] + sy, c[2] + sz]);
      b.minX = Math.min(b.minX, x);
      b.maxX = Math.max(b.maxX, x);
      b.minY = Math.min(b.minY, y);
      b.maxY = Math.max(b.maxY, y);
    }
  });
  return b;
}

export const CUBE_BOX = boundsOf(FORMATIONS.cube);
export const STAIRS_BOX = boundsOf(FORMATIONS.stairs, 63);

/**
 * Where a formation sits on screen: scaled to fit the stage element
 * ("meet"), left edge on the stage's left edge, centred vertically —
 * exactly what an SVG with preserveAspectRatio="xMinYMid meet" does.
 */
export function fitToStage(box: Box, stage: { left: number; top: number; width: number; height: number }) {
  const w = box.maxX - box.minX;
  const h = box.maxY - box.minY;
  const scale = Math.min(stage.width / w, stage.height / h); // px per world unit
  const drawnH = h * scale;
  return {
    scale,
    // screen position (px) of the box's top-left corner
    left: stage.left,
    top: stage.top + (stage.height - drawnH) / 2,
    box,
  };
}

/* ── Light: soft, from the top left. Matte clay. ──────────────────────────── */

/** Direction toward the key light (top, left, a little to the front) */
export const LIGHT_DIR = norm([-0.55, 1, 0.45]);
/** Ambient light is soft blue, so shade is blue — never grey */
export const AMBIENT = { color: COLORS.abaySoft, intensity: 1.9 };
export const KEY = { color: COLORS.white, intensity: 2.1 };

const toLinear = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const toSRGB = (c: number) => (c <= 0.0031308 ? c * 12.92 : 1.055 * c ** (1 / 2.4) - 0.055);
const hexToLinear = (hex: string): Vec3 => {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => toLinear(v / 255)) as Vec3;
};

/**
 * The colour three.js's Lambert material gives a face with this normal
 * (diffuse = albedo / π × (ambient + key × N·L)), as a hex string. Used to
 * paint the still picture in the same shades as the 3D render.
 */
export function faceShade(normal: Vec3, albedoHex: string): string {
  const albedo = hexToLinear(albedoHex);
  const amb = hexToLinear(AMBIENT.color);
  const key = hexToLinear(KEY.color);
  const ndl = Math.max(0, dot(normal, LIGHT_DIR));
  const out = albedo.map((a, i) =>
    Math.min(1, (a / Math.PI) * (amb[i] * AMBIENT.intensity + key[i] * KEY.intensity * ndl)),
  );
  return (
    "#" +
    out
      .map((c) => Math.round(toSRGB(c) * 255))
      .map((v) => v.toString(16).padStart(2, "0"))
      .join("")
  );
}
