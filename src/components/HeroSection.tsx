import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";

export function HeroSection() {
  return (
    <section className="mx-auto flex min-h-[calc(100svh-64px)] max-w-5xl flex-col justify-center px-4 py-16 sm:px-6 lg:py-20">
      <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12">
        {/* Left Editorial Copy */}
        <div className="lg:col-span-7">
          <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-zinc-900 bg-white px-4 py-1.5 text-xs font-semibold text-zinc-800 shadow-[2px_2px_0px_#18181b]">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span>{SITE_CONFIG.availability}</span>
          </div>

          <h1 className="font-serif-editorial text-4xl font-semibold leading-[1.1] tracking-tight text-zinc-950 sm:text-5xl lg:text-[3.65rem]">
            Engineering resilient{" "}
            <span className="inline-block -rotate-1 rounded-md bg-[#f9c8e4] px-2.5 py-0.5 text-zinc-950">
              backend systems
            </span>{" "}
            &amp; AI infrastructure.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg">
            Hi, I&apos;m <strong className="font-semibold text-zinc-950">{SITE_CONFIG.name}</strong>
            —a B.Tech Computer Science student at{" "}
            <span className="underline decoration-[#fde047] decoration-2 underline-offset-4">
              {SITE_CONFIG.university}
            </span>{" "}
            building production-style microservices with Java, Spring Boot, FastAPI,
            Next.js 15, Redis, and PostgreSQL.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="tactile-btn inline-flex items-center gap-2 rounded-full bg-[#d8fa7f] px-7 py-3.5 text-sm font-bold text-zinc-950"
            >
              View Selected Work
              <ArrowDown className="h-4 w-4" />
            </a>
            <a
              href={SITE_CONFIG.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="tactile-btn inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-zinc-900"
            >
              LinkedIn
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={SITE_CONFIG.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-semibold text-zinc-700 underline decoration-zinc-300 underline-offset-4 transition-colors hover:text-zinc-950 hover:decoration-zinc-900"
            >
              GitHub
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Right: Minimal Postage-Stamp / ID Badge Card */}
        <div className="flex justify-center lg:col-span-5 lg:justify-end">
          <div className="relative w-full max-w-[320px]">
            <div className="absolute -left-4 -top-4 z-10 -rotate-6 rounded-md border border-zinc-900 bg-[#d8fa7f] px-3 py-1 font-mono-code text-[11px] font-semibold text-zinc-900 shadow-[2px_2px_0px_#18181b]">
              B.Tech CS • 2023–27
            </div>

            <div className="tactile-card rotate-1 rounded-2xl bg-white p-4">
              <div className="stamp-frame overflow-hidden rounded-xl p-2">
                <div className="aspect-[4/4.3] overflow-hidden rounded-lg border border-zinc-900 bg-[#fef08a]">
                  <img
                    src="/profile.png"
                    alt="Karina Deshmukh portrait"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <div>
                  <p className="font-serif-editorial text-lg font-bold text-zinc-950">
                    {SITE_CONFIG.name}
                  </p>
                  <p className="flex items-center gap-1 text-xs text-zinc-500">
                    <MapPin className="h-3 w-3 text-[#ef4444]" />
                    {SITE_CONFIG.location}
                  </p>
                </div>
                <span className="rounded-md border border-zinc-900 bg-[#f9c8e4] px-2.5 py-1 font-mono-code text-xs font-bold text-zinc-950">
                  {SITE_CONFIG.cgpa}
                </span>
              </div>
            </div>

            <div className="absolute -bottom-3 -right-3 z-10 rotate-3 rounded-md border border-zinc-900 bg-[#2f6bff] px-3 py-1 font-mono-code text-[11px] font-semibold text-white shadow-[2px_2px_0px_#18181b]">
              JAVA • SPRING • AI
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
