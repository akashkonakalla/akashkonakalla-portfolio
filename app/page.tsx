import React from "react";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Education } from "@/components/Education";
import { Certifications } from "@/components/Certifications";
import { Contact } from "@/components/Contact";
import { profile } from "@/data/profile";
import { getSiteUrl } from "@/lib/site";

export default function HomePage() {
  const siteUrl = getSiteUrl();

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": siteUrl ? `${siteUrl}/#person` : "#person",
        name: profile.name,
        jobTitle: "Java Backend Developer & Software Engineer",
        description:
          "Computer Science and Engineering graduate from Koneru Lakshmaiah Education Foundation specializing in Java, Spring Boot, REST APIs, MySQL, and React.js.",
        ...(siteUrl ? { url: siteUrl } : {}),
        sameAs: [profile.social.github, profile.social.linkedin],
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: profile.education.institution,
        },
        knowsAbout: [
          "Java",
          "Spring Boot",
          "Spring Data JPA",
          "REST APIs",
          "MySQL",
          "React.js",
          "JavaScript",
          "Docker",
          "Jenkins",
        ],
      },
      {
        "@type": "WebSite",
        "@id": siteUrl ? `${siteUrl}/#website` : "#website",
        name: `${profile.name} — Portfolio`,
        ...(siteUrl ? { url: siteUrl } : {}),
        description:
          "Personal portfolio of Akash Konakalla, Java Backend Developer and Software Engineer.",
        author: {
          "@id": siteUrl ? `${siteUrl}/#person` : "#person",
        },
      },
      {
        "@type": "ProfilePage",
        "@id": siteUrl ? `${siteUrl}/#profilepage` : "#profilepage",
        name: `${profile.name} | Java Backend Developer & Software Engineer`,
        ...(siteUrl ? { url: siteUrl } : {}),
        mainEntity: {
          "@id": siteUrl ? `${siteUrl}/#person` : "#person",
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Certifications />
        <Contact />
      </main>
    </>
  );
}
