import { site } from "@/content/site";
import { preload } from "react-dom";
import { CubeStill, StairStill } from "./ScenePictures";
import { SceneMount } from "./SceneMount";

/*
 * Home, act one: "The hard thing" (Abay Blue).
 * The headline is plain HTML, readable at once. The cube lives in the stage:
 * a still picture first, then the 3D scene drawn exactly over it — or, for
 * visitors without 3D, the finished flat stair.
 */
export function Opening() {
  const o = site.home.opening;
  // The cube picture is the first big thing on the page: fetch it straight away
  preload("/scene/cube.webp", { as: "image", fetchPriority: "high" });
  return (
    <section aria-labelledby="opening-title" data-ground="blue" className="opening relative overflow-x-clip text-white">
      <SceneMount />
      <div className="wrap relative flex min-h-svh flex-col pb-[calc(var(--dock-h)+20px)] pt-16 md:pb-[var(--dock-room)] md:pt-32 lg:justify-center lg:pt-24">
        <div className="relative z-10 md:max-w-[34rem] lg:max-w-[46%]">
          <h1 id="opening-title" className="opening-title max-w-[14ch] text-hero">
            {o.headline}
          </h1>
          <p className="opening-body mt-4 max-w-[38ch] md:mt-6">{o.body}</p>
          <div className="mt-5 flex flex-wrap gap-3 md:mt-8">
            <a href={o.start.href} target="_blank" rel="noopener noreferrer" className="btn btn-white">
              {o.start.label}
              <span className="sr-only"> ET Learning Hub (opens in a new tab)</span>
            </a>
            <a href={o.tryStep.href} className="btn btn-deep">
              {o.tryStep.label}
            </a>
            <a href={o.telegram.href} target="_blank" rel="noopener noreferrer" className="btn btn-deep hidden md:inline-flex">
              {o.telegram.label}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
          {/* On phones, Telegram is a plain link: it leaves room for the cube */}
          <a
            href={o.telegram.href}
            target="_blank"
            rel="noopener noreferrer"
            className="link mt-1 inline-flex min-h-11 items-center font-display font-semibold md:hidden"
          >
            {o.telegram.label}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>

        {/* The stage: where the cube sits. On phones it fills the space between the buttons and the dock. */}
        <div
          data-stage
          aria-hidden="true"
          className="relative -mr-[30%] mt-3 min-h-[140px] flex-1 md:absolute md:flex-none md:inset-y-0 md:left-[54%] md:my-auto md:mr-0 md:h-[min(62svh,640px)] md:w-[70vw] lg:left-[56%] lg:h-[min(82svh,800px)]"
        >
          <CubeStill className="scene-still absolute inset-0 h-full w-full" />
          <StairStill className="scene-flat absolute inset-0 h-full w-full" />
        </div>
      </div>
    </section>
  );
}
