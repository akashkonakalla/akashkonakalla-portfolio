export interface ProfileConfig {
  name: string;
  initials: string;
  title: string;
  secondaryTitle: string;
  eyebrow: string;
  headline: string;
  supportingText: string;
  availability: {
    enabled: boolean;
    label: string;
  };
  contact: {
    email: string;
    location: string;
    phone?: string;
  };
  social: {
    github: string;
    githubUsername: string;
    linkedin: string;
  };
  resume: {
    path: string;
    available: boolean;
  };
  about: {
    heading: string;
    paragraphs: string[];
    coreInterests: string[];
  };
  education: {
    institution: string;
    shortName: string;
    degree: string;
    major: string;
    duration: string;
    cgpa: string;
    graduationYear: string;
  };
}

export const profile: ProfileConfig = {
  name: "Akash Konakalla",
  initials: "AK",
  title: "Java Backend Developer | Software Engineer",
  secondaryTitle: "Full-Stack Developer",
  eyebrow: "HELLO, I'M AKASH KONAKALLA",
  headline: "Building reliable software, one solution at a time.",
  supportingText:
    "I'm a Computer Science and Engineering graduate focused on Java, Spring Boot, REST APIs, MySQL, and modern frontend development. I enjoy transforming ideas and requirements into practical, maintainable software.",
  availability: {
    enabled: false,
    label: "Open to Software Engineering & Backend Roles",
  },
  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
    location: process.env.NEXT_PUBLIC_LOCATION || "",
  },
  social: {
    github: "https://github.com/akashkonakalla",
    githubUsername: "akashkonakalla",
    linkedin: "https://www.linkedin.com/in/akashkonakalla/",
  },
  resume: {
    path: "/resume/akash-konakalla-resume.pdf",
    // Set to true once public/resume/akash-konakalla-resume.pdf is added
    available: false,
  },
  about: {
    heading: "A little about me",
    paragraphs: [
      "I'm Akash Konakalla, a Computer Science and Engineering graduate from Koneru Lakshmaiah Education Foundation. I enjoy developing backend systems and full-stack applications using Java, Spring Boot, REST APIs, MySQL, and React.js.",
      "My development interests include API design, database-driven applications, object-oriented programming, and building software that solves practical problems.",
      "During my Software Development Internship at HCLTech, I contributed to a Personalized Learning Application involving AI-assisted learning workflows.",
      "I'm continuously improving my engineering fundamentals through hands-on projects, problem solving, and learning modern development practices.",
    ],
    coreInterests: [
      "Java & Spring Boot Backend",
      "REST API Design & OpenAPI",
      "Database-Driven Applications",
      "Full-Stack Web Development",
      "OOP & Problem Solving",
      "CI/CD & Deployment Fundamentals",
    ],
  },
  education: {
    institution: "Koneru Lakshmaiah Education Foundation (KLEF)",
    shortName: "KLEF",
    degree: "Bachelor of Technology (B.Tech)",
    major: "Computer Science and Engineering",
    duration: "2022 – 2026",
    cgpa: "9.17 / 10",
    graduationYear: "2026",
  },
};
