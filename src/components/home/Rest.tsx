import Link from "next/link";
import { site } from "@/content/site";
import { NeedTiles } from "../NeedIcon";
import { LogoReveal } from "../LogoReveal";

/*
 * Home, the last three screens:
 *  - Build with us (blue): what we build, as four plain icons.
 *  - The company (Simien Blue): loose blocks fall into the logo; the ball hops
 *    to the top. The stairs were our logo all along.
 *  - Closing (blue): the question.
 */

const h = site.home;

export function HomeBuild() {
  return (
    <section data-ground="blue" aria-labelledby="home-build" className="ground-blue relative overflow-hidden">
      <div className="wrap grid min-h-svh content-center gap-12 py-24 lg:grid-cols-12 lg:items-center lg:gap-6">
        <div className="lg:col-span-5">
          <h2 id="home-build" className="max-w-[12ch] text-hero">
            {h.build.headline}
          </h2>
          <p className="mt-6 max-w-[42ch]">{h.build.body}</p>
          <Link href={h.build.cta.href} className="btn btn-white mt-8">
            {h.build.cta.label}
          </Link>
        </div>
        <div className="mx-auto w-full max-w-[520px] lg:col-span-6 lg:col-start-7">
          <NeedTiles tone="light" />
        </div>
      </div>
    </section>
  );
}

export function HomeCompany() {
  return (
    <section data-ground="simien" aria-labelledby="home-company" className="ground-simien relative overflow-x-clip">
      <div className="wrap grid min-h-svh content-center gap-12 py-24 lg:grid-cols-12 lg:items-center lg:gap-6">
        {/* The logo first on wide screens: the big thing, on the left this time */}
        <div className="order-2 mx-auto w-full max-w-[340px] lg:order-1 lg:col-span-5 lg:max-w-[440px]">
          <LogoReveal />
        </div>
        <div className="order-1 lg:order-2 lg:col-span-6 lg:col-start-7">
          <h2 id="home-company" className="max-w-[14ch] text-hero">
            {h.company.headline}
          </h2>
          <p className="mt-6 max-w-[44ch]">{h.company.body}</p>
          <Link href={h.company.cta.href} className="btn btn-white mt-8">
            {h.company.cta.label}
          </Link>
        </div>
      </div>
    </section>
  );
}

export function HomeClosing() {
  return (
    <section data-ground="blue" aria-labelledby="home-closing" className="ground-blue relative overflow-hidden">
      <div className="wrap relative z-10 py-24 lg:py-32">
        <h2 id="home-closing" className="max-w-[12ch] text-hero">
          {h.closing.headline}
        </h2>
        <p className="mt-6 max-w-[40ch]">{h.closing.body}</p>
        <Link href={h.closing.cta.href} className="btn btn-white mt-8">
          {h.closing.cta.label}
        </Link>
      </div>
    </section>
  );
}
