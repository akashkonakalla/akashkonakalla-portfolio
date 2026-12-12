export type ProjectCategory = "All" | "Full Stack" | "Backend" | "DevOps" | "Core Java";

export interface ProjectItem {
  slug: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "All">;
  badge?: string;
  featured?: boolean;
  disclaimer?: string;
  shortDescription: string;
  problem: string;
  features: string[];
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
  architectureNodes: string[];
  accentColor: "blue" | "violet" | "emerald";
}

export const projects: ProjectItem[] = [
  {
    slug: "patient-health-insights",
    title: "Patient Health Insights System",
    subtitle: "Full-Stack Healthcare Record & Follow-Up Platform",
    category: "Full Stack",
    badge: "Featured Java Full-Stack",
    featured: true,
    shortDescription:
      "A full-stack healthcare application designed to manage patient records and follow-up information through a structured interface and RESTful backend.",
    problem:
      "Managing patient records and follow-up schedules manually or across disconnected tools increases the risk of data inconsistency and slows down clinical workflows.",
    features: [
      "Patient record management with structured persistence in MySQL.",
      "CRUD REST APIs built with Spring Boot and Spring Data JPA.",
      "Server-side input validation and centralized exception handling.",
      "Follow-up information tracking integrated with a React.js frontend.",
      "Interactive API documentation using Swagger / OpenAPI.",
    ],
    techStack: [
      "Java",
      "Spring Boot",
      "Spring Data JPA",
      "React.js",
      "MySQL",
      "REST APIs",
      "Swagger / OpenAPI",
    ],
    githubUrl: "https://github.com/akashkonakalla/patient-health-insights",
    architectureNodes: ["React.js UI", "Spring Boot REST API", "Spring Data JPA", "MySQL"],
    accentColor: "blue",
  },
  {
    slug: "personalized-learning-application",
    title: "Personalized Learning Application",
    subtitle: "AI-Assisted Learning & Assessment Platform",
    category: "Full Stack",
    badge: "HCLTech Internship Project",
    featured: true,
    shortDescription:
      "An AI-assisted personalized learning application developed during my Software Development Internship at HCLTech.",
    problem:
      "Static learning materials often fail to adapt to a learner's current understanding, making it harder to identify knowledge gaps and track progress.",
    features: [
      "Learning-level classification and adaptive assessment flows.",
      "Quiz-based learning modules powered by Gemini API workflows.",
      "User authentication and backend persistence with Supabase.",
      "Dashboard interface displaying learning progress and activity.",
      "FastAPI backend serving structured endpoints to a JavaScript frontend.",
    ],
    techStack: [
      "GenAI",
      "FastAPI",
      "Supabase",
      "Gemini API",
      "JavaScript",
      "HTML",
      "CSS",
    ],
    githubUrl: "https://github.com/akashkonakalla/HCL-Personalized-Learning-Application",
    liveUrl: "https://personalized-learning-application.vercel.app",
    architectureNodes: ["Web Dashboard", "FastAPI Service", "Gemini API", "Supabase"],
    accentColor: "violet",
  },
  {
    slug: "smartresolve-complaint-management",
    title: "SmartResolve — Complaint Management System",
    subtitle: "Java Web & Database-Backed Grievance Workflow",
    category: "Backend",
    badge: "Java Web Application",
    featured: true,
    shortDescription:
      "A complaint-management application demonstrating Java web development, database-backed workflows, and structured complaint handling.",
    problem:
      "Unstructured complaint submissions make it difficult to track status, maintain accountability, and resolve issues systematically.",
    features: [
      "Database-backed complaint submission and tracking workflows.",
      "Server-side request processing using Jakarta EE and Java Servlets.",
      "Relational data storage and retrieval powered by MySQL.",
      "Structured complaint handling lifecycle from submission to resolution.",
    ],
    techStack: ["Java", "Jakarta EE", "Servlets", "MySQL"],
    githubUrl:
      "https://github.com/akashkonakalla/SmartResolve-Complaint-Management-System",
    architectureNodes: ["Web Interface", "Jakarta EE Servlets", "JDBC / SQL", "MySQL"],
    accentColor: "emerald",
  },
  {
    slug: "automated-software-deployment-system",
    title: "Automated Software Deployment System",
    subtitle: "CI/CD Build & Containerized Deployment Exploration",
    category: "DevOps",
    badge: "CI/CD & DevOps",
    shortDescription:
      "A project exploring automated build and deployment workflows using CI/CD tools.",
    problem:
      "Manual build and deployment steps are error-prone and slow down iteration when shipping application updates.",
    features: [
      "Automated build and deployment workflow exploration with Jenkins.",
      "Application containerization using Docker.",
      "Node.js application packaging and Git/GitHub integration.",
    ],
    techStack: ["Jenkins", "Docker", "Node.js", "Git", "GitHub"],
    githubUrl:
      "https://github.com/akashkonakalla/Automated-Software-Deployment-System",
    architectureNodes: ["GitHub Repo", "Jenkins Pipeline", "Docker Container", "Node.js App"],
    accentColor: "blue",
  },
  {
    slug: "atm-banking-system",
    title: "ATM Banking System",
    subtitle: "Console-Based Java OOP Application",
    category: "Core Java",
    badge: "Educational Project",
    disclaimer:
      "Educational project built to practice Java fundamentals and object-oriented programming — not a real banking application.",
    shortDescription:
      "A console-based ATM application demonstrating Java fundamentals, menu-driven workflows, and basic banking operations.",
    problem:
      "Designed as a hands-on exercise to model real-world state transitions, user input handling, and clean class responsibilities in Core Java.",
    features: [
      "Menu-driven console interface for core ATM operations.",
      "Balance inquiry, deposit, and withdrawal workflows.",
      "Object-oriented class structure and state encapsulation.",
    ],
    techStack: ["Java", "Object-Oriented Programming"],
    githubUrl: "https://github.com/akashkonakalla/atm-banking-system",
    architectureNodes: ["Console CLI", "ATM Controller", "Account Model"],
    accentColor: "emerald",
  },
  {
    slug: "loan-banking-system",
    title: "Loan Banking System",
    subtitle: "Java OOP & Interface Design Learning Project",
    category: "Core Java",
    badge: "Illustrative Application",
    disclaimer:
      "Illustrative Java learning project demonstrating OOP concepts and validation — not a real financial lending platform.",
    shortDescription:
      "A Java learning project demonstrating loan-related workflows, object-oriented design, and input validation.",
    problem:
      "Built to practice interface-driven design, separation of concerns, and defensive input validation in Java.",
    features: [
      "Loan workflow modeling using Java interfaces and OOP principles.",
      "Input validation to guard against invalid amounts and parameters.",
      "Clean, modular Java class hierarchy for maintainability.",
    ],
    techStack: ["Java", "Object-Oriented Programming", "Interfaces", "Input Validation"],
    githubUrl: "https://github.com/akashkonakalla/loan-banking-system",
    architectureNodes: ["Input Validation", "Loan Interfaces", "OOP Domain Logic"],
    accentColor: "violet",
  },
];

export const projectCategories: ProjectCategory[] = [
  "All",
  "Full Stack",
  "Backend",
  "DevOps",
  "Core Java",
];
