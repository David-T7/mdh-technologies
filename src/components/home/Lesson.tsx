"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { site } from "@/content/site";
import { missHop, useHop } from "../useHop";

/*
 * Home, act two: "Try one step" (white). A tiny playable lesson.
 * One big block holds a hard-looking question. "Break it down" splits it into
 * three small blocks. Each right answer sets a stair and the ball hops onto
 * it; a wrong answer is never "wrong": "Not yet", a hint, and the ball misses
 * a step and hops again. Runs fully in the browser, by keyboard and screen reader.
 */

const L = site.home.lesson;
type Phase = "question" | "steps" | "done";

export function Lesson() {
  const [phase, setPhase] = useState<Phase>("question");
  const [step, setStep] = useState(0); // the step being answered (0–2)
  const [solved, setSolved] = useState(0); // how many stairs are set
  const [feedback, setFeedback] = useState<{ kind: "yes" | "hint"; text: string } | null>(null);
  const ballRef = useRef<HTMLSpanElement>(null);
  const promptRef = useRef<HTMLHeadingElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);
  const breakRef = useRef<HTMLButtonElement>(null);
  useHop(ballRef, solved);

  const current = L.steps[step];

  const breakDown = () => {
    setPhase("steps");
    requestAnimationFrame(() => promptRef.current?.focus());
  };

  const choose = (choice: string) => {
    if (choice === current.answer) {
      setFeedback({ kind: "yes", text: current.yes });
      setSolved(step + 1);
      if (step + 1 < L.steps.length) {
        setStep(step + 1);
        requestAnimationFrame(() => promptRef.current?.focus());
      } else {
        setPhase("done");
        requestAnimationFrame(() => doneRef.current?.focus());
      }
    } else {
      setFeedback({ kind: "hint", text: current.hint });
      missHop(ballRef.current);
    }
  };

  const again = () => {
    setPhase("question");
    setStep(0);
    setSolved(0);
    setFeedback(null);
    requestAnimationFrame(() => breakRef.current?.focus());
  };

  return (
    <section id="try" data-ground="white" aria-labelledby="lesson-title" className="ground-white relative">
      <div className="wrap grid min-h-svh content-center gap-10 py-24 lg:grid-cols-12 lg:gap-6 lg:py-32">
        <div className="lg:col-span-4">
          <h2 id="lesson-title" className="max-w-[14ch] text-heading">
            {L.headline}
          </h2>
          <p className="mt-4 text-muted">{L.lead}</p>
        </div>

        {/* The one big block */}
        <div className="ground-blue rounded-block p-6 shadow-lift sm:p-8 md:p-10 lg:col-span-8">
          {phase === "question" ? (
            <div className="flex min-h-[320px] flex-col justify-between gap-8 md:min-h-[380px]">
              <div className="rounded-card bg-white p-6 text-blue md:p-10">
                <p className="font-display text-heading font-bold">{L.question}</p>
              </div>
              <div>
                <button ref={breakRef} type="button" onClick={breakDown} className="btn btn-white">
                  {L.breakDown}
                </button>
              </div>
            </div>
          ) : (
            <div className="grid gap-8 md:grid-cols-[1fr_minmax(0,0.9fr)] md:items-end">
              <div className="order-2 md:order-1">
                <p className="text-small text-muted">{L.question}</p>
                {phase === "steps" ? (
                  <>
                    <h3
                      ref={promptRef}
                      tabIndex={-1}
                      className="mt-3 font-display text-subheading font-semibold outline-none"
                    >
                      {current.prompt}
                    </h3>
                    <div role="group" aria-label={L.choicesLabel} className="mt-5 flex flex-wrap gap-3">
                      {current.choices.map((c) => (
                        <button
                          key={`${step}-${c}`}
                          type="button"
                          onClick={() => choose(c)}
                          className="btn btn-white min-w-16 text-subheading"
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  </>
                ) : (
                  <>
                    <div ref={doneRef} tabIndex={-1} className="mt-3 outline-none">
                      <p>{L.steps[L.steps.length - 1].yes}</p>
                      <p className="mt-2 font-display text-subheading font-semibold">{L.done}</p>
                    </div>
                    <div className="mt-6 flex flex-wrap gap-3">
                      <Link href={L.elsewhere.href} className="btn btn-white">
                        {L.elsewhere.label}
                      </Link>
                      <button type="button" onClick={again} className="btn btn-deep">
                        {L.again}
                      </button>
                    </div>
                  </>
                )}
                {/* What the visitor hears and sees after each tap */}
                <p aria-live="polite" className="mt-5 min-h-[3em] text-body">
                  {phase === "steps" && feedback ? feedback.text : null}
                </p>
              </div>

              {/* The three small blocks, becoming stairs */}
              <div className="order-1 md:order-2" aria-hidden="true">
                <div className="relative mx-auto aspect-[5/4] w-full max-w-[360px]">
                  {L.steps.map((_, i) => {
                    const set = i < solved;
                    return (
                      <span
                        key={i}
                        className={`lesson-split absolute bottom-0 flex items-start justify-center rounded-[18%] pt-2 font-display text-subheading font-bold transition-colors duration-300 ${
                          set ? "bg-white text-blue" : "border-2 border-soft/50 text-soft"
                        }`}
                        style={{
                          left: `${24 + i * 26}%`,
                          width: "24%",
                          height: `${(i + 1) * 25}%`,
                          animationDelay: `${i * 70}ms`,
                        }}
                      >
                        {i + 1}
                      </span>
                    );
                  })}
                  {/* The ball: on the ground at first, then on each stair that is set */}
                  <span
                    ref={ballRef}
                    className="absolute block aspect-square w-[24%] rounded-full bg-lime"
                    style={{
                      left: solved === 0 ? "0%" : `${24 + (solved - 1) * 26}%`,
                      bottom: solved === 0 ? "0%" : `calc(${solved * 25}% + 2%)`,
                      transformOrigin: "50% 100%",
                    }}
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
