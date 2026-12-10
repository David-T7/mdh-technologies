/*
 * The Home scene: 64 matte clay blocks in one InstancedMesh, one ball,
 * one fixed canvas behind the page. Loaded only after the page is idle, and
 * only when <head> chose 3D. Draws only while something moves.
 *
 * Act one, "The hard thing": a 4 × 4 × 4 cube leans toward the pointer and
 * shivers when pressed. Tapped — or 2.5 s after it is properly on screen — it
 * bursts: the blocks fly out, hang for a breath, then drop one after another
 * into a six-step stair, each falling under gravity and landing with a dip and
 * a squash. The last block rounds off, turns lime, bounces twice and lands on
 * the first step. 2.2 seconds.
 *
 * The lens: before the burst the camera is far away with a very narrow lens,
 * so the cube looks exactly like the still picture under it. During the burst
 * it eases to a 35° lens and moves closer (a dolly zoom): blocks fly toward
 * the visitor and the stair gets real depth. It keeps that lens for the climb.
 *
 * Then the ball climbs: it bounces up the stair one step at a time, and each
 * step it lands on takes the ball's colour. At the top it rests, sails back
 * down to the first step in one long arc as the colour drains away, and climbs
 * again — for as long as the hero is on screen.
 * The scene lives in the hero only; the rest of the page is plain HTML.
 */

import {
  AmbientLight,
  Color,
  DirectionalLight,
  Euler,
  Group,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshLambertMaterial,
  PCFShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  Quaternion,
  Raycaster,
  Scene,
  ShadowMaterial,
  SphereGeometry,
  Vector2,
  Vector3,
  WebGLRenderer,
} from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { COLORS } from "@/lib/brand";
import { BALL, BALL_RADIUS, BALL_REST, EDGE_RADIUS, FORMATIONS, GAP, PIECES, PITCH, type Vec3 } from "./formations";
import { AMBIENT, CUBE_BOX, KEY, LIGHT_DIR, RIGHT, STAIRS_BOX, UP, VIEW_DIR, fitToStage, type Box } from "./view";

export type SceneOptions = {
  host: HTMLElement;
  stage: HTMLElement;
  /** Called once if 3D turns out to be too slow or unavailable */
  onFail: () => void;
  /** Called after the first frame is on screen */
  onReady: () => void;
};

/* ── Timing (seconds from the burst) ─────────────────────────────────────── */
const FLY = 0.3; // blocks fly out, slowing like anything thrown upward…
const HANG = 0.42; // …and hang at the top for a breath
const DROP_START = 0.42; // then the first one drops
const DROP_STAGGER = 0.0085; // and the rest follow, one after another
/** Gravity, in blocks per second². Every fall starts from rest and accelerates: weight, not floating. */
const G = 34;
const fallTime = (h: number) => Math.sqrt((2 * Math.max(h, 0)) / G);
const BALL_ROUND = [1.02, 1.24] as const; // the last block rounds off and turns lime
const BALL_DROP_HEIGHT = 2.4; // it hangs this far above the first step, then falls
const BALL_CONTACT = BALL_ROUND[1] + fallTime(BALL_DROP_HEIGHT);
/** Two bounces, each a true parabola under the same gravity: [start, end, height] */
const BOUNCES = (() => {
  const b1 = 2 * fallTime(0.55);
  const b2 = 2 * fallTime(0.2);
  return [
    [BALL_CONTACT, BALL_CONTACT + b1, 0.55],
    [BALL_CONTACT + b1, BALL_CONTACT + b1 + b2, 0.2],
  ] as const;
})();
const BURST_END = BOUNCES[1][1] + 0.3;
const AUTO_BURST_MS = 2500;

/* ── Lens ────────────────────────────────────────────────────────────────── */
const FOV_FAR = 1.2; // degrees: from far away, nearly flat — matches the still picture
const FOV_CLIMB = 35; // degrees: a normal lens, close in
const LENS_TIME = 1.1; // seconds into the burst to reach the climb lens

/* ── Frame rate check ────────────────────────────────────────────────────── */
const FPS_SKIP_MS = 1000; // loading is always slow; ignore the first second of drawing
const FPS_SAMPLES = 45; // then time this many frames, one after another
const FPS_GAP_MS = 250; // a longer gap means drawing was paused (tab hidden, hero scrolled away): not a slow frame
const MIN_FPS = 25; // judged on the median frame, so one hiccup can't fail a good device

