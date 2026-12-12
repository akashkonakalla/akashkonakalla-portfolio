"use client";

import React, { useState } from "react";
import { skillCategories, type SkillCategoryId } from "@/data/skills";
import { Reveal } from "./MotionPrimitives";
import { SectionHeading } from "./SectionHeading";
import { TechIcon } from "./TechIcon";

export function Skills() {
  const [selectedGroup, setSelectedGroup] = useState<"all" | SkillCategoryId>("all");

  const visibleCategories =
    selectedGroup === "all"
      ? skillCategories
      : skillCategories.filter((c) => c.id === selectedGroup);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-[var(--border-subtle)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="skills-heading"
            eyebrow="02 / Technical Skills"
            title="Technologies and tools I build with"
            description="Focused on Java backend engineering, relational databases, and modern full-stack web development."
          />
        </Reveal>

        {/* Category Filter */}
        <Reveal delay={0.05}>
          <div
            role="tablist"
            aria-label="Filter technical skills by category"
            className="mb-8 flex flex-wrap gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedGroup === "all"}
              onClick={() => setSelectedGroup("all")}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                selectedGroup === "all"
                  ? "bg-[var(--accent-primary)] text-white"
                  : "border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              All Categories
            </button>
            {skillCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selectedGroup === cat.id}
                onClick={() => setSelectedGroup(cat.id)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  selectedGroup === cat.id
                    ? "bg-[var(--accent-primary)] text-white"
                    : "border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Categorized Skill Groups */}
        <div className="grid gap-6 md:grid-cols-2">
          {visibleCategories.map((category, idx) => (
            <Reveal
              key={category.id}
              delay={0.04 * idx}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6"
            >
              <div className="mb-4">
                <h3 className="font-heading text-lg font-semibold text-[var(--text-primary)]">
                  {category.title}
                </h3>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  {category.subtitle}
                </p>
                {category.note && (
                  <p className="mt-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1.5 text-xs text-[var(--text-muted)]">
                    {category.note}
                  </p>
                )}
              </div>

              <ul className="grid gap-2.5 sm:grid-cols-2">
                {category.items.map((skill) => (
                  <li
                    key={`${category.id}-${skill.name}`}
                    className="group flex items-start gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/60 p-3 transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-card-hover)]"
                  >
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] transition-transform group-hover:scale-105">
                      <TechIcon iconKey={skill.iconKey} className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[var(--text-primary)]">
                        {skill.name}
                      </p>
                      <p className="mt-0.5 text-xs leading-snug text-[var(--text-muted)]">
                        {skill.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
