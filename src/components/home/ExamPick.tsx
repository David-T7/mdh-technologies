"use client";

import Image from "next/image";
import { useState } from "react";
import { pictures, site } from "@/content/site";

/*
 * A real Grade 12 exam question. Pick an answer and the question turns into
 * the app's working and the reason each other option is wrong. The visitor's
 * own pick is marked here, so the picture never claims a choice they didn't make.
 */
export function ExamPick() {
  const e = site.home.climb.exam;
  const [picked, setPicked] = useState<number | null>(null);
  const right = picked === e.correct;
  const shot = picked === null ? pictures.examQuestion : pictures.examWorking;

  return (
    <div className="w-full max-w-[360px]">
      <figure className="overflow-hidden rounded-card bg-white shadow-soft">
        <Image key={shot.src} src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} sizes="360px" className="h-auto w-full" />
      </figure>
      <div role="group" aria-label={e.pickLabel} className="mt-4 grid grid-cols-4 gap-2">
        {e.options.map((o, i) => (
          <button
            key={o.letter}
            type="button"
            onClick={() => setPicked(i)}
            aria-pressed={picked === i}
            className={`btn px-0 ${
              picked === null
                ? "btn-white"
                : i === e.correct
                  ? "bg-success text-white"
                  : i === picked
                    ? "bg-white text-error ring-2 ring-error"
                    : "btn-white opacity-80"
            }`}
          >
            <span className="sr-only">{e.pickLabel}: </span>
            {o.letter}&nbsp;&nbsp;{o.value}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="mt-3 min-h-6 font-display font-semibold">
        {picked === null ? "" : right ? e.right : e.wrong}
      </p>
    </div>
  );
}
