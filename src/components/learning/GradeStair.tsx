"use client";

import { useEffect, useState } from "react";
import { pictures, site, type PictureName } from "@/content/site";
import { Shot } from "../Shot";

/*
 * The grade stair: a tall staircase from Kindergarten to Grade 12. Tap a step
 * and its words and pictures appear beside it; the ball hops to that step.
 * Without JavaScript every grade is simply shown.
 */

const g = site.learningHub.grades;

export function GradeStair() {
  const [chosen, setChosen] = useState(0);
  const [enhanced, setEnhanced] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- show one grade at a time only once JavaScript runs
  useEffect(() => setEnhanced(true), []);

  return (
    <section data-ground="mist" aria-labelledby="grades-title" className="ground-mist">
      <div className="wrap grid gap-12 py-24 md:py-32 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-5">
          <h2 id="grades-title" className="text-heading">
            {g.headline}
          </h2>
          {/* The stair: each step one block higher than the last */}
          <div role="group" aria-label={g.headline} className={`mt-10 flex items-end gap-2 ${enhanced ? "" : "hidden"}`}>
            {g.steps.map((s, i) => (
              <button
                key={s.name}
                type="button"
                aria-pressed={chosen === i}
                aria-label={s.name}
                onClick={() => setChosen(i)}
                className="group flex min-w-0 flex-1 flex-col items-center"
              >
                {chosen === i && <span aria-hidden="true" className="mb-1.5 block aspect-square w-3/4 rounded-full bg-lime" />}
                <span
                  className={`flex w-full items-end justify-center rounded-[18%] pb-2 font-display font-bold transition-transform duration-200 group-hover:-translate-y-1 ${
                    chosen === i ? "bg-blue text-white" : "bg-white text-blue"
                  }`}
                  style={{ height: `${56 + i * 40}px` }}
                >
                  {s.short}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          {g.steps.map((s, i) => (
            <div key={s.name} hidden={enhanced && chosen !== i} className={enhanced ? "" : "mb-16"}>
              <h3 className="text-subheading font-display font-semibold">{s.name}</h3>
              <p aria-live={enhanced ? "polite" : undefined} className="mt-4 max-w-[46ch]">
                {s.body}
              </p>
              {s.pictures.length > 0 && (
                // Pictures rise like steps: each one a little higher than the last
                <div className="mt-8 flex items-end gap-3">
                  {s.pictures.map((name, k) => {
                    const many = s.pictures.length > 2;
                    return (
                      <Shot
                        key={name}
                        pic={pictures[name as PictureName]}
                        width={k === 0 ? 260 : 220}
                        className={many ? "w-[32%]" : "w-[48%]"}
                        style={{ marginBottom: `${k * 1.5}rem` }}
                      />
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
