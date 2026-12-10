import type { Metadata } from "next";
import Link from "next/link";
import { Shot } from "@/components/Shot";
import { Sentence } from "@/components/build/Sentence";
import { pictures, site } from "@/content/site";

const B = site.build;

export const metadata: Metadata = {
  title: { absolute: site.meta.build.title },
  description: site.meta.build.description,
  alternates: { canonical: "/services" },
  openGraph: { title: site.meta.build.title, description: site.meta.build.description, url: "/services" },
};

export default function BuildPage() {
  return (
    <>
      {/* Opening + the sentence you finish (white) */}
      <section data-ground="white" aria-labelledby="build-title" className="ground-white">
        <div className="wrap pb-24 pt-28 md:pb-32 md:pt-36">
          <h1 id="build-title" className="text-heading">
            {B.opening.headline}
          </h1>
          <p className="mt-4 max-w-[44ch] text-muted">{B.opening.body}</p>
          <div className="mt-14 md:mt-20">
            <Sentence />
          </div>
        </div>
      </section>

      {/* We run what we build (mist) */}
      <section data-ground="mist" aria-labelledby="build-own" className="ground-mist">
        <div className="wrap grid gap-12 py-24 md:py-32 lg:grid-cols-12 lg:items-center lg:gap-6">
          <div className="lg:col-span-4">
            <Shot pic={pictures.lessons} width={320} className="mx-auto w-[80%] lg:mx-0 lg:w-full" />
          </div>
          <div className="lg:col-span-6 lg:col-start-6">
            <h2 id="build-own" className="max-w-[16ch] text-heading">
              {B.ourProduct.headline}
            </h2>
            <p className="mt-5 max-w-[46ch]">{B.ourProduct.body}</p>
            <Link href={B.ourProduct.cta.href} className="btn btn-blue mt-8">
              {B.ourProduct.cta.label}
            </Link>
          </div>
        </div>
      </section>

      {/* What we make (blue): a tall list of very large words that open when tapped */}
      <section data-ground="blue" aria-labelledby="build-make" className="ground-blue">
        <div className="wrap py-24 md:py-32">
          <h2 id="build-make" className="text-subheading font-display font-semibold">
            {B.whatWeMake.headline}
          </h2>
          <div className="mt-8 border-t border-deep">
            {B.whatWeMake.items.map((m) => (
              <details key={m.title} className="group border-b border-deep">
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-hero font-bold [&::-webkit-details-marker]:hidden">
                  {m.title}
                  <span aria-hidden="true" className="block size-[0.6em] shrink-0 rounded-[22%] bg-white transition-transform duration-300 group-open:rotate-45" />
                </summary>
                <p className="max-w-[46ch] pb-8 text-subheading">{m.body}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* How it goes (white): four steps, as a staircase */}
      <section data-ground="white" aria-labelledby="build-how" className="ground-white">
        <div className="wrap py-24 md:py-32">
          <h2 id="build-how" className="max-w-[20ch] text-heading">
            {B.howItGoes.headline}
          </h2>
          <ol className="mt-14 grid gap-6 md:grid-cols-4 md:items-end md:gap-4">
            {B.howItGoes.steps.map((s, i) => (
              <li key={s.title}>
                <div className="border-t-4 border-blue pt-4">
                  <h3 className="font-display text-subheading font-semibold">{s.title}</h3>
                  <p className="mt-2">{s.body}</p>
                </div>
                {/* the step itself: each one a block higher */}
                <div aria-hidden="true" className="mt-6 hidden rounded-card bg-blue md:block" style={{ height: `${2 + i * 3}rem` }} />
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Questions (mist) */}
      <section data-ground="mist" aria-labelledby="build-q" className="ground-mist">
        <div className="wrap py-24 md:py-32">
          <h2 id="build-q" className="text-heading">
            {B.questions.headline}
          </h2>
          <div className="mt-10 max-w-3xl border-t border-soft">
            {B.questions.items.map((q) => (
              <details key={q.q} className="border-b border-soft">
                <summary className="flex min-h-14 cursor-pointer items-center py-4 font-display text-subheading font-semibold">{q.q}</summary>
                <p className="max-w-[52ch] pb-6">{q.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Closing (Simien Blue) */}
      <section data-ground="simien" aria-labelledby="build-close" className="ground-simien">
        <div className="wrap py-24 md:py-32">
          <h2 id="build-close" className="max-w-[16ch] text-hero">
            {B.closing.headline}
          </h2>
          <Link href={B.closing.cta.href} className="btn btn-white mt-8">
            {B.closing.cta.label}
          </Link>
        </div>
      </section>
    </>
  );
}
