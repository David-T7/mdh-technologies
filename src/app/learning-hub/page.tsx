import type { Metadata } from "next";
import { Clip } from "@/components/Clip";
import { Shot } from "@/components/Shot";
import { GradeStair } from "@/components/learning/GradeStair";
import { WhoAreYou } from "@/components/learning/WhoAreYou";
import { clips, pictures, site, type Link as LinkT } from "@/content/site";

const L = site.learningHub;
// Open it: today's plan. One small step: a question. Come back: where you stopped.
const DAY_PICTURES = ["today", "examQuestion", "lessons"] as const;

export const metadata: Metadata = {
  title: { absolute: site.meta.learningHub.title },
  description: site.meta.learningHub.description,
  alternates: { canonical: "/learning-hub" },
  openGraph: { title: site.meta.learningHub.title, description: site.meta.learningHub.description, url: "/learning-hub" },
};

function Out({ link, className }: { link: LinkT; className: string }) {
  return (
    <a href={link.href} target="_blank" rel="noopener noreferrer" className={className}>
      {link.label}
      <span className="sr-only"> {site.ui.opensNewTab}</span>
    </a>
  );
}

export default function LearningHubPage() {
  return (
    <>
      {/* Opening (blue): the product, large */}
      <section data-ground="blue" aria-labelledby="lh-title" className="ground-blue overflow-hidden">
        <div className="wrap grid min-h-svh content-center gap-12 pb-[var(--dock-room)] pt-28 lg:grid-cols-12 lg:items-center lg:gap-6">
          <div className="lg:col-span-6">
            <h1 id="lh-title" className="max-w-[13ch] text-hero">
              {L.opening.headline}
            </h1>
            <p className="mt-6 max-w-[42ch]">{L.opening.body}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Out link={L.opening.start} className="btn btn-white" />
              <Out link={L.opening.telegram} className="btn btn-deep" />
            </div>
            <p className="mt-4 text-small text-muted">{L.opening.note}</p>
          </div>
          {/* Kindergarten to Grade 12, rising like the stair */}
          <div className="flex items-end justify-center gap-3 lg:col-span-6 lg:col-start-7">
            <Shot pic={pictures.kgMatch} width={200} className="w-[30%]" eager />
            <Shot pic={pictures.today} width={240} className="mb-8 w-[36%]" eager />
            <Shot pic={pictures.examPapers} width={200} className="mb-16 w-[30%]" eager />
          </div>
        </div>
      </section>

      {/* What it is (white): a long read, large type */}
      <section data-ground="white" aria-labelledby="lh-what" className="ground-white">
        <div className="wrap grid gap-14 py-24 md:py-32 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-6">
            <h2 id="lh-what" className="max-w-[18ch] text-heading">
              {L.whatItIs.headline}
            </h2>
            <div className="mt-10 grid gap-8 md:max-w-[52ch]">
              {L.whatItIs.paragraphs.map((p) => (
                <p key={p} className="text-subheading">
                  {p}
                </p>
              ))}
            </div>
          </div>
          {/* Ideas you can see and try, and the "Not yet" that comes with a reason */}
          <div className="flex items-start gap-3 lg:col-span-5 lg:col-start-8 lg:pt-24">
            <div className="grid w-[48%] gap-3">
              <Clip clip={clips.mathsMultiply} width={320} />
              <Clip clip={clips.biologyDna} width={320} />
            </div>
            <Shot pic={pictures.examAnswer} width={300} className="mt-16 w-[50%]" />
          </div>
        </div>
      </section>

      {/* How a day goes (mist): three steps, rising */}
      <section data-ground="mist" aria-labelledby="lh-day" className="ground-mist">
        <div className="wrap py-24 md:py-32">
          <h2 id="lh-day" className="text-heading">
            {L.day.headline}
          </h2>
          <ol className="mt-12 grid gap-4 md:grid-cols-3 md:items-end">
            {L.day.steps.map((s, i) => (
              <li
                key={s.title}
                className="ground-blue flex flex-col overflow-hidden rounded-card p-6 md:mb-[var(--rise)] md:p-8"
                style={{ ["--rise" as string]: `${(2 - i) * 3}rem` }}
              >
                <h3 className="font-display text-subheading font-semibold">{s.title}</h3>
                <p className="mt-3">{s.body}</p>
                <Shot pic={pictures[DAY_PICTURES[i]]} width={260} className="mx-auto mt-6 w-[72%]" />
              </li>
            ))}
          </ol>
        </div>
      </section>

      <WhoAreYou />
      <GradeStair />

      {/* Solomon (blue): the tutor, very large */}
      <section data-ground="blue" aria-labelledby="lh-solomon" className="ground-blue overflow-hidden">
        <div className="wrap grid gap-12 py-24 md:py-32 lg:grid-cols-12 lg:items-center lg:gap-6">
          <div className="order-2 flex items-end gap-3 lg:order-1 lg:col-span-6">
            <Shot pic={pictures.tutorChat} width={460} className="w-[62%]" />
            <Clip clip={clips.biologyDna} width={240} className="mb-12 w-[36%]" />
          </div>
          <div className="order-1 lg:order-2 lg:col-span-5 lg:col-start-8">
            <h2 id="lh-solomon" className="max-w-[12ch] text-heading">
              {L.solomon.headline}
            </h2>
            {L.solomon.paragraphs.map((p) => (
              <p key={p} className="mt-5 max-w-[44ch]">
                {p}
              </p>
            ))}
            <Out link={L.solomon.cta} className="btn btn-white mt-8" />
          </div>
        </div>
      </section>

      {/* Labs (white): the curve clip large, the turbine, the reaction, the list */}
      <section data-ground="white" aria-labelledby="lh-labs" className="ground-white">
        <div className="wrap grid gap-12 py-24 md:py-32 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-5">
            <h2 id="lh-labs" className="max-w-[12ch] text-heading">
              {L.labsAndGames.headline}
            </h2>
            <p className="mt-5 max-w-[44ch] text-subheading">{L.labsAndGames.paragraphs[0]}</p>
            <Shot pic={pictures.labs} width={420} className="mt-10 hidden w-full lg:block" />
          </div>
          <div className="grid grid-cols-2 items-start gap-3 lg:col-span-7">
            <Clip clip={clips.labGraph} width={720} className="col-span-2" />
            <Shot pic={pictures.labDam} width={360} />
            <Shot pic={pictures.labBalance} width={360} className="mt-10 w-full" />
            <Shot pic={pictures.labs} width={420} className="col-span-2 w-full lg:hidden" />
          </div>
        </div>
      </section>

      {/* Games and puzzles (blue) */}
      <section data-ground="blue" aria-label={site.ui.gamesLabel} className="ground-blue overflow-hidden">
        <div className="wrap grid gap-12 py-24 md:py-32 lg:grid-cols-12 lg:items-center lg:gap-6">
          <div className="order-2 flex items-end gap-3 lg:order-1 lg:col-span-7">
            <Shot pic={pictures.games} width={300} className="w-[34%]" />
            <Shot pic={pictures.puzzles} width={260} className="mb-8 w-[30%]" />
            <Shot pic={pictures.puzzleGrid} width={280} className="mb-16 w-[32%]" />
          </div>
          <p className="order-1 max-w-[40ch] text-subheading lg:order-2 lg:col-span-4 lg:col-start-9">{L.labsAndGames.paragraphs[1]}</p>
        </div>
      </section>

      {/* Exam practice (mist): the numbers, huge */}
      <section data-ground="mist" aria-labelledby="lh-exams" className="ground-mist">
        <div className="wrap py-24 md:py-32">
          <h2 id="lh-exams" className="max-w-[16ch] text-heading">
            {L.exams.headline}
          </h2>
          <p className="mt-5 max-w-[46ch]">{L.exams.body}</p>
          <dl className="mt-12 grid gap-10 md:grid-cols-3 md:items-end">
            {L.exams.numbers.map((n, i) => (
              <div key={n.label} className="md:pb-[var(--rise)]" style={{ ["--rise" as string]: `${i * 1.5}rem` }}>
                <dt className="sr-only">{n.label}</dt>
                <dd className="whitespace-nowrap font-display text-[clamp(3.5rem,2rem+5vw,6.5rem)] font-bold leading-none tracking-[-0.04em] text-blue">{n.value}</dd>
                <dd className="mt-2 text-subheading">{n.label}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-14 flex items-end justify-center gap-3 md:justify-start">
            <Shot pic={pictures.examPapers} width={280} className="w-[32%]" />
            <Shot pic={pictures.examAnswer} width={280} className="mb-8 w-[32%]" />
            <Shot pic={pictures.examCountdown} width={280} className="mb-16 w-[32%]" />
          </div>
          <Out link={L.exams.cta} className="btn btn-blue mt-12" />
        </div>
      </section>

      {/* Made for here (white) */}
      <section data-ground="white" aria-labelledby="lh-here" className="ground-white">
        <div className="wrap grid gap-12 py-24 md:py-32 lg:grid-cols-12 lg:items-center lg:gap-6">
          <div className="lg:col-span-6">
            <h2 id="lh-here" className="max-w-[14ch] text-heading">
              {L.madeForHere.headline}
            </h2>
            {L.madeForHere.paragraphs.map((p) => (
              <p key={p} className="mt-5 max-w-[44ch]">
                {p}
              </p>
            ))}
          </div>
          <div className="flex items-end justify-center gap-3 lg:col-span-5 lg:col-start-8">
            <Shot pic={pictures.todayAmharic} width={300} className="w-[52%]" />
            <Shot pic={pictures.fidel} width={260} className="mb-12 w-[44%]" />
          </div>
        </div>
      </section>

      {/* Questions (mist) */}
      <section data-ground="mist" aria-labelledby="lh-q" className="ground-mist">
        <div className="wrap py-24 md:py-32">
          <h2 id="lh-q" className="text-heading">
            {L.questions.headline}
          </h2>
          <div className="mt-10 max-w-3xl border-t border-soft">
            {L.questions.items.map((q) => (
              <details key={q.q} className="border-b border-soft">
                <summary className="flex min-h-14 cursor-pointer items-center py-4 font-display text-subheading font-semibold">{q.q}</summary>
                <p className="max-w-[52ch] pb-6">{q.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Closing (blue) */}
      <section data-ground="blue" aria-labelledby="lh-close" className="ground-blue">
        <div className="wrap py-24 md:py-32">
          <h2 id="lh-close" className="text-hero">
            {L.closing.headline}
          </h2>
          <div className="mt-8 flex flex-wrap gap-3">
            <Out link={L.closing.start} className="btn btn-white" />
            <Out link={L.closing.telegram} className="btn btn-deep" />
          </div>
        </div>
      </section>
    </>
  );
}
