import { Briefcase, GraduationCap } from "lucide-react";
import { ComingSoonCard } from "@/components/layout/ComingSoonCard";
import { SectionShell } from "@/components/layout/SectionShell";
import { education } from "@/data/education";
import { experiences } from "@/data/experience";
import { siteConfig } from "@/data/site";

export function ExperienceEducationSection() {
  const showEducation =
    education.length > 0 || siteConfig.emptySections.education !== "hide";

  return (
    <SectionShell
      description="Hands-on experience supporting digital records, structured data workflows, and daily team operations."
      eyebrow="Background"
      id="experience"
      indexLabel="05"
      theme="light"
      title="Experience & Education"
    >
      <div className="space-y-16">
        {/* Experience Timeline */}
        <div>
          <div className="mb-8 flex items-center gap-3">
            <span
              aria-hidden="true"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-navy text-offwhite"
            >
              <Briefcase className="h-4 w-4" />
            </span>
            <h3 className="font-display text-2xl font-bold text-navy">
              Experience
            </h3>
          </div>

          <ol className="relative space-y-8 border-l-2 border-navy/25 pl-7 sm:pl-9">
            {experiences.map((entry) => (
              <li className="relative" key={entry.id}>
                <span
                  aria-hidden="true"
                  className={
                    entry.current
                      ? "absolute top-1.5 -left-[35px] h-4 w-4 rounded-full border-2 border-navy bg-orange sm:-left-[43px]"
                      : "absolute top-1.5 -left-[35px] h-4 w-4 rounded-full border-2 border-navy bg-offwhite sm:-left-[43px]"
                  }
                />

                <article className="rounded-xl border border-navy/20 bg-offwhite p-6 sm:p-7">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h4 className="font-display text-lg font-bold text-navy sm:text-xl">
                        {entry.role}
                      </h4>
                      <p className="mt-1 text-sm font-medium text-navy/80 sm:text-base">
                        {entry.organization}
                      </p>
                    </div>
                    <span
                      className={
                        entry.current
                          ? "inline-flex shrink-0 self-start rounded bg-orange px-2.5 py-1 font-mono text-xs font-bold text-navy uppercase"
                          : "inline-flex shrink-0 self-start rounded bg-navy px-2.5 py-1 font-mono text-xs font-medium text-offwhite"
                      }
                    >
                      {entry.period}
                    </span>
                  </div>

                  {entry.duties.length > 0 ? (
                    <ul className="mt-4 space-y-2 text-sm leading-6 text-navy/85 sm:text-base">
                      {entry.duties.map((duty) => (
                        <li className="flex items-start gap-2.5" key={duty}>
                          <span
                            aria-hidden="true"
                            className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-navy"
                          />
                          <span>{duty}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  {entry.note ? (
                    <p className="mt-4 inline-flex items-center rounded border border-dashed border-navy/30 px-3 py-1.5 font-mono text-xs text-navy/80">
                      {entry.note}
                    </p>
                  ) : null}
                </article>
              </li>
            ))}
          </ol>
        </div>

        {/* Education Subsection */}
        {showEducation ? (
          <div>
            <div className="mb-8 flex items-center gap-3">
              <span
                aria-hidden="true"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-navy text-offwhite"
              >
                <GraduationCap className="h-4 w-4" />
              </span>
              <h3 className="font-display text-2xl font-bold text-navy">
                Education
              </h3>
            </div>

            {education.length === 0 ? (
              <ComingSoonCard
                dataFileHint="data/education.ts"
                description="Academic background, degree details, and coursework will be listed here."
                theme="light"
                title="Education details coming soon"
              />
            ) : (
              <ol className="relative space-y-6 border-l-2 border-navy/25 pl-7 sm:pl-9">
                {education.map((item) => (
                  <li className="relative" key={item.id}>
                    <span
                      aria-hidden="true"
                      className="absolute top-1.5 -left-[35px] h-4 w-4 rounded-full border-2 border-navy bg-offwhite sm:-left-[43px]"
                    />
                    <article className="rounded-xl border border-navy/20 bg-offwhite p-6">
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <h4 className="font-display text-lg font-bold text-navy">
                            {item.degree}
                          </h4>
                          <p className="mt-1 text-sm font-medium text-navy/80">
                            {item.institution}
                          </p>
                        </div>
                        <span className="inline-flex shrink-0 self-start rounded bg-navy px-2.5 py-1 font-mono text-xs font-medium text-offwhite">
                          {item.period}
                        </span>
                      </div>
                      {item.details && item.details.length > 0 ? (
                        <ul className="mt-4 space-y-1.5 text-sm leading-6 text-navy/85">
                          {item.details.map((detail) => (
                            <li className="flex items-start gap-2.5" key={detail}>
                              <span
                                aria-hidden="true"
                                className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-navy"
                              />
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </article>
                  </li>
                ))}
              </ol>
            )}
          </div>
        ) : null}
      </div>
    </SectionShell>
  );
}
