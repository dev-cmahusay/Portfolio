import { Award, ExternalLink } from "lucide-react";
import { ComingSoonCard } from "@/components/layout/ComingSoonCard";
import { SectionShell } from "@/components/layout/SectionShell";
import { StaggerGrid, StaggerItem } from "@/components/motion/StaggerGrid";
import { certificates } from "@/data/certificates";
import { siteConfig } from "@/data/site";

export function CertificatesSection() {
  if (
    certificates.length === 0 &&
    siteConfig.emptySections.certificates === "hide"
  ) {
    return null;
  }

  return (
    <SectionShell
      description="Verified technical credentials, courses, and certifications."
      eyebrow="Certificates"
      id="certificates"
      indexLabel="04"
      theme="navy"
      title="Certifications"
    >
      {certificates.length === 0 ? (
        <ComingSoonCard
          dataFileHint="data/certificates.ts"
          description="Certifications will appear here with title, issuing organization, completion date, and direct verification links."
          theme="navy"
          title="Certificates coming soon"
        />
      ) : (
        <StaggerGrid className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((cert) => (
            <StaggerItem key={cert.id}>
              <article className="flex h-full flex-col rounded-xl border border-offwhite/20 bg-navy p-6">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-orange/40 text-orange"
                  >
                    <Award className="h-4 w-4" />
                  </span>
                  <span className="font-mono text-xs text-offwhite/75">
                    {cert.date}
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold text-offwhite">
                  {cert.title}
                </h3>
                <p className="mt-1.5 flex-1 text-sm text-offwhite/80">
                  {cert.issuer}
                </p>

                {cert.verifyUrl ? (
                  <a
                    className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-orange underline-offset-4 hover:underline"
                    href={cert.verifyUrl}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <span>Verify credential</span>
                    <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
                  </a>
                ) : null}
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      )}
    </SectionShell>
  );
}
