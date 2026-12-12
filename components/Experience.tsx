import React from "react";
import { Building2, Calendar, ExternalLink, CheckCircle2 } from "lucide-react";
import { GitHubIcon } from "./SocialIcons";
import { experiences } from "@/data/experience";
import { Reveal } from "./MotionPrimitives";
import { SectionHeading } from "./SectionHeading";

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]/50 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="experience-heading"
            eyebrow="03 / Experience"
            title="Industry experience"
            description="Practical software engineering experience applying AI-assisted workflows and full-stack web technologies."
          />
        </Reveal>

        <div className="relative space-y-8 pl-6 sm:pl-8">
          {/* Vertical timeline line */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-2 top-2 w-px bg-gradient-to-b from-[var(--accent-primary)] via-[var(--accent-secondary)] to-transparent sm:left-3"
          />

          {experiences.map((exp) => (
            <Reveal key={exp.id} className="relative">
              {/* Timeline node */}
              <span
                aria-hidden="true"
                className="absolute -left-[22px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[var(--accent-primary)] bg-[var(--bg-primary)] sm:-left-[26px]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]" />
              </span>

              <article className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 shadow-sm sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 rounded-md bg-blue-500/10 px-2.5 py-1 font-mono-label text-xs font-medium text-[var(--accent-primary)]">
                        <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                        {exp.company}
                      </span>
                      <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)]">
                        {exp.type}
                      </span>
                    </div>
                    <h3 className="mt-3 font-heading text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                      {exp.role}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[var(--accent-secondary)]">
                      Project: {exp.projectTitle}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1.5 font-mono-label text-xs text-[var(--text-secondary)]">
                    <Calendar className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                    <span>{exp.duration}</span>
                  </div>
                </div>

                <p className="mt-5 text-base leading-relaxed text-[var(--text-secondary)]">
                  {exp.description}
                </p>

                <div className="mt-5">
                  <h4 className="font-mono-label mb-3 text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
                    Verified Project Contributions &amp; Functionality
                  </h4>
                  <ul className="grid gap-2.5 sm:grid-cols-2">
                    {exp.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-success)]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-5">
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 font-mono-label text-xs text-[var(--text-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    {exp.repoUrl && (
                      <a
                        href={exp.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        <span>Repository</span>
                      </a>
                    )}
                    {exp.projectUrl && (
                      <a
                        href={exp.projectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-primary)]/10 px-3 py-1.5 text-xs font-semibold text-[var(--accent-primary)] transition-colors hover:bg-[var(--accent-primary)]/20"
                      >
                        <span>Live Application</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
