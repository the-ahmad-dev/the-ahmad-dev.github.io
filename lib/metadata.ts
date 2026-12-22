import type { Metadata } from "next";
import { site } from "@/content/site";

interface PageMeta {
  /** Page title without the site suffix; the root layout template appends it. */
  title: string;
  description: string;
  path: string;
  /** Use the title as-is, without the site-name suffix (homepage). */
  absoluteTitle?: boolean;
}

export function pageMetadata({ title, description, path, absoluteTitle }: PageMeta): Metadata {
  const full = absoluteTitle ? title : `${title} — ${site.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: site.name, title: full, description, url: path },
    twitter: { card: "summary_large_image", title: full, description },
  };
}
