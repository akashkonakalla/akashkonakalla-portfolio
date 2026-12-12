"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Eye,
  Info,
  X,
} from "lucide-react";
import { GitHubIcon } from "./SocialIcons";
import {
  projectCategories,
  projects,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/projects";
import { Reveal } from "./MotionPrimitives";
import { SectionHeading } from "./SectionHeading";

const accentMap = {
  blue: "from-blue-500/15 via-sky-500/5 to-transparent border-blue-500/20",
  violet: "from-violet-500/15 via-purple-500/5 to-transparent border-violet-500/20",
  emerald: "from-emerald-500/15 via-teal-500/5 to-transparent border-emerald-500/20",
};

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    if (selectedProject) {
      window.addEventListener("keydown", onKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedProject]);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-[var(--border-subtle)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="projects-heading"
            eyebrow="04 / Featured Projects"
            title="Selected engineering work"
            description="Backend services, full-stack applications, CI/CD workflows, and Core Java projects demonstrating practical problem solving."
          />
        </Reveal>

        {/* Working Category Filter */}
        <Reveal delay={0.05}>
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="mb-8 flex flex-wrap gap-2"
          >
            {projectCategories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    isActive
                      ? "bg-[var(--accent-primary)] text-white shadow-sm"
                      : "border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Responsive Project Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <article
              key={project.slug}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] transition-all duration-200 hover:-translate-y-1 hover:border-[var(--border-strong)] hover:shadow-lg"
            >
              {/* Illustrative Architecture Preview (clearly illustrative, not a fake screenshot) */}
              <div
                className={`relative border-b border-[var(--border-subtle)] bg-gradient-to-br p-5 ${accentMap[project.accentColor]}`}
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="font-mono-label rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)]/90 px-2 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]">
                    {project.category}
                  </span>
                  {project.badge && (
                    <span className="font-mono-label text-[11px] font-medium text-[var(--accent-primary)]">
                      {project.badge}
                    </span>
                  )}
                </div>

                {/* Architecture Flow Nodes */}
                <div
                  aria-label={`Illustrative architecture flow for ${project.title}`}
                  className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/80 p-3"
                >
                  {project.architectureNodes.map((node, i) => (
                    <React.Fragment key={node}>
                      <span className="rounded-md bg-[var(--bg-card)] px-2 py-1 font-mono-label text-[11px] font-medium text-[var(--text-primary)] shadow-xs">
                        {node}
                      </span>
                      {i < project.architectureNodes.length - 1 && (
                        <ArrowRight
                          className="h-3 w-3 shrink-0 text-[var(--text-muted)]"
                          aria-hidden="true"
                        />
                      )}
                    </React.Fragment>
                  ))}
                </div>
                <p className="mt-2 font-mono-label text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  Illustrative Architecture Flow
                </p>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-heading text-lg font-bold text-[var(--text-primary)]">
                  {project.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-[var(--text-muted)]">
                  {project.subtitle}
                </p>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.shortDescription}
                </p>

                {/* Tech Badges */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2 py-0.5 font-mono-label text-[11px] text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 5 && (
                    <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2 py-0.5 font-mono-label text-[11px] text-[var(--text-muted)]">
                      +{project.techStack.length - 5}
                    </span>
                  )}
                </div>

                {/* Actions */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-4">
                  <div className="flex items-center gap-3">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} source code on GitHub`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      <span>Code</span>
                    </a>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open live demo of ${project.title}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-success)] transition-opacity hover:opacity-85"
                      >
                        <span>Live</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Quick View</span>
                    </button>
                    <Link
                      href={`/projects/${project.slug}`}
                      aria-label={`Read full details for ${project.title}`}
                      className="inline-flex items-center gap-1 rounded-lg bg-[var(--accent-primary)]/10 px-2.5 py-1.5 text-xs font-semibold text-[var(--accent-primary)] transition-colors hover:bg-[var(--accent-primary)]/20"
                    >
                      <span>Details</span>
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Accessible Project Quick-View Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono-label text-xs font-medium uppercase tracking-wider text-[var(--accent-primary)]">
                  {selectedProject.category}
                  {selectedProject.badge ? ` · ${selectedProject.badge}` : ""}
                </span>
                <h3
                  id="modal-project-title"
                  className="mt-1 font-heading text-2xl font-bold text-[var(--text-primary)]"
                >
                  {selectedProject.title}
                </h3>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  {selectedProject.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details modal"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {selectedProject.disclaimer && (
              <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs text-amber-600 dark:text-amber-300">
                <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{selectedProject.disclaimer}</span>
              </div>
            )}

            <div className="mt-5 space-y-5">
              <div>
                <h4 className="font-mono-label text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
                  Problem Addressed
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {selectedProject.problem}
                </p>
              </div>

              <div>
                <h4 className="font-mono-label text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
                  Key Features
                </h4>
                <ul className="mt-2 space-y-2">
                  {selectedProject.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2 text-sm text-[var(--text-secondary)]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-success)]"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono-label text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
                  Technology Stack
                </h4>
                <div className="mt-2 flex flex-wrap gap-2">
                  {selectedProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 font-mono-label text-xs text-[var(--text-primary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-5">
              <div className="flex flex-wrap gap-3">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-card-hover)]"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>View on GitHub</span>
                </a>
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 py-2 text-xs font-semibold text-white hover:opacity-90"
                  >
                    <span>Open Live Demo</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>

              <Link
                href={`/projects/${selectedProject.slug}`}
                onClick={() => setSelectedProject(null)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-primary)] hover:underline"
              >
                <span>Open full project page</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
