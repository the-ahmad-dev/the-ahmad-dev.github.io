import type { MetadataRoute } from "next";
import { pages } from "@/content/pages";
import { site } from "@/content/site";

export const dynamic = "force-static";

/** The five public content pages. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", pages.work.path, pages.expertise.path, pages.experience.path, pages.about.path];
  return paths.map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.8,
  }));
}
