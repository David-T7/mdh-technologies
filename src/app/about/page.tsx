import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { NeedTiles } from "@/components/NeedIcon";
import { LogoMark } from "@/components/Logo";
import { Shot } from "@/components/Shot";
import { BeliefStack } from "@/components/company/BeliefStack";
import { pictures, site } from "@/content/site";
import { portraits } from "@/lib/portraits";

const C = site.company;

export const metadata: Metadata = {
  title: { absolute: site.meta.company.title },
  description: site.meta.company.description,
  alternates: { canonical: "/about" },
  openGraph: { title: site.meta.company.title, description: site.meta.company.description, url: "/about" },
};

/** The pictures beside each part of the story (the words are in site.ts) */
function storyPicture(i: number) {
  const row = "flex items-end justify-center gap-3";
  switch (i) {
    // "It's the size of the step": a wrong answer that comes with its reasons
    case 0:
      return (
        <div className={row}>
          <Shot pic={pictures.examQuestion} width={280} className="w-[46%]" />
          <Shot pic={pictures.examAnswer} width={280} className="mb-12 w-[46%]" />
        </div>
      );
    // "Small lessons, pictures, play, labs and a patient tutor, on the phone"
    case 1:
      return (
        <div className={row}>
          <Shot pic={pictures.lessons} width={240} className="w-[32%]" />
          <Shot pic={pictures.games} width={240} className="mb-8 w-[32%]" />
          <Shot pic={pictures.tutorChat} width={240} className="mb-16 w-[32%]" />
        </div>
      );
    // "A confusing website. A school drowning in paper. A business run from six notebooks."
    case 2:
      return <NeedTiles tone="blue" className="mx-auto max-w-[420px]" />;
    // "Learning first"
    default:
      return (
        <div className={row}>
          <Shot pic={pictures.kgStickers} width={240} className="w-[40%]" />
          <Shot pic={pictures.units} width={240} className="mb-12 w-[40%]" />
        </div>
      );
  }
}

