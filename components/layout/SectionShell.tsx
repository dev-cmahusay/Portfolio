import { RevealHeading } from "@/components/motion/RevealHeading";
import type { SectionTheme } from "@/types/portfolio";

interface SectionShellProps {
  id: string;
  theme: SectionTheme;
  indexLabel: string;
  eyebrow: string;
  title: string;
  description?: string;
  children: React.ReactNode;
}

export function SectionShell({
  id,
  theme,
  indexLabel,
  eyebrow,
  title,
  description,
  children,
}: SectionShellProps) {
  const isNavy = theme === "navy";

  return (
    <section
      aria-labelledby={`${id}-heading`}
      className={
        isNavy
          ? "scroll-mt-20 border-t border-offwhite/15 bg-navy text-offwhite"
          : "scroll-mt-20 border-t border-navy/15 bg-offwhite text-navy"
      }
      data-surface={theme}
      id={id}
    >
      <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:py-28">
        <RevealHeading className="mb-12 max-w-2xl">
          <div className="mb-4 flex items-center gap-3">
            {isNavy ? (
              <>
                <span className="font-mono text-xs font-semibold tracking-widest text-orange uppercase">
                  {indexLabel}
                </span>
                <span aria-hidden="true" className="h-px w-8 bg-orange" />
                <span className="font-mono text-xs font-medium tracking-widest text-offwhite/80 uppercase">
                  {eyebrow}
                </span>
              </>
            ) : (
              <>
                {/* Solid orange fill with navy text (6.3:1) — never orange text on off-white */}
                <span className="inline-flex items-center bg-orange px-2 py-0.5 font-mono text-xs font-bold tracking-widest text-navy uppercase">
                  {indexLabel}
                </span>
                <span aria-hidden="true" className="h-px w-8 bg-navy/40" />
                <span className="font-mono text-xs font-semibold tracking-widest text-navy/80 uppercase">
                  {eyebrow}
                </span>
              </>
            )}
          </div>
          <h2
            className="text-3xl font-bold tracking-tight sm:text-4xl"
            id={`${id}-heading`}
          >
            {title}
          </h2>
          {description ? (
            <p
              className={
                isNavy
                  ? "mt-4 text-base leading-7 text-offwhite/80 sm:text-lg"
                  : "mt-4 text-base leading-7 text-navy/80 sm:text-lg"
              }
            >
              {description}
            </p>
          ) : null}
        </RevealHeading>

        {children}
      </div>
    </section>
  );
}
