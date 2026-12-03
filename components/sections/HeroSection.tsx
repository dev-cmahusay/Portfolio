"use client";

import { ArrowDownRight, ArrowRight, Mail } from "lucide-react";
import { motion } from "motion/react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/BrandIcons";
import { PressLink } from "@/components/motion/PressButton";
import { siteConfig } from "@/data/site";

interface HeroSectionProps {
  showProjectsButton: boolean;
}

export function HeroSection({ showProjectsButton }: HeroSectionProps) {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative scroll-mt-16 bg-navy text-offwhite"
      data-surface="navy"
      id="hero"
    >
      <div className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-6xl flex-col justify-between px-6 py-16 sm:px-8 sm:py-24">
        <div className="my-auto max-w-4xl py-8">
          {/* Step 1 (0ms -> 320ms): Eyebrow + Name rise and fade in */}
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 18 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="mb-5 inline-flex items-center gap-2.5 font-mono text-xs font-semibold tracking-widest text-orange uppercase">
              <span aria-hidden="true" className="h-2 w-2 bg-orange" />
              Available for fullstack roles &amp; projects
            </p>
            <h1
              className="text-5xl leading-[1.04] font-bold tracking-tight text-offwhite sm:text-6xl lg:text-7xl"
              id="hero-heading"
            >
              {siteConfig.name}
            </h1>
          </motion.div>

          {/* Step 2 (220ms -> 600ms total): Role + tagline + CTAs rise and fade in */}
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 18 }}
            transition={{
              delay: 0.22,
              duration: 0.38,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <p className="mt-4 font-display text-2xl font-semibold text-orange sm:text-3xl lg:text-4xl">
              {siteConfig.role}
            </p>

            <p className="mt-6 max-w-2xl text-base leading-7 text-offwhite/80 sm:text-lg sm:leading-8">
              {siteConfig.tagline}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              {showProjectsButton ? (
                <PressLink
                  className="inline-flex items-center gap-2.5 rounded-md bg-orange px-6 py-3.5 text-sm font-bold text-navy transition-opacity duration-150 hover:opacity-90"
                  href="#projects"
                >
                  <span>View Projects</span>
                  <ArrowDownRight aria-hidden="true" className="h-4 w-4" />
                </PressLink>
              ) : null}

              <PressLink
                className="inline-flex items-center gap-2.5 rounded-md border border-offwhite/35 bg-navy px-6 py-3.5 text-sm font-semibold text-offwhite transition-colors duration-150 hover:border-orange hover:text-orange"
                href="#contact"
              >
                <span>Contact Me</span>
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </PressLink>
            </div>
          </motion.div>
        </div>

        {/* Crisp editorial bottom strip */}
        <motion.div
          animate={{ opacity: 1 }}
          className="flex flex-col gap-4 border-t border-offwhite/15 pt-6 sm:flex-row sm:items-center sm:justify-between"
          initial={{ opacity: 0 }}
          transition={{ delay: 0.35, duration: 0.25 }}
        >
          <p className="font-mono text-xs text-offwhite/75">
            {siteConfig.location}
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <a
              className="inline-flex items-center gap-2 font-mono text-xs text-offwhite/80 transition-colors duration-150 hover:text-orange"
              href={`mailto:${siteConfig.links.email}`}
            >
              <Mail aria-hidden="true" className="h-3.5 w-3.5 text-orange" />
              <span>{siteConfig.links.email}</span>
            </a>
            <a
              className="inline-flex items-center gap-2 font-mono text-xs text-offwhite/80 transition-colors duration-150 hover:text-orange"
              href={siteConfig.links.github.url}
              rel="noopener noreferrer"
              target="_blank"
            >
              <GitHubIcon aria-hidden="true" className="h-3.5 w-3.5 text-orange" />
              <span>{siteConfig.links.github.handle}</span>
            </a>
            <a
              className="inline-flex items-center gap-2 font-mono text-xs text-offwhite/80 transition-colors duration-150 hover:text-orange"
              href={siteConfig.links.linkedin.url}
              rel="noopener noreferrer"
              target="_blank"
            >
              <LinkedInIcon aria-hidden="true" className="h-3.5 w-3.5 text-orange" />
              <span>{siteConfig.links.linkedin.handle}</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
