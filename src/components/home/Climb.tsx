import Link from "next/link";
import type { ReactNode } from "react";
import { clips, lion, pictures, site } from "@/content/site";
import { Shot } from "../Shot";
import { ClimbStair } from "./ClimbStair";
import { CurveLab } from "./CurveLab";
import { ExamPick } from "./ExamPick";
import { PlayOnce } from "./PlayOnce";

/*
 * Home, act three: "Our product". Five steps, one per screen: Kindergarten,
 * Lessons, Labs, Games, Exams, with real product pictures. Grounds: mist, then
 * white, then blue. Every screen is laid out differently.
 */

const c = site.home.climb;

type Ground = "mist" | "white" | "blue";

function StepScreen({
  k,
  ground,
  layout,
  children,
  after,
}: {
  k: number;
  ground: Ground;
  /** text and slot arrangement for this screen */
  layout: string;
  children: ReactNode;
  after?: ReactNode;
}) {
  const step = c.steps[k];
  return (
    <section data-ground={ground} aria-labelledby={`climb-${k}`} className={`ground-${ground} relative`}>
      <div className={`wrap grid min-h-svh gap-10 py-24 lg:grid-cols-12 lg:gap-6 ${layout}`}>
        <div className="climb-text lg:col-span-5">
          <h3 id={`climb-${k}`}>
            <span className="block text-heading">{step.name}</span>
            <span className="mt-2 block font-display text-subheading font-semibold">{step.title}</span>
          </h3>
          <p className="mt-4 max-w-[40ch]">{step.body}</p>
          {after}
        </div>
        <div className="relative pt-12 lg:col-span-7 lg:col-start-6">{children}</div>
      </div>
    </section>
  );
}

export function Climb() {
  return (
    <>
      {/* The product's opening words */}
      <section id="climb" data-ground="mist" aria-labelledby="climb-title" className="ground-mist relative">
        <div className="wrap grid min-h-[80svh] content-center gap-8 py-24 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 id="climb-title" className="max-w-[12ch] text-hero">
              {c.headline}
            </h2>
            <p className="mt-6 max-w-[44ch]">{c.body}</p>
          </div>

          {/* The climb ahead: five steps rising to the right; the ball bounces up them */}
          <ClimbStair />
        </div>
      </section>

      {/* 1 · Kindergarten: the matching game, large, the lion peeking over its edge; the fidel cards beside it */}
      <StepScreen k={0} ground="mist" layout="lg:items-center">
        <div className="relative flex items-end gap-3 sm:gap-4">
          <div className="relative w-[56%] max-w-[340px] sm:w-[40%]">
            {/* eslint-disable-next-line @next/next/no-img-element -- a tiny decorative SVG */}
            <img src={lion.src} alt="" width={72} height={72} className="absolute -top-12 left-6 z-10 w-[72px]" />
            <Shot pic={pictures.kgMatch} width={340} />
          </div>
          <Shot pic={pictures.fidel} width={260} className="mb-10 w-[40%] sm:w-[30%]" />
          <Shot pic={pictures.kgStickers} width={240} className="mb-20 hidden w-[26%] sm:block" />
        </div>
      </StepScreen>

      {/* 2 · Lessons: three pieces at rising heights — the clip, the subjects, Solomon */}
      <StepScreen k={1} ground="mist" layout="lg:content-start">
        <div className="flex items-end gap-3 sm:gap-4">
          <figure className="w-[48%] max-w-[300px] overflow-hidden rounded-card bg-white shadow-soft sm:w-[34%]">
            <PlayOnce {...clips.mathsMultiply} />
          </figure>
          <Shot pic={pictures.lessons} width={280} className="mb-10 hidden w-[32%] sm:block" />
          <Shot pic={pictures.tutorChat} width={300} className="mb-12 w-[48%] sm:mb-20 sm:w-[32%]" />
        </div>
      </StepScreen>

      {/* 3 · Labs: a working curve lab, and the dam */}
      <StepScreen k={2} ground="white" layout="lg:items-center">
        <div className="flex items-end gap-4">
          <CurveLab />
          <div className="mb-8 hidden w-[44%] gap-4 md:grid">
            <Shot pic={pictures.labDam} width={300} />
            <Shot pic={pictures.labBalance} width={300} />
          </div>
        </div>
      </StepScreen>

      {/* 4 · Games: the solved number grid, large; the three games tucked under it */}
      <StepScreen k={3} ground="white" layout="lg:items-center">
        <div className="relative pb-16 md:pb-0">
          <Shot pic={pictures.puzzleGrid} width={440} className="w-[78%] md:w-[62%]" />
          <Shot pic={pictures.games} width={300} className="absolute bottom-0 right-0 w-[46%] md:-bottom-2 md:w-[40%]" />
        </div>
      </StepScreen>

      {/* 5 · Exams: a real question to answer — at the top of the stair */}
      <StepScreen
        k={4}
        ground="blue"
        layout="lg:items-center"
        after={
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={c.explore.href} className="btn btn-white">
              {c.explore.label}
            </Link>
            <a href={c.openApp.href} target="_blank" rel="noopener noreferrer" className="btn btn-deep">
              {c.openApp.label}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        }
      >
        <div className="flex items-end gap-4">
          <ExamPick />
          <div className="mb-8 hidden w-[40%] gap-4 md:grid">
            <Shot pic={pictures.examPapers} width={280} />
            <Shot pic={pictures.examCountdown} width={280} />
          </div>
        </div>
      </StepScreen>
    </>
  );
}
