import { education } from "@/content/experience";
import { pages } from "@/content/pages";
import { site, socialLinks } from "@/content/site";

const personId = `${site.url}/#person`;
const websiteId = `${site.url}/#website`;

/** schema.org Person. Education is degree-level only; no employer or project is named. */
function person() {
  return {
    "@type": "Person",
    "@id": personId,
    name: site.name,
    jobTitle: "Senior Software Engineer",
    url: `${site.url}/`,
    email: `mailto:${site.email}`,
    telephone: site.phone,
    sameAs: socialLinks.map((l) => l.href),
    address: { "@type": "PostalAddress", addressLocality: "Lahore", addressCountry: "PK" },
    alumniOf: { "@type": "CollegeOrUniversity", name: education.institution },
    knowsAbout: [
      "AI engineering",
      "LLM applications",
      "Backend engineering",
      "System architecture",
      "Cloud infrastructure",
      "Technical leadership",
    ],
  };
}

function website() {
  return {
    "@type": "WebSite",
    "@id": websiteId,
    url: `${site.url}/`,
    name: site.name,
    description: site.description,
    inLanguage: "en",
    publisher: { "@id": personId },
    author: { "@id": personId },
  };
}

/** Homepage: the person and the website that presents them. */
export function homeJsonLd() {
  return { "@context": "https://schema.org", "@graph": [person(), website()] };
}

/** About page: a profile page whose main entity is the person. */
export function aboutJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      person(),
      {
        "@type": "ProfilePage",
        "@id": `${site.url}${pages.about.path}#profile`,
        url: `${site.url}${pages.about.path}`,
        name: `${pages.about.metaTitle} — ${site.name}`,
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": personId },
      },
    ],
  };
}

/** Breadcrumb trail for a secondary page: Home, then the page. */
export function breadcrumbJsonLd(name: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
      { "@type": "ListItem", position: 2, name, item: `${site.url}${path}` },
    ],
  };
}
