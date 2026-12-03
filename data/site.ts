import type { SiteConfig } from "@/types/portfolio";

export const siteConfig: SiteConfig = {
  name: "Christian Mahusay",
  role: "Web Developer",
  tagline:
    "Building reliable, accessible fullstack web applications from interface to deployment.",
  location: "Valenzuela City, Philippines",
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://cmahusay-portfolio.dev-cmahusay.workers.dev",
  seoDescription:
    "Fullstack web developer portfolio of Christian Mahusay — web development projects, skills, experience, certificates, and contact.",
  about: {
    headline: "Fullstack focus, structured execution.",
    paragraphs: [
      "I am a web developer focused on building clear, responsive, and maintainable fullstack applications. I care about readable code, accessible interfaces, and shipping software that solves practical problems.",
      "Replace this short introduction in data/site.ts with your own story, focus areas, and what kind of web development work or team you are looking to contribute to next.",
    ],
    highlights: [
      { label: "Focus", value: "Fullstack Web Development" },
      { label: "Based in", value: "Valenzuela City, PH" },
      { label: "Availability", value: "Open to opportunities" },
    ],
    isPlaceholder: true,
  },
  links: {
    email: "dev.cmahusay@gmail.com",
    github: {
      handle: "dev-cmahusay",
      url: "https://github.com/dev-cmahusay",
    },
    linkedin: {
      handle: "christianmahusay",
      url: "https://www.linkedin.com/in/christianmahusay",
    },
  },
  // Switch any entry from "coming-soon" to "hide" if you prefer to hide empty sections until filled.
  emptySections: {
    projects: "coming-soon",
    certificates: "coming-soon",
    education: "coming-soon",
  },
};
