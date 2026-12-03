import { Database, Globe, Layers, Server } from "lucide-react";
import { SectionShell } from "@/components/layout/SectionShell";
import { StaggerGrid, StaggerItem } from "@/components/motion/StaggerGrid";
import { skillGroups } from "@/data/skills";
import type { SkillGroup } from "@/types/portfolio";

const categoryIcons: Record<SkillGroup["id"], typeof Layers> = {
  frontend: Layers,
  backend: Server,
  database: Database,
  deployment: Globe,
};

export function SkillsSection() {
  return (
    <SectionShell
      description="Organized across the full web stack — frontend interfaces, backend logic, data storage, and deployment."
      eyebrow="Skills"
      id="skills"
      indexLabel="02"
      theme="navy"
      title="Tools & Stack"
    >
      <StaggerGrid className="grid gap-6 sm:grid-cols-2">
        {skillGroups.map((group) => {
          const Icon = categoryIcons[group.id];
          return (
            <StaggerItem key={group.id}>
              <article className="flex h-full flex-col rounded-xl border border-offwhite/20 bg-navy p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-xl font-bold text-offwhite">
                      {group.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-6 text-offwhite/75">
                      {group.description}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-orange/40 text-orange"
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                </div>

                <div className="mt-6 flex-1">
                  {group.items.length > 0 ? (
                    <ul className="flex flex-wrap gap-2">
                      {group.items.map((tool) => (
                        <li
                          className="rounded-md border border-offwhite/25 px-3 py-1.5 font-mono text-xs font-medium text-offwhite"
                          key={tool}
                        >
                          {tool}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="rounded-lg border border-dashed border-offwhite/25 px-4 py-3.5">
                      <p className="font-mono text-xs font-semibold text-orange uppercase">
                        Tools slot ready
                      </p>
                      <p className="mt-1 text-xs leading-5 text-offwhite/75">
                        Add your {group.title.toLowerCase()} tools in{" "}
                        <code className="font-mono text-offwhite">data/skills.ts</code>.
                      </p>
                    </div>
                  )}
                </div>
              </article>
            </StaggerItem>
          );
        })}
      </StaggerGrid>
    </SectionShell>
  );
}
