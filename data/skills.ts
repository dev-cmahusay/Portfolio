import type { SkillGroup } from "@/types/portfolio";

/**
 * Add or edit tools inside each category's `items` array.
 */
export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend",
    description:
      "Responsive interfaces, component-based UIs, and clean styling across modern frameworks.",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React.js",
      "Next.js",
      "Svelte",
      "Tailwind CSS",
      "Bootstrap",
    ],
  },
  {
    id: "backend",
    title: "Backend",
    description:
      "Web application logic, APIs, validation, and AI-assisted development workflows.",
    items: [
      "PHP",
      "Laravel",
      "Node.js",
      "REST APIs",
      "AI-Assisted Coding",
    ],
  },
  {
    id: "database",
    title: "Database",
    description:
      "Relational databases, record management, spreadsheets, and data integrity.",
    items: [
      "MySQL",
      "Supabase",
      "Database Management",
      "Data Validation",
      "Excel & Google Sheets",
    ],
  },
  {
    id: "deployment",
    title: "Deployment & IT",
    description:
      "Edge deployment, version control, and hands-on hardware and software troubleshooting.",
    items: [
      "Cloudflare",
      "Git",
      "GitHub",
      "Software & Hardware Troubleshooting",
      "Documentation",
    ],
  },
];

export const skillsFootnote =
  "Comfortable adapting to new languages, frameworks, and tools as project needs evolve—and utilizing AI-assisted coding workflows to accelerate delivery without sacrificing code quality.";
