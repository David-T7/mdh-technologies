import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { site, type TeamMember } from "@/content/site";
import { portraits } from "@/lib/portraits";

const members = site.company.members;
const L = site.company.profile;

const find = (slug: string): TeamMember | undefined => members.find((m) => m.slug === slug);

export function generateStaticParams() {
  return members.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const m = find((await params).slug);
  if (!m) return {};
  const title = `${m.name}, ${m.role} | MDH Technologies`;
  return {
    title: { absolute: title },
    description: m.profile.summary,
    alternates: { canonical: `/about/${m.slug}` },
    openGraph: { title, description: m.profile.summary, url: `/about/${m.slug}`, type: "profile" },
  };
}

/**
 * `params` is URL data, so it is read inside <Suspense> (Cache Components).
 * Every founder is prerendered by generateStaticParams, so the fallback is
 * rarely seen.
 */
export default function FounderPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<div aria-hidden="true" className="ground-mist min-h-[80svh]" />}>
      <Profile params={params} />
    </Suspense>
  );
}

function Heading({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="font-display text-subheading font-semibold text-blue">
      {children}
    </h2>
  );
}

async function Profile({ params }: { params: Promise<{ slug: string }> }) {
  const m = find((await params).slug);
  if (!m) notFound();
  const p = m.profile;
  const photo = portraits[m.slug];
  const next = members[(members.indexOf(m) + 1) % members.length];

  return (
    <>
      {/* Introduction (mist) */}
      <section data-ground="mist" aria-labelledby="f-name" className="ground-mist">
        <div className="wrap pb-20 pt-28 md:pb-28 md:pt-36">
          <Link href="/about#co-team" className="link inline-flex min-h-11 items-center">
            {L.back}
          </Link>
          <div className="mt-8 grid gap-10 md:grid-cols-12 md:items-end md:gap-6">
            <div className="md:col-span-4">
              {photo ? (
                <Image
                  src={photo.src}
                  alt={m.name}
                  width={photo.width}
                  height={photo.height}
                  sizes={`min(${photo.width}px, 100vw)`}
                  preload
                  className="h-auto w-full rounded-card shadow-soft"
                  style={{ maxWidth: photo.width }}
                />
              ) : (
                <span aria-hidden="true" className="grid aspect-square w-full max-w-[285px] place-items-center rounded-card bg-white font-display text-hero font-bold text-blue">
                  {m.initials}
                </span>
              )}
            </div>
            <div className="md:col-span-7 md:col-start-6">
              <p className="font-medium text-blue">{m.role}</p>
              <h1 id="f-name" className="mt-2 text-hero">
                {m.name}
              </h1>
              <p className="mt-6 max-w-[48ch] text-subheading">{m.bio}</p>
              {p.highlights.length > 0 && (
                <ul className="mt-6 flex flex-wrap gap-2">
                  {p.highlights.map((h) => (
                    <li key={h} className="rounded-button bg-white px-3 py-1.5 text-small text-blue">
                      {h}
                    </li>
                  ))}
                </ul>
              )}
              {m.links.length > 0 && (
                <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                  {m.links.map((l) => (
                    <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-11 items-center">
                      {l.label}
                      <span className="sr-only"> {site.ui.opensNewTab}</span>
                    </a>
                  ))}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* The CV (white) */}
      <section data-ground="white" aria-label={p.headline} className="ground-white">
        <div className="wrap grid gap-16 py-20 md:py-28 lg:grid-cols-12 lg:gap-6">
          <div className="grid gap-16 lg:col-span-7">
            {p.experience.length > 0 && (
              <section aria-labelledby="f-exp">
                <Heading id="f-exp">{L.experience}</Heading>
                <ol className="mt-6 border-t border-mist">
                  {p.experience.map((e) => (
                    <li key={`${e.title}-${e.org}`} className="border-b border-mist py-6">
                      <h3 className="font-display text-subheading font-semibold">{e.title}</h3>
                      <p className="mt-1">
                        {e.org}
                        {e.place ? ` · ${e.place}` : ""}
                      </p>
                      <p className="mt-1 text-small text-muted">{e.period}</p>
                      {e.points.length > 0 && (
                        <ul className="mt-3 grid list-disc gap-1.5 pl-5">
                          {e.points.map((pt) => (
                            <li key={pt}>{pt}</li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {p.projects.length > 0 && (
              <section aria-labelledby="f-work">
                <Heading id="f-work">{L.work}</Heading>
                <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                  {p.projects.map((pr) => (
                    <li key={pr.name} className="ground-mist rounded-card p-6">
                      <h3 className="font-display font-semibold">{pr.name}</h3>
                      <p className="mt-2">{pr.summary}</p>
                      {pr.link && (
                        <a href={pr.link.href} target="_blank" rel="noopener noreferrer" className="link mt-3 inline-flex min-h-11 items-center">
                          {pr.link.label}
                          <span className="sr-only"> {site.ui.opensNewTab}</span>
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          <div className="grid content-start gap-14 lg:col-span-4 lg:col-start-9">
            {p.education.length > 0 && (
              <section aria-labelledby="f-edu">
                <Heading id="f-edu">{L.education}</Heading>
                <ul className="mt-5 grid gap-5">
                  {p.education.map((ed) => (
                    <li key={ed.degree}>
                      <p className="font-medium">{ed.degree}</p>
                      <p>{ed.school}</p>
                      {ed.note && <p className="text-small text-muted">{ed.note}</p>}
                      <p className="text-small text-muted">{ed.period}</p>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {p.skills.length > 0 && (
              <section aria-labelledby="f-skills">
                <Heading id="f-skills">{L.skills}</Heading>
                <dl className="mt-5 grid gap-4">
                  {p.skills.map((s) => (
                    <div key={s.group}>
                      <dt className="font-medium">{s.group}</dt>
                      <dd className="mt-1">{s.items.join(", ")}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}
            {p.recognition.length > 0 && (
              <section aria-labelledby="f-rec">
                <Heading id="f-rec">{L.recognition}</Heading>
                <ul className="mt-5 grid gap-3">
                  {p.recognition.map((r) => (
                    <li key={r.title}>
                      <p className="font-medium">{r.title}</p>
                      <p className="text-small text-muted">{r.detail}</p>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {p.languages.length > 0 && (
              <section aria-labelledby="f-lang">
                <Heading id="f-lang">{L.languages}</Heading>
                <ul className="mt-5 grid gap-1">
                  {p.languages.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>
      </section>

      {/* Next founder (blue) */}
      <section data-ground="blue" aria-label={L.next} className="ground-blue">
        <div className="wrap py-20 md:py-28">
          <Link href={`/about/${next.slug}`} className="group block rounded-card focus-visible:outline-3">
            <span className="block">{L.next}</span>
            <span className="mt-2 block font-display text-hero font-bold transition-transform duration-300 group-hover:translate-x-2">{next.name}</span>
            <span className="mt-1 block">{next.role}</span>
          </Link>
        </div>
      </section>
    </>
  );
}
