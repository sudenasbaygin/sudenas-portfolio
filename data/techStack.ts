export interface TechCategory {
  title: string;
  skills: string[];
}

export const techStackData: TechCategory[] = [
  {
    title: "Programming Languages",
    skills: ["Python", "Java", "C", "C#", "JavaScript", "TypeScript"],
  },
  {
    title: "Frontend Development",
    skills: [
      "React",
      "Next.js",
      "Tailwind CSS",
      "Responsive Design",
      "Framer Motion",
    ],
  },
  {
    title: "Backend & APIs",
    skills: [
      "FastAPI",
      "Node.js",
      "Express.js",
      "REST API",
      "JWT",
      "SQLAlchemy",
    ],
  },
  {
    title: "Databases",
    skills: ["PostgreSQL", "MySQL", "MS SQL Server", "SQL", "Data Modeling"],
  },
  {
    title: "AI & Data Processing",
    skills: [
      "Image Analysis",
      "Data Preprocessing",
      "OCR",
      "Speech-to-Text",
      "Machine Learning Fundamentals",
    ],
  },
  {
    title: "Security, Tools & Systems",
    skills: [
      "Authentication",
      "RBAC",
      "Password Hashing",
      "Network Security Fundamentals",
      "Git & GitHub",
      "Docker",
      "Linux",
      "Vercel",
    ],
  },
];
