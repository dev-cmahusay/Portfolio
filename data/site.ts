import type { SiteConfig } from "@/types/portfolio";

export const siteConfig: SiteConfig = {
  name: "Christian Mahusay",
  role: "Web Developer",
  tagline:
    "BS Information Technology graduate building practical fullstack web applications, structured data systems, and dependable IT solutions.",
  location: "Valenzuela City, Philippines",
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://cmahusay-portfolio.dev-cmahusay.workers.dev",
  seoDescription:
    "Portfolio of Christian Mahusay — BS Information Technology graduate and Web Developer experienced in fullstack web applications, data management, and IT support.",
  about: {
    headline: "Practical fullstack development, backed by hands-on IT experience.",
    paragraphs: [
      "I am a BS Information Technology graduate (Major in Information Management) focused on building clear, organized, and database-driven web applications. My background spans dashboards, record management, reporting systems, and structured data workflows.",
      "Alongside web development, I handle real-world IT support—maintaining computer laboratories, troubleshooting hardware and printers, upgrading laptops, and supporting staff software needs. I adapt quickly to new languages and frameworks and use AI-assisted coding workflows to build faster while keeping code clean, tested, and reliable.",
    ],
    highlights: [
      { label: "Degree", value: "BS Information Technology" },
      { label: "Focus", value: "Fullstack Web & Systems" },
      { label: "Workflow", value: "AI-Assisted Dev · Fast Adapter" },
    ],
    isPlaceholder: false,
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
