/*
 * The 64 pieces of the climb.
 *
 * A 4 × 4 × 4 cube is 64 blocks. A staircase six steps high and three blocks
 * deep is 63. The one left over becomes the lime ball. Index i is the same
 * piece in every formation, so the scene can blend between them.
 *
 * World units: one block = 1. +x right, +y up, +z toward the viewer.
 * The ground is y = 0. Pure data — no three.js here, so the server can use it
 * for the still picture and the flat stair.
 */

export type Vec3 = [number, number, number];

export const PIECES = 64;
/** The piece that becomes the ball */
export const BALL = 63;
/** Tight packing: a hair of air between blocks */
export const GAP = 0.06;
export const PITCH = 1 + GAP;
/** "Tiny rounded edges" */
export const EDGE_RADIUS = 0.1;
export const BALL_RADIUS = 0.5;

/** Cube slot at grid (gx, gy, gz), each 0–3, centred on x/z, sitting on the ground */
const cubeSlot = (gx: number, gy: number, gz: number): Vec3 => [
  (gx - 1.5) * PITCH,
  0.5 + gy * PITCH,
  (gz - 1.5) * PITCH,
];

/** Stair slot: column c (0–5, left to right), level l (0–c), depth d (0 back – 2 front) */
const stairSlot = (c: number, l: number, d: number): Vec3 => [
  (c - 2.5) * PITCH,
  0.5 + l * PITCH,
  (d - 1) * PITCH,
];

/** Stair slots in the order they are filled: column by column, left to right, each bottom-up. */
function stairOrder(): Vec3[] {
  const out: Vec3[] = [];
  for (let c = 0; c < 6; c++)
    for (let l = 0; l <= c; l++)
      for (let d = 0; d < 3; d++) out.push(stairSlot(c, l, d));
  return out; // 3 × (1 + 2 + … + 6) = 63
}

/** Where the ball rests: on the first step, middle row */
export const BALL_REST: Vec3 = [stairSlot(0, 0, 1)[0], 1 + BALL_RADIUS, stairSlot(0, 0, 1)[2]];

/** Top of the stair column a stair piece belongs to — used to sit the ball on step n */
export const stepTop = (c: number): Vec3 => [stairSlot(c, 0, 1)[0], (c + 1) * PITCH - GAP + BALL_RADIUS, 0];

function build() {
  // The ball is the cube's top front-left corner: the corner nearest the viewer's eye.
  const cubeCells: [number, number, number][] = [];
  for (let gx = 0; gx < 4; gx++)
    for (let gy = 0; gy < 4; gy++) for (let gz = 0; gz < 4; gz++) cubeCells.push([gx, gy, gz]);
  const ballCell = cubeCells.findIndex(([x, y, z]) => x === 0 && y === 3 && z === 3);
  const rest = cubeCells.filter((_, i) => i !== ballCell);

  // Pair cube blocks with stair slots so nothing crosses the whole stage:
  // left cube blocks fill the left steps, low blocks fill low levels.
  rest.sort((a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2]);
  const stairs = stairOrder(); // stair index k = drop order
  const stairByX = stairs
    .map((p, k) => ({ p, k }))
    .sort((a, b) => a.p[0] - b.p[0] || a.p[1] - b.p[1] || a.p[2] - b.p[2]);

  const cube: Vec3[] = new Array(PIECES);
  const stair: Vec3[] = new Array(PIECES);
  const dropOrder: number[] = new Array(PIECES); // piece → its turn to land
  stairByX.forEach(({ p, k }, n) => {
    // Pieces are indexed by drop order, so piece k lands k-th.
    cube[k] = cubeSlot(...rest[n]);
    stair[k] = p;
    dropOrder[k] = k;
  });
  cube[BALL] = cubeSlot(...cubeCells[ballCell]);
  stair[BALL] = BALL_REST;
  dropOrder[BALL] = BALL;
  return { cube, stair, dropOrder };
}

const built = build();

export const FORMATIONS = {
  cube: built.cube,
  stairs: built.stair,
} as const;

export type FormationName = keyof typeof FORMATIONS;

/** Stair column (0–5) of a piece in the stairs formation */
export const columnOf = (i: number) => Math.round(FORMATIONS.stairs[i][0] / PITCH + 2.5);
