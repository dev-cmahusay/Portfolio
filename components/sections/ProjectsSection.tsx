import { ArrowUpRight, Code2 } from "lucide-react";
import { ComingSoonCard } from "@/components/layout/ComingSoonCard";
import { SectionShell } from "@/components/layout/SectionShell";
import { PressLink } from "@/components/motion/PressButton";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";

export function ProjectsSection() {
  if (projects.length === 0 && siteConfig.emptySections.projects === "hide") {
    return null;
  }

  return (
    <SectionShell
      description="Selected fullstack applications with live demos, source code, and the stack behind each build."
      eyebrow="Projects"
      id="projects"
      indexLabel="03"
      theme="light"
      title="Selected Work"
    >
      {projects.length === 0 ? (
        <ComingSoonCard
          dataFileHint="data/projects.ts"
          description="Projects are currently being prepared for showcase. Each card will display a preview image, project summary, tech stack, live demo, and GitHub repository link."
          theme="light"
          title="Featured projects on the way"
        />
      ) : (
        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((project) => (
            <article
              className="group flex flex-col overflow-hidden rounded-xl border border-navy/20 bg-offwhite transition-transform duration-200 ease-out hover:-translate-y-1"
              key={project.id}
            >
              <div className="aspect-[16/10] w-full overflow-hidden border-b border-navy/15 bg-navy">
                <img
                  alt={project.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-200 ease-out group-hover:scale-[1.04]"
                  loading="lazy"
                  src={project.image}
                />
              </div>

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-xl font-bold text-navy">
                    {project.title}
                  </h3>
                  {project.year ? (
                    <span className="font-mono text-xs font-semibold text-navy/70">
                      {project.year}
                    </span>
                  ) : null}
                </div>

                <p className="mt-3 flex-1 text-sm leading-6 text-navy/80 sm:text-base">
                  {project.summary}
                </p>

                <ul
                  aria-label="Technologies used"
                  className="mt-5 flex flex-wrap gap-2"
                >
                  {project.stack.map((tech) => (
                    <li
                      className="rounded bg-navy px-2.5 py-1 font-mono text-xs font-medium text-offwhite"
                      key={tech}
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-navy/15 pt-5">
                  {project.demoUrl ? (
                    <PressLink
                      className="inline-flex items-center gap-1.5 rounded-md bg-orange px-4 py-2 text-xs font-bold text-navy transition-opacity duration-150 hover:opacity-90"
                      href={project.demoUrl}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </PressLink>
                  ) : null}

                  {project.codeUrl ? (
                    <PressLink
                      className="inline-flex items-center gap-1.5 rounded-md border border-navy/30 px-4 py-2 text-xs font-bold text-navy transition-colors duration-150 hover:bg-navy hover:text-offwhite"
                      href={project.codeUrl}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      <Code2 aria-hidden="true" className="h-3.5 w-3.5" />
                      <span>Source Code</span>
                    </PressLink>
                  ) : null}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </SectionShell>
  );
}
