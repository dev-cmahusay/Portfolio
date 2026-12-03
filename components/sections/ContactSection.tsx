import { ArrowUpRight, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/BrandIcons";
import { SectionShell } from "@/components/layout/SectionShell";
import { ContactForm } from "@/components/sections/ContactForm";
import { siteConfig } from "@/data/site";

interface ContactSectionProps {
  formToken: string;
}

export function ContactSection({ formToken }: ContactSectionProps) {
  const { links } = siteConfig;

  const contactChannels = [
    {
      label: "Email",
      value: links.email,
      href: `mailto:${links.email}`,
      external: false,
      icon: Mail,
    },
    {
      label: "GitHub",
      value: links.github.handle,
      href: links.github.url,
      external: true,
      icon: GitHubIcon,
    },
    {
      label: "LinkedIn",
      value: links.linkedin.handle,
      href: links.linkedin.url,
      external: true,
      icon: LinkedInIcon,
    },
  ];

  return (
    <SectionShell
      description="Have a project idea, web development opportunity, or question? Send a message below or connect directly."
      eyebrow="Contact"
      id="contact"
      indexLabel="06"
      theme="navy"
      title="Get in Touch"
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="space-y-4 lg:col-span-5">
          <p className="text-sm leading-7 text-offwhite/80 sm:text-base">
            I review messages regularly and respond as quickly as possible. You
            can use the form or reach me directly through any of the channels
            below.
          </p>

          <ul className="space-y-3 pt-2">
            {contactChannels.map((channel) => {
              const Icon = channel.icon;
              return (
                <li key={channel.label}>
                  <a
                    className="group flex items-center justify-between rounded-xl border border-offwhite/20 bg-navy p-4 transition-transform duration-150 hover:-translate-y-0.5 hover:border-orange"
                    href={channel.href}
                    rel={channel.external ? "noopener noreferrer" : undefined}
                    target={channel.external ? "_blank" : undefined}
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        aria-hidden="true"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-orange/40 text-orange"
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="font-mono text-xs text-offwhite/70 uppercase">
                          {channel.label}
                        </p>
                        <p className="mt-0.5 text-sm font-semibold text-offwhite group-hover:text-orange">
                          {channel.value}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 text-offwhite/60 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-orange"
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="lg:col-span-7">
          <ContactForm
            fallbackEmail={links.email}
            formToken={formToken}
          />
        </div>
      </div>
    </SectionShell>
  );
}
