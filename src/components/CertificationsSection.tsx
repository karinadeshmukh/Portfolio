import { Award, GraduationCap } from "lucide-react";
import { CERTIFICATIONS, SITE_CONFIG } from "@/data/portfolio";

export function CertificationsSection() {
  return (
    <section id="credentials" className="mx-auto max-w-5xl px-4 py-24 sm:px-6 sm:py-28">
      <div className="mb-12">
        <p className="font-mono-code text-xs font-semibold uppercase tracking-widest text-zinc-500">
          Background
        </p>
        <h2 className="font-serif-editorial mt-2 text-3xl font-bold text-zinc-950 sm:text-4xl">
          Education &amp;{" "}
          <span className="rounded-md bg-[#fde68a] px-2.5 py-0.5">Certifications</span>
        </h2>
      </div>

      {/* Education Highlight */}
      <div
        id="about"
        className="tactile-card mb-12 rounded-2xl p-6 sm:p-8"
      >
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-zinc-900 bg-[#d8fa7f] text-zinc-950">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <span className="font-mono-code text-xs font-medium text-zinc-500">
                {SITE_CONFIG.studyPeriod}
              </span>
              <h3 className="font-serif-editorial mt-0.5 text-xl font-bold text-zinc-950 sm:text-2xl">
                {SITE_CONFIG.degree}
              </h3>
              <p className="text-sm text-zinc-600">{SITE_CONFIG.university}</p>
            </div>
          </div>
          <div className="rounded-xl border border-zinc-900 bg-[#f7f6f2] px-5 py-3 text-center">
            <div className="font-serif-editorial text-2xl font-bold text-zinc-950">
              {SITE_CONFIG.cgpa}
            </div>
            <div className="font-mono-code text-[11px] text-zinc-500">CGPA</div>
          </div>
        </div>
      </div>

      {/* Clean 2x2 Typographic Credentials */}
      <div className="grid grid-cols-1 gap-x-12 gap-y-8 sm:grid-cols-2">
        {CERTIFICATIONS.map((cert) => (
          <div
            key={cert.id}
            className="flex items-start gap-4 border-t border-zinc-900/12 pt-5"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-900 bg-[#f9c8e4] text-zinc-950">
              <Award className="h-4 w-4" />
            </div>
            <div>
              <div className="font-mono-code text-[11px] font-semibold uppercase tracking-wide text-zinc-500">
                {cert.issuer}
              </div>
              <h3 className="font-serif-editorial mt-0.5 text-lg font-bold text-zinc-950">
                {cert.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
                {cert.summary}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
