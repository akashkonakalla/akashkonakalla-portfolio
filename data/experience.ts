export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  duration: string;
  type: string;
  projectTitle: string;
  projectUrl?: string;
  repoUrl?: string;
  description: string;
  highlights: string[];
  technologies: string[];
}

export const experiences: ExperienceItem[] = [
  {
    id: "hcltech-intern",
    company: "HCLTech",
    role: "Software Development Intern",
    duration: "February 2026 – May 2026",
    type: "Internship",
    projectTitle: "Personalized Learning Application",
    projectUrl: "https://personalized-learning-application.vercel.app",
    repoUrl: "https://github.com/akashkonakalla/HCL-Personalized-Learning-Application",
    description:
      "Contributed to the development of a Personalized Learning Application involving AI-assisted learning workflows and web application functionality.",
    highlights: [
      "Contributed to personalized learning workflows backed by the Gemini API and FastAPI.",
      "Worked on user authentication and data persistence using Supabase.",
      "Implemented quiz-based learning assessment and learning-level classification features.",
      "Supported dashboard and learning-progress tracking functionality in the web interface.",
    ],
    technologies: [
      "FastAPI",
      "Supabase",
      "JavaScript",
      "Gemini API",
      "HTML",
      "CSS",
    ],
  },
];
