import React from "react";
import { Briefcase, GraduationCap, ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import { Reveal } from "./MotionPrimitives";
import { SectionHeading } from "./SectionHeading";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]/50 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="about-heading"
            eyebrow="01 / About"
            title={profile.about.heading}
          />
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Biography */}
          <Reveal className="space-y-4 lg:col-span-7" delay={0.05}>
            {profile.about.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-base leading-relaxed text-[var(--text-secondary)] sm:text-[17px]"
              >
                {paragraph}
              </p>
            ))}

            <div className="pt-4">
              <h3 className="font-mono-label mb-3 text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
                Core Engineering Interests
              </h3>
              <ul className="flex flex-wrap gap-2">
                {profile.about.coreInterests.map((interest) => (
                  <li
                    key={interest}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)]"
                  >
                    {interest}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Right Highlights Column */}
          <Reveal className="space-y-4 lg:col-span-5" delay={0.12}>
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-[var(--accent-primary)]">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-mono-label text-xs uppercase tracking-wider text-[var(--text-muted)]">
                    Education Highlight
                  </p>
                  <p className="mt-1 font-heading text-base font-semibold text-[var(--text-primary)]">
                    {profile.education.institution}
                  </p>
                  <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
                    {profile.education.degree} in {profile.education.major}
                  </p>
                  <p className="mt-1 font-mono-label text-xs text-[var(--accent-primary)]">
                    {profile.education.duration} · CGPA {profile.education.cgpa}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 text-[var(--accent-secondary)]">
                  <Briefcase className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-mono-label text-xs uppercase tracking-wider text-[var(--text-muted)]">
                    Internship Highlight
                  </p>
                  <p className="mt-1 font-heading text-base font-semibold text-[var(--text-primary)]">
                    HCLTech — Software Development Intern
                  </p>
                  <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
                    Contributed to a Personalized Learning Application with AI-assisted workflows.
                  </p>
                  <p className="mt-1 font-mono-label text-xs text-[var(--accent-secondary)]">
                    February 2026 – May 2026
                  </p>
                </div>
              </div>
            </div>

            {/* Social Profile Links */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              <a
                href={profile.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
              >
                <span>GitHub</span>
                <ArrowUpRight
                  className="h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent-primary)]"
                  aria-hidden="true"
                />
              </a>
              <a
                href={profile.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight
                  className="h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent-primary)]"
                  aria-hidden="true"
                />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
