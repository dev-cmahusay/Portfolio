import { Footer } from "@/components/layout/Footer";
import { Header, type NavItem } from "@/components/layout/Header";
import { AboutSection } from "@/components/sections/AboutSection";
import { CertificatesSection } from "@/components/sections/CertificatesSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { ExperienceEducationSection } from "@/components/sections/ExperienceEducationSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { certificates } from "@/data/certificates";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { createFormToken } from "@/lib/contact/security";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const showProjects =
    projects.length > 0 || siteConfig.emptySections.projects !== "hide";
  const showCertificates =
    certificates.length > 0 || siteConfig.emptySections.certificates !== "hide";

  const navItems: NavItem[] = [
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    ...(showProjects ? [{ id: "projects", label: "Projects" }] : []),
    ...(showCertificates
      ? [{ id: "certificates", label: "Certificates" }]
      : []),
    { id: "experience", label: "Experience" },
    { id: "contact", label: "Contact" },
  ];

  const formToken = await createFormToken();

  return (
    <>
      <Header brandName={siteConfig.name} items={navItems} />
      <main id="main-content">
        <HeroSection showProjectsButton={showProjects} />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <CertificatesSection />
        <ExperienceEducationSection />
        <ContactSection formToken={formToken} />
      </main>
      <Footer />
    </>
  );
}
