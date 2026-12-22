import type { NavItem, SocialLink } from "./types";

export const site = {
  name: "Ahmad Ali",
  headline:
    "Senior Software Engineer — AI Engineering, System Architecture and Technical Leadership",
  tagline: "Engineering intelligent systems.",
  description:
    "Senior software engineer building AI-powered products, reliable backend systems and cloud infrastructure, and leading hands-on engineering teams.",
  url: "https://the-ahmad-dev.github.io",
  email: "ahmd.ali.sabir@gmail.com",
  phone: "+92 301 5306761",
  phoneHref: "tel:+923015306761",
  whatsappHref: "https://wa.me/923015306761",
  copyright: "© 2026 Ahmad Ali",
  footerNote: "Projects are anonymised; diagrams are illustrative.",
} as const;

export const socialLinks: readonly SocialLink[] = [
  { label: "GitHub", href: "https://github.com/the-ahmad-dev" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ahmdalli" },
];

/** Primary navigation. Contact is a separate call to action. */
export const nav: readonly NavItem[] = [
  { label: "Work", href: "/work/", ready: true },
  { label: "Expertise", href: "/expertise/", ready: true },
  { label: "Experience", href: "/experience/", ready: true },
  { label: "About", href: "/about/", ready: true },
];
