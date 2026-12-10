import { PlayOnce } from "./home/PlayOnce";

type ClipData = { src: string; poster: string; alt: string; width: number; height: number };

/**
 * A real ET Learning Hub clip in the same card as a screen (see Shot). It
 * plays once, muted, when it comes into view; never wider than `width`.
 */
export function Clip({ clip, width, className = "w-full" }: { clip: ClipData; width: number; className?: string }) {
  return (
    <figure className={`shrink-0 overflow-hidden rounded-card bg-white shadow-soft ${className}`} style={{ maxWidth: width }}>
      <PlayOnce {...clip} />
    </figure>
  );
}