/* ── The climb: after landing, the ball bounces up the stair ───────────────── */
const HOP = 0.4; // one step, 0.4 s, in an arc
const STEP_REST = 0.22; // a breath on each step
const CLIMB_START = BOUNCES[1][1] + 0.35;
const STEPS_UP = 5; // from the first step to the sixth
const CLIMB_UP = STEPS_UP * (HOP + STEP_REST); // the climb
const TOP_REST = 1.3; // a moment at the top
const DOWN = 0.95; // one long arc back to the first step
const BOTTOM_REST = 0.45; // and a breath before climbing again
const CYCLE = CLIMB_UP + TOP_REST + DOWN + BOTTOM_REST;
const LIGHT_TIME = 0.22; // a step takes the ball's colour this fast
const DRAIN_TIME = 0.45; // and gives it back this fast as the ball sails down
const smooth = (x: number) => x * x * (3 - 2 * x);

/* ── Small maths ─────────────────────────────────────────────────────────── */
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const easeOutCubic = (t: number) => 1 - (1 - t) ** 3;
const easeInOutSine = (t: number) => -(Math.cos(Math.PI * t) - 1) / 2;
const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const dot = (a: Vec3, b: Vec3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
/** Deterministic noise, so every visit bursts the same way */
const rand = (i: number, k: number) => {
  const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/** Critically damped spring toward a target (stable for any dt). Returns [value, velocity]. */
function spring(value: number, velocity: number, target: number, dt: number, omega = 14) {
  const x = value - target;
  const exp = Math.exp(-omega * dt);
  const nextX = (x + (velocity + omega * x) * dt) * exp;
  const nextV = (velocity - omega * (velocity + omega * x) * dt) * exp;
  return [target + nextX, nextV] as const;
}

/** Landing: a short dip below the rest height and a squash that springs back */
function landing(v: number) {
  if (v < 0 || v > 0.3) return { dy: 0, sy: 1, sxz: 1 };
  const decay = Math.exp(-v * 15);
  const wave = Math.cos(v * 30);
  return {
    dy: -0.08 * Math.sin(v * 28) * Math.exp(-v * 16),
    sy: 1 - 0.15 * decay * wave,
    sxz: 1 + 0.07 * decay * wave,
  };
}

/** Squash of a ball touching down v seconds ago */
function ballSquash(v: number, amount = 0.2) {
  if (v < 0 || v > 0.3) return { sy: 1, sxz: 1 };
  const decay = Math.exp(-v * 22);
  return { sy: 1 - amount * decay * Math.cos(v * 34), sxz: 1 + amount * 0.5 * decay * Math.cos(v * 34) };
}

/** Where the ball rests on stair column c (0 = first step) */
const restOn = (c: number): Vec3 => [(c - 2.5) * PITCH, (c + 1) * PITCH - GAP + BALL_RADIUS, BALL_REST[2]];

export function mountScene({ host, stage, onFail, onReady }: SceneOptions) {
  /* ── Renderer ──────────────────────────────────────────────────────────── */
  const coarse = matchMedia("(pointer: coarse)").matches || innerWidth < 768;
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ antialias: !coarse, alpha: true, powerPreference: "high-performance" });
  } catch {
    onFail();
    return () => {};
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, coarse ? 1.5 : 2));
  renderer.setClearColor(COLORS.abayBlue, 0); // fully transparent: the page's ground shows through
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  const canvas = renderer.domElement;
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block";
  host.appendChild(canvas);

  const scene = new Scene();
  const camera = new PerspectiveCamera(FOV_FAR, 1, 1, 2000);

  /* ── Light: soft, from the top left; one soft blue shadow ──────────────── */
  scene.add(new AmbientLight(AMBIENT.color, AMBIENT.intensity));
  const key = new DirectionalLight(KEY.color, KEY.intensity);
  key.position.set(LIGHT_DIR[0] * 30, LIGHT_DIR[1] * 30, LIGHT_DIR[2] * 30);
  key.target.position.set(0, 1.5, 0);
  key.castShadow = true;
  key.shadow.mapSize.set(coarse ? 1024 : 2048, coarse ? 1024 : 2048);
  Object.assign(key.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 5, far: 60 });
  key.shadow.radius = 3;
  key.shadow.bias = -0.0004;
  key.shadow.normalBias = 0.03;
  scene.add(key, key.target);

  const ground = new Mesh(new PlaneGeometry(80, 80), new ShadowMaterial({ color: COLORS.simienBlue, opacity: 0.22 }));
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  /* ── The pieces ────────────────────────────────────────────────────────── */
  // Everything leans around the cube's centre
  const pivot = new Group();
  pivot.position.set(0, 2.1, 0);
  scene.add(pivot);
  const holder = new Group();
  holder.position.set(0, -2.1, 0);
  pivot.add(holder);

  const blockGeo = new RoundedBoxGeometry(1, 1, 1, 3, EDGE_RADIUS);
  const blockMat = new MeshLambertMaterial({ color: COLORS.white });
  const blocks = new InstancedMesh(blockGeo, blockMat, PIECES);
  blocks.castShadow = true;
  blocks.receiveShadow = true;
  const white = new Color(COLORS.white);
  const lime = new Color(COLORS.dallolLime);
  for (let i = 0; i < PIECES; i++) blocks.setColorAt(i, white);
  holder.add(blocks);

  const ballGeo = new SphereGeometry(BALL_RADIUS, 40, 24);
  const ballMat = new MeshLambertMaterial({ color: COLORS.dallolLime });
  const ball = new Mesh(ballGeo, ballMat);
  ball.castShadow = true;
  ball.visible = false;
  holder.add(ball);

  /* ── Per-piece plan for the burst ──────────────────────────────────────── */
  const cube = FORMATIONS.cube;
  const stairs = FORMATIONS.stairs;
  const centre: Vec3 = [0, 2.1, 0];
  const scatter: Vec3[] = [];
  const spin: Vec3[] = [];
  for (let i = 0; i < PIECES; i++) {
    const c = cube[i];
    const d: Vec3 = [c[0] - centre[0], c[1] - centre[1], c[2] - centre[2]];
    const s = stairs[i];
    // Outward and upward, already leaning toward where it will land; the half of the
    // cube that faces the visitor is thrown toward them. Always above its step.
    const toward = dot(d, VIEW_DIR) > 0 ? 1.2 + rand(i, 7) * 1.6 : 0;
    const x = centre[0] + d[0] * 1.45 + (s[0] - c[0]) * 0.4 + (rand(i, 1) - 0.5) * 0.5 + VIEW_DIR[0] * toward;
    const z = centre[2] + d[2] * 1.45 + (rand(i, 2) - 0.5) * 0.5 + VIEW_DIR[2] * toward;
    const y = Math.max(centre[1] + d[1] * 1.35 + 1.0 + rand(i, 3) * 0.6 + VIEW_DIR[1] * toward, s[1] + 0.9);
    scatter.push([x, y, z]);
    spin.push([(rand(i, 4) - 0.5) * 2.2, (rand(i, 5) - 0.5) * 2.2, (rand(i, 6) - 0.5) * 2.2]);
  }
  // The ball piece hangs up and to the left of the first step, ready to drop onto it
  scatter[BALL] = [BALL_REST[0] - 0.4, BALL_REST[1] + BALL_DROP_HEIGHT, BALL_REST[2] + 0.6];
  const centroidOf = (ps: Vec3[]): Vec3 => {
    const n = ps.length;
    return [ps.reduce((a, p) => a + p[0], 0) / n, ps.reduce((a, p) => a + p[1], 0) / n, ps.reduce((a, p) => a + p[2], 0) / n];
  };
  const CUBE_CENTROID = centroidOf(cube);
  const STAIRS_CENTROID = centroidOf(stairs.slice(0, BALL));

  const dockEl = document.querySelector<HTMLElement>("[data-dock]");
  // The top blocks of each stair column (its tread) light up when the ball lands there
  const treadCol = stairs.map((p, i) => {
    if (i === BALL) return -1;
    const c = Math.round(p[0] / PITCH + 2.5);
    const level = Math.round((p[1] - 0.5) / PITCH);
    return level === c ? c : -1;
  });

  /* ── State ─────────────────────────────────────────────────────────────── */
  const m = new Matrix4();
  const q = new Quaternion();
  const e = new Euler();
  const pos = new Vector3();
  const scl = new Vector3();
  let burstAt = -1; // performance.now() of the burst, in ms
  let shiverUntil = 0;
  const lean = { x: 0, vx: 0, y: 0, vy: 0 };
  let pointer = { x: 0, y: 0 };
  let ripple: { at: number; from: Vec3 } | null = null;
  // Camera: scale (px per block at the focus), where the focus sits on screen, and the focus itself
  let view: { s: number; sx: number; sy: number; f: Vec3; v: number[] } | null = null;
  let visible = true;
  let disposed = false;
  let raf = 0;
  let last = performance.now();
  let firstFrameAt = 0;
  let measureFrom = 0; // when the skipped first second of drawing ends
  const frameMs: number[] = [];
  let measuring = true;
  let autoTimer = 0;

  const vw = () => host.clientWidth || innerWidth;
  const vh = () => host.clientHeight || innerHeight;

  /* ── Where the camera should be ────────────────────────────────────────── */
  type View = { s: number; sx: number; sy: number; f: Vec3 };

  /** A formation's box placed in a stage rect, like the SVG still ("meet", left, centred) */
  function fit(box: Box, centroid: Vec3, r: { left: number; top: number; width: number; height: number }, fill = 1): View {
    const f = fitToStage(box, r);
    const s = f.scale * fill;
    const bw = box.maxX - box.minX;
    const bh = box.maxY - box.minY;
    const bx = (box.minX + box.maxX) / 2;
    const by = (box.minY + box.maxY) / 2;
    // the focus: the point on the box's centre line, in the plane through the formation's middle
    const dx = bx - dot(centroid, RIGHT);
    const dy = by - dot(centroid, UP);
    const focus: Vec3 = [
      centroid[0] + RIGHT[0] * dx + UP[0] * dy,
      centroid[1] + RIGHT[1] * dx + UP[1] * dy,
      centroid[2] + RIGHT[2] * dx + UP[2] * dy,
    ];
    return { s, sx: f.left + (bw * f.scale) / 2, sy: f.top + (bh * f.scale) / 2, f: focus };
  }

  function openingView(t: number): View {
    const r = stage.getBoundingClientRect();
    if (t < 0.25) return fit(CUBE_BOX, CUBE_CENTROID, r);
    // After the burst: the whole stair, in the part of the stage that is on screen…
    const margin = Math.min(48, vw() * 0.06);
    const left = Math.max(r.left, margin);
    const right = Math.min(r.right, vw() - margin);
    // …and above the dock (measured as at the top of the page, so it doesn't shrink as you scroll)
    const dock = dockEl?.getBoundingClientRect();
    const bottom =
      dock && dock.left < right && dock.right > left ? Math.min(r.bottom, dock.top - 12 - scrollY) : r.bottom;
    const height = bottom - r.top >= 160 ? bottom - r.top : r.height;
    return fit(STAIRS_BOX, STAIRS_CENTROID, { left, top: r.top, width: Math.max(10, right - left), height }, 0.88);
  }

  function lensAt(t: number) {
    if (t < 0) return FOV_FAR;
    return lerp(FOV_FAR, FOV_CLIMB, easeInOutCubic(clamp01(t / LENS_TIME)));
  }

  function applyCamera(v: View, fov: number) {
    const W = vw();
    const H = vh();
    const half = (fov * Math.PI) / 360;
    // Distance that gives s pixels per block at the focus: a dolly zoom as the lens widens
    const d = H / (2 * v.s * Math.tan(half));
    camera.fov = fov;
    camera.aspect = W / H;
    camera.near = Math.max(0.1, d * 0.25);
    camera.far = d + 120;
    camera.position.set(v.f[0] + VIEW_DIR[0] * d, v.f[1] + VIEW_DIR[1] * d, v.f[2] + VIEW_DIR[2] * d);
    camera.up.set(0, 1, 0);
    camera.lookAt(v.f[0], v.f[1], v.f[2]);
    // Lens shift: the focus lands at (sx, sy) on screen, without turning the camera
    camera.setViewOffset(W, H, W / 2 - v.sx, H / 2 - v.sy, W, H);
    camera.updateProjectionMatrix();
  }

  function resize() {
    renderer.setSize(vw(), vh(), false);
  }

  /* ── One piece at burst time t (seconds). Returns true while still moving. */
  function placePiece(i: number, t: number, now: number): boolean {
    const c = cube[i];
    const s = stairs[i];
    const sc = scatter[i];
    let x: number, y: number, z: number;
    let rx = 0,
      ry = 0,
      rz = 0;
    let sy = 1,
      sxz = 1;
    let moving = true;

    if (t < 0) {
      // The hard thing: still, except a shiver while pressed
      [x, y, z] = c;
      if (now < shiverUntil) {
        const k = (shiverUntil - now) / 250;
        x += (Math.random() - 0.5) * 0.06 * k;
        y += (Math.random() - 0.5) * 0.06 * k;
        z += (Math.random() - 0.5) * 0.06 * k;
      } else moving = false;
    } else {
      const start = DROP_START + i * DROP_STAGGER;
      const fall = fallTime(sc[1] - s[1]);
      const land = start + fall;
      if (t < FLY) {
        // 1. Fly out — fast, then slowing toward the top of the throw
        const u = easeOutCubic(t / FLY);
        x = lerp(c[0], sc[0], u);
        y = lerp(c[1], sc[1], u);
        z = lerp(c[2], sc[2], u);
        rx = spin[i][0] * u;
        ry = spin[i][1] * u;
        rz = spin[i][2] * u;
      } else if (t < start) {
        // 2. Hang — at the top of the throw, still turning a little
        const u = clamp01((t - FLY) / (HANG - FLY + i * DROP_STAGGER));
        [x, y, z] = sc;
        rx = spin[i][0] * (1 + 0.12 * u);
        ry = spin[i][1] * (1 + 0.12 * u);
        rz = spin[i][2] * (1 + 0.12 * u);
      } else if (t < land) {
        // 3. Drop — from rest, accelerating under gravity, steering onto its step
        const tau = t - start;
        const u = tau / fall;
        y = sc[1] - 0.5 * G * tau * tau;
        const side = easeInOutSine(clamp01(u / 0.85));
        x = lerp(sc[0], s[0], side);
        z = lerp(sc[2], s[2], side);
        const unspin = 1 - easeOutCubic(clamp01(u / 0.8));
        rx = spin[i][0] * 1.12 * unspin;
        ry = spin[i][1] * 1.12 * unspin;
        rz = spin[i][2] * 1.12 * unspin;
      } else {
        // 4. Landed — a dip, a squash, settle
        const l = landing(t - land);
        [x, y, z] = s;
        y += l.dy;
        sy = l.sy;
        sxz = l.sxz;
        y -= (1 - sy) * 0.5; // squash from the bottom: stay on the step
        moving = t - land < 0.3;
      }
    }

    y += rippleAt(s, t, now);
    if (t >= BURST_END && ripple && now - ripple.at < 900) moving = true;

    pos.set(x, y, z);
    q.setFromEuler(e.set(rx, ry, rz));
    scl.set(sxz, sy, sxz);
    blocks.setMatrixAt(i, m.compose(pos, q, scl));
    return moving;
  }

  /** Small delight: tap a block and it jumps while its neighbours ripple */
  function rippleAt(p: Vec3, t: number, now: number) {
    if (t < BURST_END || !ripple) return 0;
    const dist = Math.hypot(p[0] - ripple.from[0], p[1] - ripple.from[1], p[2] - ripple.from[2]);
    const local = (now - ripple.at) / 1000 - dist * 0.045;
    if (local <= 0 || local >= 0.34) return 0;
    return 0.34 * Math.exp(-dist * 0.85) * Math.sin((Math.PI * local) / 0.34);
  }

  /** The last block during the burst: rounds off, turns lime, falls, bounces twice, lands on the first step */
  function placeBallInBurst(t: number) {
    const c = cube[BALL];
    const sc = scatter[BALL];
    let bx: number, by: number, bz: number;
    if (t < FLY) {
      const u = easeOutCubic(t / FLY);
      bx = lerp(c[0], sc[0], u);
      by = lerp(c[1], sc[1], u);
      bz = lerp(c[2], sc[2], u);
    } else [bx, by, bz] = sc;
    const roundness = t >= BALL_ROUND[0] ? clamp01((t - BALL_ROUND[0]) / (BALL_ROUND[1] - BALL_ROUND[0])) : 0;
    blocks.setColorAt(BALL, white.clone().lerp(lime, easeInOutSine(roundness)));
    if (blocks.instanceColor) blocks.instanceColor.needsUpdate = true;

    let x = bx,
      y = by,
      z = bz;
    let sq = { sy: 1, sxz: 1 };
    const rest = BALL_REST;
    if (t >= BALL_ROUND[1]) {
      const tau = t - BALL_ROUND[1];
      const side = easeInOutSine(clamp01(tau / (BALL_CONTACT - BALL_ROUND[1])));
      x = lerp(bx, rest[0], side);
      z = lerp(bz, rest[2], side);
      y = Math.max(rest[1], by - 0.5 * G * tau * tau);
    }
    if (t >= BALL_CONTACT) {
      [x, y, z] = rest;
      let contact = BALL_CONTACT;
      for (const [a, b, hgt] of BOUNCES) {
        if (t >= a && t < b) {
          const u = (t - a) / (b - a);
          y = rest[1] + 4 * hgt * u * (1 - u);
          contact = -1;
        } else if (t >= b) contact = b;
      }
      if (contact >= 0) sq = ballSquash(t - contact);
      y -= (1 - sq.sy) * BALL_RADIUS;
    }

    ball.visible = roundness > 0;
    const grow = 0.72 + 0.28 * easeInOutSine(roundness);
    ball.position.set(x, y, z);
    ball.scale.set(sq.sxz * grow, sq.sy * grow, sq.sxz * grow);
    pos.set(bx, by, bz);
    q.setFromEuler(e.set(spin[BALL][0] * (t < FLY ? easeOutCubic(t / FLY) : 1) * (1 - roundness), spin[BALL][1] * (1 - roundness), 0));
    scl.setScalar(roundness >= 1 ? 0 : 1 - 0.32 * easeInOutSine(roundness));
    blocks.setMatrixAt(BALL, m.compose(pos, q, scl));
  }

  /** Where we are in the endless climb, in seconds since this cycle began (ball on the first step) */
  const cycleTime = (t: number) => (t - CLIMB_START) % CYCLE;

  /** After the burst: the ball bounces up the stair, rests at the top, sails back down, again and again */
  function placeBallClimbing(t: number, now: number) {
    let p = restOn(0);
    let sq = { sy: 1, sxz: 1 };
    if (t < CLIMB_START) {
      sq = ballSquash(t - BOUNCES[1][1]);
    } else {
      const tau = cycleTime(t);
      if (tau < CLIMB_UP) {
        // Up: one step at a time, an arc each
        const k = Math.floor(tau / (HOP + STEP_REST));
        const local = tau - k * (HOP + STEP_REST);
        const a = restOn(k);
        const b = restOn(k + 1);
        if (local < HOP) {
          const u = local / HOP;
          const arc = 0.55 + Math.abs(b[1] - a[1]) * 0.5;
          const side = smooth(u);
          p = [lerp(a[0], b[0], side), lerp(a[1], b[1], u) + 4 * arc * u * (1 - u), lerp(a[2], b[2], side)];
        } else {
          p = b;
          sq = ballSquash(local - HOP);
        }
        if (k === 0 && local < HOP && tau < 0.3) sq = ballSquash(tau + BOTTOM_REST);
      } else if (tau < CLIMB_UP + TOP_REST) {
        p = restOn(STEPS_UP);
        sq = ballSquash(tau - CLIMB_UP + STEP_REST);
      } else if (tau < CLIMB_UP + TOP_REST + DOWN) {
        // Down: one long, gentle arc back to the first step
        const u = (tau - CLIMB_UP - TOP_REST) / DOWN;
        const a = restOn(STEPS_UP);
        const b = restOn(0);
        const side = smooth(u);
        p = [lerp(a[0], b[0], side), lerp(a[1], b[1], u * u) + 4 * 0.9 * u * (1 - u), lerp(a[2], b[2], side)];
      } else {
        sq = ballSquash(tau - CLIMB_UP - TOP_REST - DOWN);
      }
    }
    // Ride along if the step under the ball is tapped
    const under = stairs.findIndex((s, i) => i !== BALL && Math.abs(s[0] - p[0]) < 0.01 && Math.abs(s[2]) < 0.01 && s[1] < p[1] && p[1] - s[1] < 1.2);
    const lift = under >= 0 ? rippleAt(stairs[under], t, now) : 0;

    ball.visible = true;
    ball.position.set(p[0], p[1] + lift - (1 - sq.sy) * BALL_RADIUS, p[2]);
    ball.scale.set(sq.sxz, sq.sy, sq.sxz);
  }

  /** How much of the ball's colour stair column c has at time t (0 = white, 1 = lime) */
  function lightOf(c: number, t: number) {
    if (t < CLIMB_START) return c === 0 ? smooth(clamp01((t - BALL_CONTACT) / LIGHT_TIME)) : 0;
    const tau = cycleTime(t);
    const drainStart = CLIMB_UP + TOP_REST;
    const landedAt = c === 0 ? -BOTTOM_REST : (c - 1) * (HOP + STEP_REST) + HOP;
    if (tau < drainStart) return smooth(clamp01((tau - landedAt) / LIGHT_TIME));
    const drained = 1 - smooth(clamp01((tau - drainStart) / DRAIN_TIME));
    // the first step lights again as the ball lands back on it
    if (c === 0 && tau >= drainStart + DOWN) return smooth(clamp01((tau - drainStart - DOWN) / LIGHT_TIME));
    return drained;
  }

  /** Each step takes the ball's colour as the ball lands on it */
  function lightSteps(t: number) {
    for (let i = 0; i < PIECES; i++) {
      const c = treadCol[i];
      if (c >= 0) blocks.setColorAt(i, white.clone().lerp(lime, lightOf(c, t)));
    }
    if (blocks.instanceColor) blocks.instanceColor.needsUpdate = true;
  }

  /* ── Frame ─────────────────────────────────────────────────────────────── */
  function frame() {
    raf = 0;
    // One clock for everything. (The rAF timestamp can trail performance.now(),
    // which made a just-started burst look like it hadn't begun.)
    const now = performance.now();
    if (disposed) return;
    const rawMs = now - last;
    const dt = Math.min(0.05, rawMs / 1000);
    last = now;

    const t = burstAt < 0 ? -1 : Math.max(0, (now - burstAt) / 1000);

    // Lean toward the pointer (cube only), springing back after the burst
    const wantX = t < 0 ? pointer.y * 0.07 : 0;
    const wantY = t < 0 ? pointer.x * 0.16 : 0;
    // (No destructuring into object fields here: the production minifier mangles it.)
    const lx = spring(lean.x, lean.vx, wantX, dt, 9);
    const ly = spring(lean.y, lean.vy, wantY, dt, 9);
    lean.x = lx[0];
    lean.vx = lx[1];
    lean.y = ly[0];
    lean.vy = ly[1];
    pivot.rotation.set(lean.x, lean.y, 0);
    const leaning = Math.abs(lean.x - wantX) + Math.abs(lean.y - wantY) + Math.abs(lean.vx) + Math.abs(lean.vy) > 1e-4;

    // Camera: hold the cube exactly where the still picture is, then follow the page
    const target = openingView(t);
    let viewMoving = false;
    // The spring works in page coordinates, so scrolling moves the scene exactly with the page
    // while the camera itself glides from one framing to the next.
    const sy = scrollY;
    const goal = [target.s, target.sx, target.sy + sy, target.f[0], target.f[1], target.f[2]];
    if (!view || t < 0.25) {
      view = { s: goal[0], sx: goal[1], sy: goal[2], f: [goal[3], goal[4], goal[5]], v: [0, 0, 0, 0, 0, 0] };
    } else {
      const cur = [view.s, view.sx, view.sy, view.f[0], view.f[1], view.f[2]];
      const next = cur.map((c, i) => spring(c, view!.v[i], goal[i], dt, 6));
      viewMoving = next.some(([val, vel], i) => Math.abs(val - goal[i]) > (i === 0 ? 0.05 : i < 3 ? 0.3 : 0.002) || Math.abs(vel) > 0.01);
      view = {
        s: next[0][0],
        sx: next[1][0],
        sy: next[2][0],
        f: [next[3][0], next[4][0], next[5][0]],
        v: next.map((n) => n[1]),
      };
    }
    const fov = lensAt(t);
    applyCamera({ s: view.s, sx: view.sx, sy: view.sy - sy, f: view.f }, fov);

    let moving = leaning || viewMoving || (t >= 0 && t < LENS_TIME);
    for (let i = 0; i < PIECES; i++) {
      if (i === BALL) continue;
      moving = placePiece(i, t, now) || moving;
    }
    if (t < 0) moving = placePiece(BALL, t, now) || moving;
    else if (t < BURST_END) {
      placeBallInBurst(t);
      moving = true;
    } else {
      // the ball piece is the ball now; its block stays hidden
      scl.setScalar(0);
      blocks.setMatrixAt(BALL, m.compose(pos.set(0, -10, 0), q.identity(), scl));
      placeBallClimbing(t, now);
      moving = true; // the climb loops while the hero is on screen
    }
    if (t >= 0) lightSteps(t);
    blocks.instanceMatrix.needsUpdate = true;

    renderer.render(scene, camera);

    if (!firstFrameAt) {
      firstFrameAt = now;
      onReady();
      checkCubeOnScreen();
      armAutoBurst();
    }
    // Frame rate: skip the first (loading) second, then time real frames, one
    // after another. Pauses (a hidden tab, the hero scrolled away) don't count:
    // the browser simply wasn't drawing. If the median frame is slower than
    // 25 fps, this device gets the flat stair (remembered for 7 days).
    if (measuring) {
      if (!measureFrom) measureFrom = now + FPS_SKIP_MS;
      else if (now >= measureFrom && rawMs > 0 && rawMs < FPS_GAP_MS) frameMs.push(rawMs);
      if (frameMs.length >= FPS_SAMPLES) {
        measuring = false;
        const median = [...frameMs].sort((a, b) => a - b)[Math.floor(frameMs.length / 2)];
        if (1000 / median < MIN_FPS) {
          fail();
          return;
        }
      }
    }

    const running = (moving || measuring || burstAt >= 0) && visible;
    if (running) raf = requestAnimationFrame(frame);
  }

  function request() {
    if (!raf && !disposed && visible) {
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }
  }

  function burst(at = performance.now()) {
    if (burstAt >= 0) return;
    clearTimeout(autoTimer);
    burstAt = at;
    stage.dataset.burst = ""; // lets tests and later acts know the climb has begun
    stage.style.cursor = "";
    request();
  }

  /** The 2.5 s only count while the cube is properly on screen */
  function armAutoBurst() {
    clearTimeout(autoTimer);
    if (burstAt < 0 && visible && cubeOnScreen) autoTimer = window.setTimeout(() => burst(), AUTO_BURST_MS);
  }

  /* ── Input ─────────────────────────────────────────────────────────────── */
  const ray = new Raycaster();
  const ndc = new Vector2();
  function hit(ev: { clientX: number; clientY: number }) {
    ndc.set((ev.clientX / vw()) * 2 - 1, -(ev.clientY / vh()) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    return ray.intersectObject(blocks, false)[0]?.instanceId;
  }

  const onMove = (ev: PointerEvent) => {
    pointer = { x: (ev.clientX / innerWidth) * 2 - 1, y: (ev.clientY / innerHeight) * 2 - 1 };
    if (burstAt < 0) {
      stage.style.cursor = hit(ev) !== undefined ? "pointer" : "";
      request();
    }
  };
  const onDown = (ev: PointerEvent) => {
    if (burstAt < 0 && hit(ev) !== undefined) {
      shiverUntil = performance.now() + 250;
      request();
    }
  };
  const onClick = (ev: MouseEvent) => {
    const id = hit(ev);
    if (id === undefined) return;
    const t = burstAt < 0 ? -1 : (performance.now() - burstAt) / 1000;
    if (t < 0) burst();
    else if (t >= BURST_END) {
      ripple = { at: performance.now(), from: id === BALL ? stairs[1] : stairs[id] };
      request();
    }
  };
  /** "On screen": at least two thirds of the cube's height visible above the dock */
  function checkCubeOnScreen() {
    const r = stage.getBoundingClientRect();
    const dockTop = dockEl?.getBoundingClientRect().top ?? vh();
    const shown = Math.min(r.bottom, dockTop, vh()) - Math.max(r.top, 0);
    const was = cubeOnScreen;
    cubeOnScreen = shown / Math.max(1, r.height) >= 0.66;
    if (!cubeOnScreen) clearTimeout(autoTimer);
    else if (!was && firstFrameAt) armAutoBurst();
  }

  const onScroll = () => {
    if (burstAt < 0) checkCubeOnScreen();
    request();
  };
  const onResize = () => {
    resize();
    request();
  };
  const onVisibility = () => {
    visible = !document.hidden && anyInView();
    if (visible) request();
  };

  // Draw only while the stage or the climb is on screen
  const inView = new Map<Element, boolean>();
  const anyInView = () => [...inView.values()].some(Boolean);
  let cubeOnScreen = false;
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        inView.set(entry.target, entry.isIntersecting);
      }
      visible = anyInView() && !document.hidden;
      if (visible) request();
    },
    { threshold: 0 },
  );
  io.observe(stage);

  addEventListener("pointermove", onMove, { passive: true });
  stage.addEventListener("pointerdown", onDown);
  stage.addEventListener("click", onClick);
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onResize);
  document.addEventListener("visibilitychange", onVisibility);
  canvas.addEventListener("webglcontextlost", () => fail());

  function fail() {
    dispose();
    onFail();
  }

  function dispose() {
    if (disposed) return;
    disposed = true;
    cancelAnimationFrame(raf);
    clearTimeout(autoTimer);
    io.disconnect();
    removeEventListener("pointermove", onMove);
    stage.removeEventListener("pointerdown", onDown);
    stage.removeEventListener("click", onClick);
    removeEventListener("scroll", onScroll);
    removeEventListener("resize", onResize);
    document.removeEventListener("visibilitychange", onVisibility);
    blockGeo.dispose();
    blockMat.dispose();
    ballGeo.dispose();
    ballMat.dispose();
    renderer.dispose();
    canvas.remove();
  }

  resize();
  request();
  return dispose;
}
