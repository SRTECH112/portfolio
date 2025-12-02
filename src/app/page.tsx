import { PageTransition } from "@/components/layout/page-transition";
import { AboutSection } from "@/components/sections/about";
import { ContactSection } from "@/components/sections/contact";
import { ExperienceSection } from "@/components/sections/experience";
import { HeroSection } from "@/components/sections/hero";
import { ProjectsSection } from "@/components/sections/projects";

export default function Home() {
  return (
    <PageTransition>
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col gap-24 px-4 pb-20 pt-32 md:px-8 lg:gap-28 lg:pt-36">
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <ExperienceSection />
        <ContactSection />
      </div>
    </PageTransition>
  );
}

