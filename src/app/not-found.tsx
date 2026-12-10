import Link from "next/link";
import { site } from "@/content/site";

/*
 * "Oops. Missed a step." The stairs are all there; the ball sits on the
 * ground one step short of them, looking up.
 */
export default function NotFound() {
  const n = site.notFound;
  return (
    <section data-ground="mist" aria-labelledby="nf-title" className="ground-mist">
      <div className="wrap grid min-h-svh content-center gap-14 pb-[var(--dock-room)] pt-28 lg:grid-cols-12 lg:items-center lg:gap-6">
        <div className="lg:col-span-6">
          <h1 id="nf-title" className="max-w-[12ch] text-hero">
            {n.headline}
          </h1>
          <p className="mt-6 max-w-[36ch] text-subheading">{n.body}</p>
          <Link href={n.cta.href} className="btn btn-blue mt-8">
            {n.cta.label}
          </Link>
        </div>
        <svg aria-hidden="true" viewBox="0 0 280 170" className="mx-auto w-full max-w-[420px] lg:col-span-5 lg:col-start-8">
          {/* The ball, on the ground before the first step, with a little look up */}
          <circle cx="20" cy="150" r="18" fill="var(--color-lime)" />
          <circle cx="26" cy="144" r="3.4" fill="var(--color-simien)" />
          {/* Three steps, the first one just out of reach */}
          <rect x="62" y="132" width="38" height="38" rx="8" fill="var(--color-blue)" />
          <rect x="103" y="132" width="38" height="38" rx="8" fill="var(--color-blue)" />
          <rect x="103" y="91" width="38" height="38" rx="8" fill="var(--color-blue)" />
          <rect x="144" y="132" width="38" height="38" rx="8" fill="var(--color-blue)" />
          <rect x="144" y="91" width="38" height="38" rx="8" fill="var(--color-blue)" />
          <rect x="144" y="50" width="38" height="38" rx="8" fill="var(--color-blue)" />
          <rect x="185" y="132" width="38" height="38" rx="8" fill="var(--color-blue)" />
          <rect x="185" y="91" width="38" height="38" rx="8" fill="var(--color-blue)" />
          <rect x="185" y="50" width="38" height="38" rx="8" fill="var(--color-blue)" />
          <rect x="185" y="9" width="38" height="38" rx="8" fill="var(--color-blue)" />
        </svg>
      </div>
    </section>
  );
}
