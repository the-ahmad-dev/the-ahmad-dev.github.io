/** Titles, descriptions and headers for the secondary pages. */
export const pages = {
  work: {
    path: "/work/",
    metaTitle: "Selected engineering work",
    description:
      "Anonymised engineering projects across AI systems, multi-tenant platforms and workforce software.",
    label: "Work",
    title: "Selected engineering work",
    lead: "Anonymised projects across AI systems, multi-tenant platforms, workforce software and infrastructure.",
    note: "Project names, data and diagrams are anonymised and illustrative.",
  },
  expertise: {
    path: "/expertise/",
    metaTitle: "Expertise",
    description:
      "AI engineering, backend and system architecture, cloud and DevOps, full-stack delivery and technical leadership.",
    label: "Expertise",
    title: "Expertise",
    lead: "Capabilities grouped by the kind of problem they solve, with the practices I use and where they apply.",
  },
  experience: {
    path: "/experience/",
    metaTitle: "Experience",
    description:
      "Career journey across full-stack engineering, AI products and technical leadership.",
    label: "Experience",
    title: "Experience",
    lead: "Full-stack engineering, AI products and technical leadership, from hands-on development to leading engineers.",
  },
  about: {
    path: "/about/",
    metaTitle: "About",
    description: "Background, engineering approach and contact details.",
    label: "About",
    title: "About",
    lead: "I'm a senior software engineer working across AI engineering, system architecture and technical leadership.",
  },
} as const;
