import { SectionShell } from "@/components/layout/SectionShell";
import { siteConfig } from "@/data/site";

export function AboutSection() {
  const { about } = siteConfig;

  return (
    <SectionShell
      eyebrow="About"
      id="about"
      indexLabel="01"
      theme="light"
      title={about.headline}
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="space-y-5 lg:col-span-7">
          {about.paragraphs.map((paragraph, index) => (
            <p
              className="text-base leading-8 text-navy/85 sm:text-lg"
              key={index}
            >
              {paragraph}
            </p>
          ))}

          {about.isPlaceholder ? (
            <p className="inline-flex items-center rounded-md bg-navy px-3 py-1.5 font-mono text-xs font-medium text-offwhite">
              Placeholder bio — personalize in data/site.ts
            </p>
          ) : null}
        </div>

        <aside
          aria-label="Quick profile facts"
          className="grid gap-4 self-start sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1"
        >
          {about.highlights.map((item) => (
            <div
              className="rounded-lg border border-navy/20 bg-offwhite p-5"
              key={item.label}
            >
              <p className="font-mono text-xs font-semibold tracking-wider text-navy/70 uppercase">
                {item.label}
              </p>
              <p className="mt-1.5 font-display text-lg font-bold text-navy">
                {item.value}
              </p>
            </div>
          ))}
        </aside>
      </div>
    </SectionShell>
  );
}
