import { Clock } from "lucide-react";
import type { SectionTheme } from "@/types/portfolio";

interface ComingSoonCardProps {
  theme: SectionTheme;
  title: string;
  description: string;
  dataFileHint: string;
}

export function ComingSoonCard({
  theme,
  title,
  description,
  dataFileHint,
}: ComingSoonCardProps) {
  const isNavy = theme === "navy";

  return (
    <div
      className={
        isNavy
          ? "rounded-xl border border-dashed border-offwhite/30 bg-navy p-8 sm:p-10"
          : "rounded-xl border border-dashed border-navy/30 bg-offwhite p-8 sm:p-10"
      }
    >
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-md bg-orange px-2.5 py-1 font-mono text-xs font-bold tracking-wider text-navy uppercase">
            <Clock aria-hidden="true" className="h-3.5 w-3.5" />
            Coming soon
          </div>
          <h3 className="text-xl font-bold">{title}</h3>
          <p
            className={
              isNavy
                ? "mt-2 text-sm leading-6 text-offwhite/80 sm:text-base"
                : "mt-2 text-sm leading-6 text-navy/80 sm:text-base"
            }
          >
            {description}
          </p>
        </div>

        <div
          className={
            isNavy
              ? "shrink-0 rounded-lg border border-offwhite/20 px-3.5 py-2 font-mono text-xs text-offwhite/80"
              : "shrink-0 rounded-lg border border-navy/25 px-3.5 py-2 font-mono text-xs text-navy/85"
          }
        >
          Ready slot: <span className="font-semibold">{dataFileHint}</span>
        </div>
      </div>
    </div>
  );
}
