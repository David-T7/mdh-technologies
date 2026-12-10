import type { Metadata } from "next";
import { Conversation } from "@/components/hello/Conversation";
import { company, site } from "@/content/site";

const H = site.hello;

export const metadata: Metadata = {
  title: { absolute: site.meta.hello.title },
  description: site.meta.hello.description,
  alternates: { canonical: "/contact" },
  openGraph: { title: site.meta.hello.title, description: site.meta.hello.description, url: "/contact" },
};

/** Sending needs Brevo; without it, Send opens the visitor's email app instead. */
const canSend = Boolean(process.env.BREVO_API_KEY && process.env.CONTACT_FROM);

export default function HelloPage() {
  const f = H.findUs;
  const row = "grid gap-1 border-b border-soft py-4";
  return (
    <section data-ground="white" aria-labelledby="hello-title" className="ground-white">
      <div className="wrap grid gap-16 pb-24 pt-28 md:pb-32 md:pt-36 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-7">
          <h1 id="hello-title" className="text-hero">
            {H.opening.headline}
          </h1>
          <p className="mt-4 max-w-[40ch] text-subheading">{H.opening.body}</p>
          <div className="mt-14">
            <Conversation canSend={canSend} />
          </div>
        </div>

        <aside aria-labelledby="find-us" className="lg:col-span-4 lg:col-start-9 lg:pt-4">
          <h2 id="find-us" className="font-display text-subheading font-semibold">
            {f.headline}
          </h2>
          <dl className="mt-6 border-t border-soft">
            <div className={row}>
              <dt className="text-small text-muted">{f.call}</dt>
              <dd>
                <a href={company.phoneHref} className="link inline-flex min-h-11 items-center">
                  {company.phone}
                </a>
              </dd>
            </div>
            <div className={row}>
              <dt className="text-small text-muted">{f.email}</dt>
              <dd>
                <a href={`mailto:${company.infoEmail}`} className="link inline-flex min-h-11 items-center break-all">
                  {company.infoEmail}
                </a>
              </dd>
            </div>
            <div className={row}>
              <dt className="text-small text-muted">{f.visit}</dt>
              <dd>
                <address className="not-italic">{f.visitText}</address>
              </dd>
            </div>
            <div className={row}>
              <dt className="text-small text-muted">{f.help}</dt>
              <dd>
                <a href={company.telegram.href} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-11 items-center">
                  {f.helpText}
                  <span className="sr-only"> {site.ui.opensNewTab}</span>
                </a>
              </dd>
            </div>
          </dl>
          <a href={f.map.href} target="_blank" rel="noopener noreferrer" className="btn btn-blue mt-8">
            {f.map.label}
            <span className="sr-only"> {site.ui.opensNewTab}</span>
          </a>
        </aside>
      </div>
    </section>
  );
}
