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
    skills: ["React", "Next.js", "Tailwind CSS", "Responsive Design"],
  },
  {
    title: "Backend & APIs",
    skills: ["FastAPI", "Node.js", "Express.js", "REST API", "SQLAlchemy"],
  },
  {
    title: "Databases",
    skills: ["PostgreSQL", "MySQL", "MS SQL Server", "SQL", "Data Modeling"],
  },
  {
    title: "Core Engineering & ML",
    skills: [
      "Object-Oriented Programming",
      "Data Structures & Algorithms",
      "Software Architecture",
      "Machine Learning",
      "Data Preprocessing",
      "TF-IDF & LinearSVC",
    ],
  },
  {
    title: "Security & Tools",
    skills: ["JWT", "RBAC", "Audit Logging", "Git & GitHub", "Docker", "Linux"],
  },
];
