import React from "react";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  id?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  id,
}: SectionHeadingProps) {
  return (
    <div className="mb-10 max-w-2xl">
      <p className="font-mono-label mb-2.5 text-xs font-medium uppercase tracking-[0.18em] text-[var(--accent-primary)]">
        {eyebrow}
      </p>
      <h2
        id={id}
        className="text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
      >
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
