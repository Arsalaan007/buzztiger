import type { MetadataRoute } from "next";
import { services } from "@/lib/data";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.buzztiger.in";
  const paths = ["/", "/about/", "/services/", "/work/", "/team/", "/contact/", ...services.map((s) => `/services/${s.slug}/`)];
  return paths.map((p) => ({ url: base + p, lastModified: new Date("2026-12-13") }));
}
