import React from "react";
import { ArrowDown, ArrowRight, Download, Mail, Terminal } from "lucide-react";
import { profile } from "@/data/profile";
import { HeroStagger } from "./MotionPrimitives";
import { TechIcon } from "./TechIcon";

const heroStack = [
  { name: "Java", iconKey: "java" },
  { name: "Spring Boot", iconKey: "springboot" },
  { name: "REST APIs", iconKey: "api" },
  { name: "MySQL", iconKey: "mysql" },
  { name: "React.js", iconKey: "react" },
];

export function Hero() {
  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-grid-pattern"
    >
      {/* Subtle radial spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[480px] w-[760px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-blue-500/15 via-violet-500/10 to-emerald-400/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <div className="lg:col-span-7">
            <HeroStagger delay={0}>
              <div className="mb-5 flex flex-wrap items-center gap-3">
                <span className="font-mono-label inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-1 text-xs font-medium tracking-[0.14em] text-[var(--accent-primary)]">
                  {profile.eyebrow}
                </span>
                {profile.availability.enabled && (
                  <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-500 dark:text-emerald-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                    {profile.availability.label}
                  </span>
                )}
              </div>
            </HeroStagger>

            <HeroStagger delay={0.06}>
              <h1 className="font-heading text-[clamp(2.15rem,4.8vw,3.65rem)] font-bold leading-[1.1] tracking-tight text-[var(--text-primary)]">
                {profile.headline}
              </h1>
            </HeroStagger>

            <HeroStagger delay={0.12}>
              <p className="mt-4 font-heading text-lg font-medium text-[var(--text-secondary)] sm:text-xl">
                {profile.title}{" "}
                <span className="text-[var(--text-muted)]">·</span>{" "}
                <span className="text-[var(--accent-primary)]">
                  {profile.secondaryTitle}
                </span>
              </p>
            </HeroStagger>

            <HeroStagger delay={0.18}>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
                {profile.supportingText}
              </p>
            </HeroStagger>

            {/* CTAs */}
            <HeroStagger delay={0.24}>
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:opacity-95 active:scale-[0.99]"
                >
                  <span>Explore My Projects</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                {profile.resume.available ? (
                  <a
                    href={profile.resume.path}
                    download
                    className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-card-hover)]"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Download Resume</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    title="Add your PDF at public/resume/akash-konakalla-resume.pdf and enable resume.available in data/profile.ts"
                    className="inline-flex cursor-not-allowed items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/70 px-5 py-3 text-sm font-semibold text-[var(--text-muted)] opacity-75"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Resume Coming Soon</span>
                  </button>
                )}

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Let&apos;s Connect</span>
                </a>
              </div>
            </HeroStagger>

            {/* Small Technology Indicators */}
            <HeroStagger delay={0.3}>
              <div className="mt-10 flex flex-wrap items-center gap-2.5">
                <span className="font-mono-label mr-1 text-xs text-[var(--text-muted)]">
                  Core stack:
                </span>
                {heroStack.map((tech) => (
                  <span
                    key={tech.name}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)]/90 px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)]"
                  >
                    <TechIcon iconKey={tech.iconKey} className="h-3.5 w-3.5" />
                    <span>{tech.name}</span>
                  </span>
                ))}
              </div>
            </HeroStagger>
          </div>

          {/* Right Column: Initials Monogram & Abstract Developer Visual */}
          <div className="lg:col-span-5">
            <HeroStagger delay={0.2}>
              <div className="relative rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/95 p-6 shadow-xl backdrop-blur-sm">
                {/* Top bar */}
                <div className="mb-5 flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 font-heading text-lg font-bold text-white shadow-md">
                      {profile.initials}
                    </div>
                    <div>
                      <p className="font-heading text-sm font-semibold text-[var(--text-primary)]">
                        {profile.name}
                      </p>
                      <p className="font-mono-label text-xs text-[var(--text-muted)]">
                        B.Tech CSE · {profile.education.graduationYear}
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2 py-1 font-mono-label text-[11px] text-[var(--text-secondary)]">
                    <Terminal className="h-3 w-3 text-[var(--accent-primary)]" aria-hidden="true" />
                    Java / Spring
                  </span>
                </div>

                {/* Illustrative Code / Architecture Block */}
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 font-mono-label text-xs leading-relaxed text-[var(--text-secondary)]">
                  <div className="flex items-center gap-1.5 pb-3">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                    <span className="ml-2 text-[11px] text-[var(--text-muted)]">
                      DeveloperProfile.java
                    </span>
                  </div>
                  <pre className="overflow-x-auto text-[11.5px] sm:text-xs">
                    <code>
                      <span className="text-violet-400">record</span>{" "}
                      <span className="text-blue-400">Engineer</span>(
                      {"\n"}  String focus,
                      {"\n"}  String backend,
                      {"\n"}  String database,
                      {"\n"}  String frontend
                      {"\n"}) {"{}"}{"\n\n"}
                      <span className="text-[var(--text-muted)]">{"// Core engineering foundation"}</span>
                      {"\n"}
                      <span className="text-emerald-400">var</span> akash ={" "}
                      <span className="text-violet-400">new</span> Engineer(
                      {"\n"}  <span className="text-amber-400">&quot;REST APIs &amp; Full-Stack&quot;</span>,
                      {"\n"}  <span className="text-amber-400">&quot;Java + Spring Boot&quot;</span>,
                      {"\n"}  <span className="text-amber-400">&quot;MySQL + Supabase&quot;</span>,
                      {"\n"}  <span className="text-amber-400">&quot;React.js&quot;</span>
                      {"\n"});
                    </code>
                  </pre>
                </div>

                {/* Fact-based highlights */}
                <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
                  <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/70 p-3">
                    <p className="font-mono-label text-[11px] text-[var(--text-muted)]">
                      Education
                    </p>
                    <p className="mt-1 font-semibold text-[var(--text-primary)]">
                      KLEF · CGPA {profile.education.cgpa}
                    </p>
                  </div>
                  <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/70 p-3">
                    <p className="font-mono-label text-[11px] text-[var(--text-muted)]">
                      Internship
                    </p>
                    <p className="mt-1 font-semibold text-[var(--text-primary)]">
                      HCLTech (Feb–May 2026)
                    </p>
                  </div>
                </div>
              </div>
            </HeroStagger>
          </div>
        </div>

        {/* Scroll Cue */}
        <div className="mt-14 flex justify-center lg:mt-16">
          <a
            href="#about"
            aria-label="Scroll to About section"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)]/80 px-4 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            <span>Scroll to explore</span>
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
