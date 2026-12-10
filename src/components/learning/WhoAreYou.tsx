"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { pictures, site, type PictureName } from "@/content/site";
import { Shot } from "../Shot";

/*
 * "Who are you?" One question, three real buttons. The choice changes the
 * headline, words, picture and button below it. Without JavaScript all three
 * answers are simply shown, one after another.
 */

const w = site.learningHub.who;

export function WhoAreYou() {
  const [chosen, setChosen] = useState(0);
  const [enhanced, setEnhanced] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- show one answer at a time only once JavaScript runs
  useEffect(() => setEnhanced(true), []);

  return (
    <section data-ground="white" aria-labelledby="who-title" className="ground-white">
      <div className="wrap py-24 md:py-32">
        <h2 id="who-title" className="text-heading">
          {w.question}
        </h2>
        <div role="group" aria-label={w.question} className={`mt-8 flex flex-wrap gap-3 ${enhanced ? "" : "hidden"}`}>
          {w.people.map((p, i) => (
            <button
              key={p.choice}
              type="button"
              aria-pressed={chosen === i}
              onClick={() => setChosen(i)}
              className={`btn ${chosen === i ? "btn-blue" : "bg-mist text-blue"}`}
            >
              {p.choice}
            </button>
          ))}
        </div>

        {w.people.map((p, i) => {
          const shown = !enhanced || chosen === i;
          const pic = pictures[p.picture as PictureName];
          return (
            <div
              key={p.choice}
              hidden={!shown}
              className="mt-12 grid gap-10 border-t border-line pt-12 lg:grid-cols-12 lg:items-center lg:gap-6"
            >
              <div className="lg:col-span-6">
                {!enhanced && <p className="font-display text-subheading font-semibold text-blue">{p.choice}</p>}
                <h3 className="mt-2 max-w-[16ch] text-heading">{p.headline}</h3>
                <p className="mt-5 max-w-[46ch]">{p.body}</p>
                {"external" in p.cta && p.cta.external ? (
                  <a href={p.cta.href} target="_blank" rel="noopener noreferrer" className="btn btn-blue mt-8">
                    {p.cta.label}
                    <span className="sr-only"> {site.ui.opensNewTab}</span>
                  </a>
                ) : (
                  <Link href={p.cta.href} className="btn btn-blue mt-8">
                    {p.cta.label}
                  </Link>
                )}
              </div>
              <div className="lg:col-span-5 lg:col-start-8">
                <Shot pic={pic} width={300} className="mx-auto w-[78%] lg:mx-0" />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
