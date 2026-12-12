import React from "react";
import { GraduationCap, Calendar, Award } from "lucide-react";
import { profile } from "@/data/profile";
import { Reveal } from "./MotionPrimitives";
import { SectionHeading } from "./SectionHeading";

export function Education() {
  const { education } = profile;

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]/50 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="education-heading"
            eyebrow="05 / Education"
            title="Academic foundation"
          />
        </Reveal>

        <Reveal delay={0.06}>
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 shadow-sm sm:p-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/15 to-violet-500/15 text-[var(--accent-primary)]">
                  <GraduationCap className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-heading text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                    {education.institution}
                  </h3>
                  <p className="mt-1 text-base font-medium text-[var(--text-secondary)]">
                    {education.degree} — {education.major}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-[var(--text-muted)]">
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 font-mono-label">
                      <Calendar className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                      {education.duration}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-3 rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-5 py-3.5">
                <Award className="h-5 w-5 text-[var(--accent-success)]" aria-hidden="true" />
                <div>
                  <p className="font-mono-label text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    Cumulative GPA
                  </p>
                  <p className="font-heading text-xl font-bold text-[var(--text-primary)]">
                    {education.cgpa}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
