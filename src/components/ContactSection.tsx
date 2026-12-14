"use client";

import { useState, type FormEvent } from "react";
import { Check, Copy, Github, Linkedin, Mail, MapPin, Send } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";

export function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sentNotice, setSentNotice] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name || "Recruiter"}`);
    const body = encodeURIComponent(
      `Hi Karina,\n\n${message}\n\nBest,\n${name}\n${email}`
    );
    window.location.href = `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
    setSentNotice(true);
    setTimeout(() => setSentNotice(false), 4000);
  };

  return (
    <section id="contact" className="mx-auto max-w-5xl px-4 py-24 sm:px-6 sm:py-28">
      <div className="mb-12">
        <p className="font-mono-code text-xs font-semibold uppercase tracking-widest text-zinc-500">
          Contact
        </p>
        <h2 className="font-serif-editorial mt-2 text-3xl font-bold text-zinc-950 sm:text-4xl">
          Let&apos;s{" "}
          <span className="rounded-md bg-[#d8fa7f] px-2.5 py-0.5">Connect</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Left: Clean Contact Details (No Phone Number) */}
        <div className="space-y-5 lg:col-span-5">
          <p className="text-base leading-relaxed text-zinc-600">
            Open to Software Developer / SDE roles and internships focused on Java,
            Spring Boot, backend engineering, and AI infrastructure.
          </p>

          <div className="space-y-3 pt-1">
            <div className="flex items-center justify-between rounded-xl border border-zinc-200 bg-white px-4 py-3.5">
              <div className="flex items-center gap-3 min-w-0">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-900 bg-[#f9c8e4]">
                  <Mail className="h-4 w-4 text-zinc-950" />
                </span>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="truncate text-sm font-medium text-zinc-900 hover:underline"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>
              <button
                type="button"
                onClick={copyEmail}
                aria-label="Copy email address"
                className="ml-2 rounded-md p-1.5 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900"
              >
                {copiedEmail ? (
                  <Check className="h-4 w-4 text-emerald-600" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-white px-4 py-3.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-900 bg-[#fde68a]">
                <MapPin className="h-4 w-4 text-zinc-950" />
              </span>
              <span className="text-sm font-medium text-zinc-900">
                {SITE_CONFIG.location}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <a
              href={SITE_CONFIG.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="tactile-btn flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-xs font-bold text-zinc-900"
            >
              <Linkedin className="h-4 w-4 text-[#2f6bff]" />
              LinkedIn
            </a>
            <a
              href={SITE_CONFIG.github}
              target="_blank"
              rel="noopener noreferrer"
              className="tactile-btn flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-xs font-bold text-zinc-900"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
          </div>
        </div>

        {/* Right: Minimal Message Composer */}
        <form
          onSubmit={handleSubmit}
          className="tactile-card rounded-2xl p-6 sm:p-8 lg:col-span-7"
        >
          <div className="mb-5 flex items-center justify-between border-b border-zinc-200 pb-3">
            <span className="font-serif-editorial text-xl font-bold text-zinc-950">
              Send a Note
            </span>
            {sentNotice && (
              <span className="font-mono-code text-xs font-medium text-emerald-700">
                Opening mail client...
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="mb-1.5 block text-xs font-semibold text-zinc-700">
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Rivera"
                className="w-full rounded-xl border border-zinc-300 bg-[#f7f6f2] px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="mb-1.5 block text-xs font-semibold text-zinc-700">
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex@company.com"
                className="w-full rounded-xl border border-zinc-300 bg-[#f7f6f2] px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-4">
            <label htmlFor="contact-message" className="mb-1.5 block text-xs font-semibold text-zinc-700">
              Message
            </label>
            <textarea
              id="contact-message"
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Hi Karina, I'd love to chat about a Software Developer role..."
              className="w-full rounded-xl border border-zinc-300 bg-[#f7f6f2] px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:bg-white focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="tactile-btn mt-6 inline-flex items-center gap-2 rounded-full bg-[#d8fa7f] px-6 py-3 text-sm font-bold text-zinc-950"
          >
            <Send className="h-4 w-4" />
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
