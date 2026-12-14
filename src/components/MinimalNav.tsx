import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Credentials", href: "#credentials" },
];

export function MinimalNav() {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-900/10 bg-[#f7f6f2]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a
          href="#top"
          className="font-serif-editorial text-xl font-bold tracking-tight text-zinc-900"
        >
          karina<span className="text-[#2f6bff]">.</span>
        </a>

        <nav aria-label="Primary Navigation" className="hidden items-center gap-6 sm:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-950"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={SITE_CONFIG.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1 rounded-full border border-zinc-900/15 bg-white px-3.5 py-1.5 text-xs font-semibold text-zinc-800 transition-colors hover:border-zinc-900 sm:inline-flex"
          >
            GitHub
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <a
            href="#contact"
            className="tactile-btn rounded-full bg-[#d8fa7f] px-4 py-1.5 text-xs font-bold text-zinc-950"
          >
            Let&apos;s Connect
          </a>
        </div>
      </div>
    </header>
  );
}
