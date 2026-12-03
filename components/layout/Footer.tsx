import { ArrowUp, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/BrandIcons";
import { siteConfig } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="border-t border-offwhite/15 bg-navy text-offwhite"
      data-surface="navy"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <p className="font-display text-sm font-bold text-offwhite">
            {siteConfig.name}
          </p>
          <p className="mt-1 text-xs text-offwhite/75">
            © {year} {siteConfig.name}. Built for clarity, speed, and accessibility.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <a
            aria-label={`Email ${siteConfig.name}`}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-offwhite/80 hover:text-orange"
            href={`mailto:${siteConfig.links.email}`}
          >
            <Mail aria-hidden="true" className="h-4 w-4" />
            <span>Email</span>
          </a>
          <a
            aria-label="GitHub profile"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-offwhite/80 hover:text-orange"
            href={siteConfig.links.github.url}
            rel="noopener noreferrer"
            target="_blank"
          >
            <GitHubIcon aria-hidden="true" className="h-4 w-4" />
            <span>GitHub</span>
          </a>
          <a
            aria-label="LinkedIn profile"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-offwhite/80 hover:text-orange"
            href={siteConfig.links.linkedin.url}
            rel="noopener noreferrer"
            target="_blank"
          >
            <LinkedInIcon aria-hidden="true" className="h-4 w-4" />
            <span>LinkedIn</span>
          </a>
          <a
            className="inline-flex items-center gap-1.5 rounded-md border border-offwhite/25 px-3 py-1.5 font-mono text-xs font-medium text-offwhite transition-transform duration-120 hover:border-orange hover:text-orange active:scale-95"
            href="#hero"
          >
            <ArrowUp aria-hidden="true" className="h-3.5 w-3.5" />
            <span>Top</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
