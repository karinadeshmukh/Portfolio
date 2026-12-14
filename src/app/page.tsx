import { CertificationsSection } from "@/components/CertificationsSection";
import { ContactSection } from "@/components/ContactSection";
import { HeroSection } from "@/components/HeroSection";
import { MinimalNav } from "@/components/MinimalNav";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillsSection } from "@/components/SkillsSection";
import { SITE_CONFIG } from "@/data/portfolio";

export default function HomePage() {
  return (
    <div id="top" className="min-h-screen">
      <MinimalNav />

      <main>
        <HeroSection />

        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <hr className="border-zinc-900/10" />
        </div>

        <ProjectsSection />

        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <hr className="border-zinc-900/10" />
        </div>

        <SkillsSection />

        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <hr className="border-zinc-900/10" />
        </div>

        <CertificationsSection />

        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <hr className="border-zinc-900/10" />
        </div>

        <ContactSection />
      </main>

      <footer className="border-t border-zinc-900/10 bg-[#f7f6f2] py-8 text-center">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <p className="font-serif-editorial text-sm font-semibold text-zinc-900">
            {SITE_CONFIG.name} • {SITE_CONFIG.location}
          </p>
          <p className="mt-1 text-xs text-zinc-500">
            © 2026 {SITE_CONFIG.name}. Built with Next.js 15, TypeScript &amp; Tailwind CSS.
          </p>
        </div>
      </footer>
    </div>
  );
}
