import Image from "next/image";
import type { Picture } from "@/content/site";

/**
 * A real ET Learning Hub screen, as it is: never recoloured, redrawn or
 * tilted. Never wider than `width`; the layout decides how much of a row it
 * takes. Loads lazily unless `eager`.
 */
export function Shot({
  pic,
  width,
  className = "w-full",
  eager = false,
  style,
}: {
  pic: Picture;
  width: number;
  className?: string;
  eager?: boolean;
  style?: React.CSSProperties;
}) {
  return (
    <figure className={`shrink-0 overflow-hidden rounded-card bg-white shadow-soft ${className}`} style={{ maxWidth: width, ...style }}>
      <Image
        src={pic.src}
        alt={pic.alt}
        width={pic.width}
        height={pic.height}
        sizes={`(min-width: 768px) ${width}px, 80vw`}
        loading={eager ? "eager" : "lazy"}
        className="h-auto w-full"
      />
    </figure>
  );
}
