import type { MetadataRoute } from "next";
import { company, site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [...site.nav.map((n) => (n.href === "/" ? "" : n.href)), ...site.company.members.map((m) => `/about/${m.slug}`)];
  return routes.map((path) => ({
    url: `${company.url}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
