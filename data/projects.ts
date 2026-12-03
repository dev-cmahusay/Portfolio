import type { ProjectItem } from "@/types/portfolio";

/**
 * Add screenshots under `public/images/projects/` and set `image: "/images/projects/<file>.png"`
 * on any entry below to replace its reserved image placeholder slot.
 */
export const projects: ProjectItem[] = [
  {
    id: "tms-portal",
    title: "Ticket Management System (TMS Portal)",
    badge: "Side Project",
    year: "2026",
    summary:
      "Personal side project built for fun and practice—a responsive multi-department ticketing portal with live ticket counts, 30-day resolution metrics, department queues, handler workload tracking, email notifications, and Turnstile protection.",
    image: "/images/projects/tms-portal.jpg",
    imageAlt:
      "Laptop and mobile preview of the TMS Portal dashboard showing open tickets, resolution metrics, and department tables",
    imageFit: "contain",
    stack: [
      "SvelteKit",
      "Tailwind CSS",
      "Supabase",
      "Cloudflare Workers",
      "Turnstile",
      "Resend",
    ],
    demoUrl: "https://tms.dev-cmahusay.workers.dev",
    codeUrl: "https://github.com/dev-cmahusay/TMS",
  },
  {
    id: "education-scholarship-management-system",
    title: "Education & Scholarship Management System",
    badge: "Capstone · School Project",
    year: "2025 – 2026",
    summary:
      "Web-based scholarship management platform featuring administrative dashboards, database operations, scholar record management, and reporting.",
    image: "/images/projects/scholarship-system.jpg",
    imageAlt:
      "Laptop and mobile preview of the GoServePH Education and Scholarship Management System portal",
    imageFit: "contain",
    stack: ["Laravel", "React.js", "Tailwind CSS", "MySQL"],
  },
  {
    id: "attendance-management-system",
    title: "Attendance Management System",
    badge: "School Project",
    year: "2025",
    summary:
      "Fullstack attendance tracking system built with attendance record management, an overview dashboard, and report generation.",
    image: "/images/projects/attendance-system.jpg",
    imageAlt:
      "Laptop and mobile preview of the Attendance Management System admin dashboard showing attendance rate, classes, schedules, and quick actions",
    imageFit: "contain",
    stack: ["Node.js", "React.js", "Tailwind CSS", "MySQL"],
  },
  {
    id: "ecommerce-budget-management",
    title: "Budget Management Module (E-Commerce Financials)",
    badge: "School Project",
    year: "2025",
    summary:
      "Financials and budget management module built as part of an e-commerce system—supporting department budget allocation, search and status filtering, remaining balance tracking, utilization charts, and reporting.",
    image: "/images/projects/budget-management.jpg",
    imageAlt:
      "Laptop and mobile preview of the Budget Management module showing department budget allocations, utilization donut chart, and spending distribution",
    imageFit: "contain",
    stack: ["PHP", "JavaScript", "MySQL", "Chart.js"],
  },
  {
    id: "library-management-system",
    title: "Library Management System",
    badge: "School Project",
    year: "2024",
    summary:
      "Database-driven library management system for organizing books, member records, and borrowing workflows.",
    image: "/images/projects/library-system.jpg",
    imageAlt:
      "Laptop and mobile preview of the Library Management System showing book catalog search, ISBN listings, and borrowing status",
    imageFit: "contain",
    stack: ["PHP", "JavaScript", "Bootstrap", "MySQL"],
  },
];
