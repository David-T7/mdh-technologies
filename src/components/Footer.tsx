import Link from "next/link";
import { company, site } from "@/content/site";
import { LogoMark } from "./Logo";

/** Bottom of every page (Simien Blue). Keeps room at the very bottom for the dock. */
export function Footer() {
  const f = site.footer;
  return (
    <footer className="ground-simien relative pb-[var(--dock-room)]">
      <div className="wrap grid gap-12 pt-20 md:pt-24 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-6">
          <LogoMark variant="stacked" tone="light" className="h-12 w-auto md:h-14" />
          <p className="mt-10 max-w-[14ch] font-display text-heading font-bold">{f.line}</p>
        </div>

        <nav aria-label={site.ui.placesLabel} className="lg:col-span-2 lg:col-start-8">
          <ul className="grid gap-1">
            {site.nav.map((p) => (
              <li key={p.href}>
                <Link href={p.href} className="inline-flex min-h-11 items-center hover:underline">
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <address className="grid content-start gap-1 not-italic lg:col-span-3">
          <span className="flex min-h-11 items-center">{company.address.short}</span>
          <a href={company.phoneHref} className="inline-flex min-h-11 items-center hover:underline">
            {company.phone}
          </a>
          <a href={`mailto:${company.infoEmail}`} className="inline-flex min-h-11 items-center break-all hover:underline">
            {company.infoEmail}
          </a>
        </address>

        <p className="border-t border-line pt-6 text-small text-muted lg:col-span-12">{f.copyright}</p>
      </div>
    </footer>
  );
}
