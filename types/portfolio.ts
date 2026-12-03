export type SectionTheme = "navy" | "light";

export type EmptySectionBehavior = "coming-soon" | "hide";

export interface SocialLinks {
  email: string;
  github: {
    handle: string;
    url: string;
  };
  linkedin: {
    handle: string;
    url: string;
  };
}

export interface SectionVisibilityConfig {
  /** Show a "Coming soon" card or hide the section entirely when it has 0 entries. */
  projects: EmptySectionBehavior;
  certificates: EmptySectionBehavior;
  education: EmptySectionBehavior;
}

export interface SiteConfig {
  name: string;
  role: string;
  tagline: string;
  location: string;
  siteUrl: string;
  seoDescription: string;
  about: {
    headline: string;
    paragraphs: string[];
    highlights: Array<{
      label: string;
      value: string;
    }>;
    isPlaceholder: boolean;
  };
  links: SocialLinks;
  emptySections: SectionVisibilityConfig;
}

export interface SkillGroup {
  id: "frontend" | "backend" | "database" | "deployment";
  title: string;
  description: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  summary: string;
  /** Optional path under public/ (e.g. "/images/projects/app.png"). Omit to render an image slot placeholder. */
  image?: string;
  imageAlt: string;
  imageFit?: "cover" | "contain";
  imageHint?: string;
  badge?: string;
  stack: string[];
  demoUrl?: string;
  codeUrl?: string;
  year?: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  verifyUrl?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  current?: boolean;
  duties: string[];
  note?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  details?: string[];
}
