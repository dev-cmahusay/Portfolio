import type { SkillGroup } from "@/types/portfolio";

/**
 * Add your tools inside each category's `items` array.
 * Categories with an empty array render a clean placeholder slot automatically.
 */
export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend",
    description: "User interfaces, responsive layouts, and interactive client experiences.",
    items: [
      // e.g. "TypeScript", "React", "Next.js", "Tailwind CSS", "HTML5 & CSS3"
    ],
  },
  {
    id: "backend",
    title: "Backend",
    description: "APIs, server-side validation, business logic, and integrations.",
    items: [
      // e.g. "Node.js", "REST APIs", "Server Actions", "Zod"
    ],
  },
  {
    id: "database",
    title: "Database",
    description: "Relational modeling, structured queries, and data integrity.",
    items: [
      // e.g. "PostgreSQL", "SQLite / D1", "SQL", "Excel Data Modeling"
    ],
  },
  {
    id: "deployment",
    title: "Deployment",
    description: "Version control, edge hosting, builds, and production workflows.",
    items: [
      // e.g. "Cloudflare Workers", "Git & GitHub", "Vite", "CI/CD"
    ],
  },
];
