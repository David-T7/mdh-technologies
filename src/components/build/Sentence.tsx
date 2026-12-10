"use client";

import { useState } from "react";
import { site } from "@/content/site";
import { NeedIcon, type ShapeName } from "../NeedIcon";

/*
 * "I need a [website] for my [school]." One giant line with two blanks to
 * choose. The first choice changes the icon beside it. The button carries
 * the sentence to Contact as the start of the message. It's a plain form
 * (GET /contact), so it works without JavaScript too.
 */

const s = site.build.sentence;

export function Sentence() {
  const [need, setNeed] = useState(s.needs[0].value);
  const [forWhom, setFor] = useState(s.fors[0].value);
  const shape = (s.needs.find((n) => n.value === need)?.shape ?? "window") as ShapeName;

  const select =
    "mx-1 inline-block max-w-full cursor-pointer appearance-none rounded-button border-b-4 border-blue bg-white px-3 py-1 align-baseline font-display font-bold text-blue focus-visible:outline-3";

  return (
    <form action="/contact" method="get" className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-6">
      <div className="min-w-0 lg:col-span-7">
        <p className="font-display text-heading font-bold md:text-hero">
          {s.before}{" "}
          <label className="sr-only" htmlFor="need">
            {s.needLabel}
          </label>
          <select id="need" name="need" value={need} onChange={(e) => setNeed(e.target.value)} className={select}>
            {s.needs.map((n) => (
              <option key={n.value} value={n.value}>
                {n.label}
              </option>
            ))}
          </select>{" "}
          {s.middle}{" "}
          <label className="sr-only" htmlFor="for">
            {s.forLabel}
          </label>
          <select id="for" name="for" value={forWhom} onChange={(e) => setFor(e.target.value)} className={select}>
            {s.fors.map((f) => (
              <option key={f.value} value={f.value}>
                {f.label}
              </option>
            ))}
          </select>
          {s.after}
        </p>
        <button type="submit" className="btn btn-blue mt-10">
          {s.cta}
        </button>
      </div>
      <div className="mx-auto grid aspect-square w-full max-w-[360px] place-items-center rounded-card bg-blue text-white shadow-soft lg:col-span-4 lg:col-start-9">
        {/* key: a new icon pops in each time the choice changes */}
        <NeedIcon key={shape} shape={shape} className="need-pop w-1/2" />
      </div>
    </form>
  );
}
