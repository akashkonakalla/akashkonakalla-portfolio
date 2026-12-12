export type SkillCategoryId =
  | "languages"
  | "backend"
  | "frontend"
  | "databases"
  | "tools"
  | "ai-tools";

export interface SkillItem {
  name: string;
  iconKey: string;
  description: string;
}

export interface SkillCategory {
  id: SkillCategoryId;
  title: string;
  subtitle: string;
  note?: string;
  items: SkillItem[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    title: "Programming Languages",
    subtitle: "Core languages used across backend, database, and web development.",
    items: [
      {
        name: "Java",
        iconKey: "java",
        description: "Primary language for OOP, backend services, and problem solving.",
      },
      {
        name: "SQL",
        iconKey: "sql",
        description: "Relational schema design, queries, joins, and data modeling.",
      },
      {
        name: "JavaScript",
        iconKey: "javascript",
        description: "Client-side interactivity, async API calls, and React UIs.",
      },
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    subtitle: "Server-side frameworks and API architecture.",
    items: [
      {
        name: "Java",
        iconKey: "java",
        description: "Object-oriented design, collections, and clean business logic.",
      },
      {
        name: "Spring Boot",
        iconKey: "springboot",
        description: "Primary backend framework for RESTful services and layered apps.",
      },
      {
        name: "Spring Data JPA",
        iconKey: "spring",
        description: "ORM persistence, repository abstractions, and entity mapping.",
      },
      {
        name: "REST APIs",
        iconKey: "api",
        description: "Resource modeling, HTTP semantics, validation, and error handling.",
      },
      {
        name: "Jakarta EE / Servlets",
        iconKey: "jakarta",
        description: "Server-side Java web request handling and MVC workflows.",
      },
    ],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    subtitle: "Building responsive, accessible user interfaces.",
    items: [
      {
        name: "React.js",
        iconKey: "react",
        description: "Component-based UIs, state management, and API integration.",
      },
      {
        name: "HTML5",
        iconKey: "html5",
        description: "Semantic markup and accessible document structure.",
      },
      {
        name: "CSS3",
        iconKey: "css3",
        description: "Responsive layouts with Flexbox, Grid, and modern styling.",
      },
      {
        name: "JavaScript",
        iconKey: "javascript",
        description: "DOM manipulation, fetch workflows, and ES6+ patterns.",
      },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    subtitle: "Relational data storage and backend-as-a-service platforms.",
    items: [
      {
        name: "MySQL",
        iconKey: "mysql",
        description: "Primary relational database for Spring Boot and Java web apps.",
      },
      {
        name: "Supabase",
        iconKey: "supabase",
        description: "PostgreSQL database and authentication used in internship work.",
      },
    ],
  },
  {
    id: "tools",
    title: "Tools & Platforms",
    subtitle: "Version control, CI/CD, API documentation, and hosting.",
    items: [
      {
        name: "Git",
        iconKey: "git",
        description: "Branching, merging, and collaborative version control.",
      },
      {
        name: "GitHub",
        iconKey: "github",
        description: "Repository hosting, issue tracking, and code collaboration.",
      },
      {
        name: "Docker",
        iconKey: "docker",
        description: "Containerizing applications for consistent environments.",
      },
      {
        name: "Jenkins",
        iconKey: "jenkins",
        description: "Automated build and deployment pipeline experimentation.",
      },
      {
        name: "Linux",
        iconKey: "linux",
        description: "Command-line operations, shell workflows, and server basics.",
      },
      {
        name: "Swagger / OpenAPI",
        iconKey: "swagger",
        description: "Interactive REST API specification and endpoint testing.",
      },
      {
        name: "Vercel",
        iconKey: "vercel",
        description: "Frontend and full-stack web application deployment.",
      },
      {
        name: "Render",
        iconKey: "render",
        description: "Cloud hosting for backend services and web applications.",
      },
    ],
  },
  {
    id: "ai-tools",
    title: "AI-Assisted Development Tools",
    subtitle: "Productivity and coding assistants integrated into daily engineering workflows.",
    note: "Used as development tools and workflow accelerators, not listed as programming languages or certifications.",
    items: [
      {
        name: "ChatGPT",
        iconKey: "openai",
        description: "Brainstorming architecture, debugging, and documentation.",
      },
      {
        name: "Gemini",
        iconKey: "gemini",
        description: "AI API integration and development assistance.",
      },
      {
        name: "GitHub Copilot",
        iconKey: "copilot",
        description: "In-editor code completion and boilerplate acceleration.",
      },
      {
        name: "Claude",
        iconKey: "claude",
        description: "Code review, refactoring suggestions, and technical writing.",
      },
      {
        name: "Cursor",
        iconKey: "cursor",
        description: "AI-assisted IDE workflows for faster iteration.",
      },
    ],
  },
];
