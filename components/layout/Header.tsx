"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

export interface NavItem {
  id: string;
  label: string;
}

interface HeaderProps {
  brandName: string;
  items: NavItem[];
}

export function Header({ brandName, items }: HeaderProps) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "hero");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sectionIds = items.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5, 0.75],
      },
    );

    for (const el of elements) {
      observer.observe(el);
    }

    const handleScrollBoundary = () => {
      if (window.scrollY < 100 && sectionIds[0]) {
        setActiveId(sectionIds[0]);
      } else if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        const lastId = sectionIds[sectionIds.length - 1];
        if (lastId) setActiveId(lastId);
      }
    };

    window.addEventListener("scroll", handleScrollBoundary, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScrollBoundary);
    };
  }, [items]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className="sticky top-0 z-40 border-b border-offwhite/15 bg-navy text-offwhite"
      data-surface="navy"
    >
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:rounded-md focus:bg-orange focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-navy"
        href="#main-content"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 sm:px-8">
        <a
          className="inline-flex items-center gap-2.5 font-display text-base font-bold tracking-tight text-offwhite transition-opacity duration-150 hover:opacity-90"
          href="#hero"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-7 w-7 items-center justify-center rounded bg-orange font-mono text-xs font-extrabold text-navy"
          >
            CM
          </span>
          <span>{brandName}</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {items.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                aria-current={isActive ? "location" : undefined}
                className={
                  isActive
                    ? "relative px-3 py-2 text-sm font-semibold text-offwhite"
                    : "relative px-3 py-2 text-sm font-medium text-offwhite/75 transition-opacity duration-150 hover:text-offwhite"
                }
                href={`#${item.id}`}
                key={item.id}
                onClick={() => setActiveId(item.id)}
              >
                {item.label}
                {isActive ? (
                  <motion.span
                    aria-hidden="true"
                    className="absolute right-3 bottom-0.5 left-3 h-[2px] bg-orange"
                    layoutId="active-nav-underline"
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  />
                ) : null}
              </a>
            );
          })}
        </nav>

        <button
          aria-controls="mobile-nav-menu"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-offwhite/20 text-offwhite transition-transform duration-120 active:scale-95 md:hidden"
          onClick={() => setMobileOpen((prev) => !prev)}
          type="button"
        >
          {mobileOpen ? (
            <X aria-hidden="true" className="h-5 w-5" />
          ) : (
            <Menu aria-hidden="true" className="h-5 w-5" />
          )}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.nav
            animate={{ opacity: 1, y: 0 }}
            aria-label="Mobile"
            className="border-t border-offwhite/15 bg-navy px-6 py-4 md:hidden"
            exit={{ opacity: 0, y: -8 }}
            id="mobile-nav-menu"
            initial={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
          >
            <ul className="flex flex-col gap-1">
              {items.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      aria-current={isActive ? "location" : undefined}
                      className={
                        isActive
                          ? "flex items-center justify-between rounded-md border-l-2 border-orange bg-offwhite/10 px-3 py-2.5 text-sm font-semibold text-offwhite"
                          : "flex items-center justify-between rounded-md px-3 py-2.5 text-sm font-medium text-offwhite/80 hover:bg-offwhite/5 hover:text-offwhite"
                      }
                      href={`#${item.id}`}
                      onClick={() => {
                        setActiveId(item.id);
                        setMobileOpen(false);
                      }}
                    >
                      <span>{item.label}</span>
                      {isActive ? (
                        <span className="font-mono text-xs text-orange">Active</span>
                      ) : null}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
