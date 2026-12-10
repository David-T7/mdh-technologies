import { CUBE_BOX } from "@/scene/view";

/*
 * Two pictures that need no JavaScript and no WebGL, both rendered from the
 * 3D scene itself, so they look exactly like it:
 *  - CubeStill: the cube the 3D scene opens on; the 3D takes over without a jump.
 *  - StairStill: what visitors without 3D get, the stair at the top of its climb.
 * Which one shows is decided in <head> before the first paint (data-scene).
 */

/** Margin rendered around the cube in /scene/cube.webp, for its shadow (a share of the box, each side) */
const STILL_MARGIN = 0.3;

/**
 * The cube, exactly as the 3D scene's first frame: a picture rendered from the
 * scene itself (scripts: render the hero at ?scene=3d, crop to this box plus
 * STILL_MARGIN). It sits in the same viewBox as the scene's framing, so the
 * 3D takes over without a jump.
 */
export function CubeStill({ className = "" }: { className?: string }) {
  const box = CUBE_BOX;
  const w = box.maxX - box.minX;
  const h = box.maxY - box.minY;
  return (
    <svg
      className={className}
      viewBox={`${box.minX} ${-box.maxY} ${w} ${h}`}
      preserveAspectRatio="xMinYMid meet"
      overflow="visible"
      aria-hidden="true"
    >
      <image
        href="/scene/cube.webp"
        x={box.minX - w * STILL_MARGIN}
        y={-box.maxY - h * STILL_MARGIN}
        width={w * (1 + 2 * STILL_MARGIN)}
        height={h * (1 + 2 * STILL_MARGIN)}
        preserveAspectRatio="none"
      />
    </svg>
  );
}

/** The 3D stair at the top of its climb (every step lime, the ball on top), for visitors without 3D */
export function StairStill({ className = "" }: { className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element -- a fixed rendered picture, sized by its stage
  return <img src="/scene/stairs.webp" alt="" width={1052} height={1229} className={`object-contain object-center ${className}`} />;
}
