import type { ExperienceItem } from "@/types/portfolio";

/**
 * Add or update experience entries here — no layout edits required.
 */
export const experiences: ExperienceItem[] = [
  {
    id: "dalandanan-nhs-admin-aide",
    role: "Administrative Aide & IT Support (Contract of Service)",
    organization: "Dalandanan National High School",
    period: "Sep 2026 – Present",
    current: true,
    duties: [
      "Supported day-to-day school administrative tasks, records, and office documentation.",
      "Set up, installed, and troubleshot hardware and software across school computer laboratories.",
      "Diagnosed and repaired office and school printers to keep daily operations running smoothly.",
      "Installed and configured software for teaching and non-teaching personnel.",
      "Performed hardware maintenance and SSD upgrades on staff and school laptops.",
    ],
  },
  {
    id: "svcg-it-intern",
    role: "IT Intern (OJT), Accounting Department",
    organization: "Silicon Valley Computer Group Phil. Inc.",
    period: "Dec 2025 – Mar 2026",
    duties: [
      "Maintained and organized digital records and Excel spreadsheets.",
      "Extracted, verified, and organized data into structured spreadsheets.",
      "Transcribed and encoded information from scanned documents.",
      "Used Excel formulas and data validation to improve accuracy and reduce errors.",
    ],
  },
  {
    id: "valenzuela-admin-aide",
    role: "Administrative Aide (Job Order)",
    organization: "Valenzuela City Government",
    period: "Jun – Sep 2024",
    duties: [
      "Organized, packed, and distributed school supplies to public schools.",
      "Coordinated with team members to support timely daily operations.",
    ],
  },
];
