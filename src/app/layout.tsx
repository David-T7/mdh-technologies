import type { Metadata, Viewport } from "next";
import "./globals.css";
import { fontVariables } from "@/lib/fonts";
import { COLORS } from "@/lib/brand";
import { Dock } from "@/components/Dock";
import { SiteLogo } from "@/components/SiteLogo";
import { sceneChoiceScript } from "@/components/home/SceneMount";
import { Footer } from "@/components/Footer";
import { company, site } from "@/content/site";

const description = site.meta.home.description;

export const metadata: Metadata = {
  metadataBase: new URL(company.url),
  title: {
    default: site.meta.home.title,
    template: `%s | ${company.name}`,
  },
  description,
  applicationName: company.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: company.name,
    locale: "en_US",
    url: "/",
    description,
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  // One theme. The browser bar matches the blue hero (Abay Blue).
  themeColor: COLORS.abayBlue,
  colorScheme: "light",
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: company.name,
  legalName: company.legalName,
  url: company.url,
  logo: `${company.url}/brand/app-icon-blue.png`,
  email: company.infoEmail,
  telephone: company.phone.replace(/\s/g, ""),
  address: {
    "@type": "PostalAddress",
    streetAddress: company.address.street,
    addressLocality: company.address.city,
    addressCountry: company.address.country,
  },
  founder: site.company.members.map((m) => ({ "@type": "Person", name: m.name })),
  makesOffer: {
    "@type": "Offer",
    itemOffered: {
      "@type": "SoftwareApplication",
      name: "ET Learning Hub",
      url: company.product.web,
      applicationCategory: "EducationalApplication",
    },
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <head>
        {/* Decide 3D or the flat stair before the first paint */}
        <script dangerouslySetInnerHTML={{ __html: sceneChoiceScript }} />
      </head>
      <body className="min-h-dvh">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
                  <a
            href="#main"
            className="btn btn-white sr-only z-[60] focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
          >
            {site.ui.skipToContent}
          </a>
          <SiteLogo />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
          <Dock />
      </body>
    </html>
  );
}
