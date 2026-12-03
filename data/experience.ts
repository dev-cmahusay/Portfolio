import type { ExperienceItem } from "@/types/portfolio";

/**
 * Add or update experience entries here — no layout edits required.
 */
export const experiences: ExperienceItem[] = [
  {
    id: "dalandanan-nhs-admin-aide",
    role: "Administrative Aide (COS)",
    organization: "Dalandanan National High School",
    period: "Current",
    current: true,
    duties: [],
    note: "Start date and key responsibilities to be added.",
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
    id: "valenzuela-admin-aide-1",
    role: "Admin Aide I (Job Order)",
    organization: "Valenzuela City Government",
    period: "Jun – Sep 2024",
    duties: [
      "Organized, packed, and distributed school supplies to public schools.",
      "Coordinated with team members to support timely daily operations.",
    ],
  },
];