export default function CompanyPage() {
  return (
    <>
      {/* Opening (mist) */}
      <section data-ground="mist" aria-labelledby="co-title" className="ground-mist">
        <div className="wrap grid min-h-[80svh] content-center gap-14 pb-24 pt-28 md:pt-36 lg:grid-cols-12 lg:items-center lg:gap-6">
          <div className="lg:col-span-6">
            <h1 id="co-title" className="max-w-[14ch] text-hero">
              {C.opening.headline}
            </h1>
            <p className="mt-6 max-w-[44ch] text-subheading">{C.opening.body}</p>
          </div>
          {/* What we made: from the first matching game to the last exam paper, rising */}
          <div className="flex items-end justify-center gap-3 lg:col-span-6">
            <Shot pic={pictures.kgMatch} width={200} className="w-[30%]" eager />
            <Shot pic={pictures.labDam} width={240} className="mb-10 w-[36%]" eager />
            <Shot pic={pictures.examPapers} width={200} className="mb-20 w-[30%]" eager />
          </div>
        </div>
      </section>

      {/* The story (white): a long read */}
      <section data-ground="white" aria-labelledby="co-story" className="ground-white">
        <div className="wrap py-24 md:py-32">
          <h2 id="co-story" className="text-heading">
            {C.story.headline}
          </h2>
          <p className="mt-10 max-w-[18ch] font-display text-hero font-bold text-blue">{C.story.question}</p>
          {/* Each part of the story beside what it's about, zigzagging down the page */}
          <div className="mt-16 grid gap-20 md:gap-28">
            {C.story.paragraphs.map((p, i) => (
              <div key={p} className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-6">
                <p className={`text-subheading lg:col-span-5 ${i % 2 ? "lg:order-2 lg:col-start-8" : ""}`}>{p}</p>
                <div className={`lg:col-span-6 ${i % 2 ? "lg:order-1" : "lg:col-start-7"}`}>{storyPicture(i)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Here for (mist): purpose, vision, promise, rising */}
      <section data-ground="mist" aria-label={C.hereFor.map((h) => h.label).join(" ")} className="ground-mist">
        <div className="wrap py-24 md:py-32">
          <dl className="grid gap-4 md:grid-cols-3 md:items-end">
            {C.hereFor.map((h, i) => (
              <div key={h.label} className="ground-white rounded-card p-6 shadow-soft md:min-h-[var(--h)] md:p-8" style={{ ["--h" as string]: `${12 + i * 4}rem` }}>
                <dt className="font-display text-subheading font-semibold text-blue">{h.label}</dt>
                <dd className="mt-3 text-subheading">{h.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <BeliefStack />

      {/* How we work (white) */}
      <section data-ground="white" aria-labelledby="co-how" className="ground-white">
        <div className="wrap py-24 md:py-32">
          <h2 id="co-how" className="text-heading">
            {C.howWeWork.headline}
          </h2>
          <dl className="mt-12 grid gap-10 md:grid-cols-2 md:gap-x-6 md:gap-y-14">
            {C.howWeWork.items.map((w) => (
              <div key={w.title} className="border-t-4 border-blue pt-4">
                <dt className="font-display text-subheading font-semibold">{w.title}</dt>
                <dd className="mt-2 max-w-[40ch]">{w.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Our mark (Simien Blue) */}
      <section data-ground="simien" aria-labelledby="co-mark" className="ground-simien">
        <div className="wrap grid gap-12 py-24 md:py-32 lg:grid-cols-12 lg:items-center lg:gap-6">
          <div className="lg:col-span-6">
            <h2 id="co-mark" className="text-heading">
              {C.mark.headline}
            </h2>
            <p className="mt-6 max-w-[44ch] text-subheading">{C.mark.body}</p>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <LogoMark variant="symbol" tone="light" title={null} className="mx-auto h-auto w-40 md:w-56" />
          </div>
        </div>
      </section>

      {/* The team (white): three portraits at rising heights */}
      <section data-ground="white" aria-labelledby="co-team" className="ground-white">
        <div className="wrap py-24 md:py-32">
          <h2 id="co-team" className="text-heading">
            {C.team.headline}
          </h2>
          <p className="mt-4 max-w-[44ch] text-subheading">{C.team.lead}</p>
          <ul className="mt-14 grid gap-14 md:grid-cols-3 md:items-end md:gap-6">
            {C.members.map((m, i) => {
              const photo = portraits[m.slug];
              return (
                <li key={m.slug} style={{ ["--rise" as string]: `${(2 - i) * 4}rem` }} className="md:pb-[var(--rise)]">
                  <Link href={`/about/${m.slug}`} className="group block rounded-card focus-visible:outline-3">
                    {photo ? (
                      <Image
                        src={photo.src}
                        alt={m.name}
                        width={photo.width}
                        height={photo.height}
                        sizes={`(min-width: 768px) ${photo.width}px, min(${photo.width}px, 100vw)`}
                        className="h-auto w-full rounded-card shadow-soft transition-transform duration-300 group-hover:-translate-y-1"
                        style={{ maxWidth: photo.width }}
                      />
                    ) : (
                      <span aria-hidden="true" className="grid aspect-square w-full max-w-[285px] place-items-center rounded-card bg-mist font-display text-hero font-bold text-blue">
                        {m.initials}
                      </span>
                    )}
                    <span className="mt-5 block font-display text-subheading font-semibold">{m.name}</span>
                    <span className="mt-1 block">{m.role}</span>
                    <span className="link mt-3 inline-block">{C.team.profileCta}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* In short (mist) */}
      <section data-ground="mist" aria-labelledby="co-short" className="ground-mist">
        <div className="wrap grid gap-12 py-24 md:py-32 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-6">
            <h2 id="co-short" className="text-heading">
              {C.inShort.headline}
            </h2>
            <dl className="mt-10 border-t border-soft">
              {C.inShort.rows.map((r) => (
                <div key={r.label} className="grid gap-1 border-b border-soft py-4 sm:grid-cols-[11rem_1fr] sm:gap-4">
                  <dt className="font-medium text-blue">{r.label}</dt>
                  <dd>{r.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <h3 className="font-display text-subheading font-semibold">{C.inShort.aboutTitle}</h3>
            <p className="mt-4">{C.inShort.about}</p>
          </div>
        </div>
      </section>
    </>
  );
}
