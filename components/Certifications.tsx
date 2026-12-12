import React from "react";
import { BadgeCheck, Clock, ExternalLink } from "lucide-react";
import { certifications } from "@/data/certifications";
import { Reveal } from "./MotionPrimitives";
import { SectionHeading } from "./SectionHeading";

export function Certifications() {
  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="border-b border-[var(--border-subtle)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="certifications-heading"
            eyebrow="06 / Certifications"
            title="Credentials &amp; certifications"
            description="Cloud, AI, Linux, and communication credentials. Verification links are displayed only when publicly verified."
          />
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, idx) => (
            <Reveal
              key={cert.id}
              delay={0.04 * idx}
              className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-[var(--accent-primary)]">
                    <BadgeCheck className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono-label rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 text-[11px] text-[var(--text-secondary)]">
                    {cert.date}
                  </span>
                </div>

                <h3 className="mt-4 font-heading text-base font-bold leading-snug text-[var(--text-primary)]">
                  {cert.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-[var(--text-secondary)]">
                  Issued by {cert.issuer}
                </p>

                {cert.note && (
                  <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-muted)]">
                    {cert.note}
                  </p>
                )}
              </div>

              <div className="mt-4 border-t border-[var(--border-subtle)] pt-3">
                {cert.credentialUrl ? (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-primary)] hover:underline"
                  >
                    <span>Verify credential</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Verification link unavailable</span>
                  </span>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
