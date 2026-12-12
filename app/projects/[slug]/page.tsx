import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Info,
} from "lucide-react";
import { GitHubIcon } from "@/components/SocialIcons";
import { projects } from "@/data/projects";
import { getSiteUrl } from "@/lib/site";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) {
    return { title: "Project Not Found" };
  }

  const siteUrl = getSiteUrl();
  const canonical = siteUrl ? `${siteUrl}/projects/${project.slug}` : undefined;

  return {
    title: project.title,
    description: project.shortDescription,
    alternates: canonical ? { canonical } : undefined,
    openGraph: {
      title: `${project.title} | Akash Konakalla`,
      description: project.shortDescription,
      type: "article",
      url: canonical,
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) {
    notFound();
  }

  const siteUrl = getSiteUrl();
  const projectUrl = siteUrl ? `${siteUrl}/projects/${project.slug}` : undefined;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: siteUrl || "/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Projects",
            item: siteUrl ? `${siteUrl}/#projects` : "/#projects",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: project.title,
            ...(projectUrl ? { item: projectUrl } : {}),
          },
        ],
      },
      {
        "@type": "CreativeWork",
        name: project.title,
        description: project.shortDescription,
        ...(projectUrl ? { url: projectUrl } : {}),
        author: {
          "@type": "Person",
          name: "Akash Konakalla",
        },
        keywords: project.techStack.join(", "),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main id="main-content" className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to all projects</span>
        </Link>

        <header className="mt-6 border-b border-[var(--border-subtle)] pb-8">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono-label rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-1 text-xs font-medium text-[var(--accent-primary)]">
              {project.category}
            </span>
            {project.badge && (
              <span className="font-mono-label rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 text-xs text-[var(--text-secondary)]">
                {project.badge}
              </span>
            )}
          </div>

          <h1 className="mt-4 font-heading text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            {project.title}
          </h1>
          <p className="mt-2 text-lg text-[var(--text-secondary)]">
            {project.subtitle}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-card-hover)]"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>View GitHub Repository</span>
            </a>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-95"
              >
                <span>Open Live Application</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </header>

        {project.disclaimer && (
          <div className="mt-6 flex items-start gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-600 dark:text-amber-300">
            <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{project.disclaimer}</span>
          </div>
        )}

        <div className="mt-8 space-y-8">
          <section aria-labelledby="overview-heading">
            <h2
              id="overview-heading"
              className="font-heading text-xl font-bold text-[var(--text-primary)]"
            >
              Overview &amp; Problem Statement
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
              {project.shortDescription}
            </p>
            <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
              {project.problem}
            </p>
          </section>

          <section aria-labelledby="architecture-heading">
            <h2
              id="architecture-heading"
              className="font-heading text-xl font-bold text-[var(--text-primary)]"
            >
              Illustrative Architecture Flow
            </h2>
            <div className="mt-3 flex flex-wrap items-center gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5">
              {project.architectureNodes.map((node, i) => (
                <React.Fragment key={node}>
                  <span className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1.5 font-mono-label text-xs font-semibold text-[var(--text-primary)]">
                    {node}
                  </span>
                  {i < project.architectureNodes.length - 1 && (
                    <ArrowRight
                      className="h-4 w-4 text-[var(--text-muted)]"
                      aria-hidden="true"
                    />
                  )}
                </React.Fragment>
              ))}
            </div>
          </section>

          <section aria-labelledby="features-heading">
            <h2
              id="features-heading"
              className="font-heading text-xl font-bold text-[var(--text-primary)]"
            >
              Key Features
            </h2>
            <ul className="mt-3 space-y-2.5">
              {project.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 text-base text-[var(--text-secondary)]"
                >
                  <CheckCircle2
                    className="mt-1 h-4 w-4 shrink-0 text-[var(--accent-success)]"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="stack-heading">
            <h2
              id="stack-heading"
              className="font-heading text-xl font-bold text-[var(--text-primary)]"
            >
              Technology Stack
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1.5 font-mono-label text-xs font-medium text-[var(--text-primary)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
