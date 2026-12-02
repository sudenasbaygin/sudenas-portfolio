export type TimelineColor = "purple" | "pink" | "cyan" | "yellow" | "emerald";
export type TimelineIconName =
  | "graduation"
  | "code"
  | "briefcase"
  | "flask"
  | "sparkles";

export interface TimelineEvent {
  year: string;
  title: string;
  subtitle: string;
  description: string;
  icon: TimelineIconName;
  color: TimelineColor;
}

export const timelineData: TimelineEvent[] = [
  {
    year: "2024",
    title: "Started Computer Engineering",
    subtitle: "Kastamonu University · 2024 – 2025",
    description:
      "Began my B.Sc. in Computer Engineering at Kastamonu University, building a foundation in programming, algorithms, data structures, and object-oriented software design.",
    icon: "graduation",
    color: "purple",
  },
  {
    year: "2025",
    title: "Transfer to Sivas Cumhuriyet University",
    subtitle: "Sivas Cumhuriyet University · 2025 – 2028 (Expected)",
    description:
      "Completed a horizontal transfer to Sivas Cumhuriyet University Department of Computer Engineering, focusing on backend development, database systems, and software architecture.",
    icon: "code",
    color: "pink",
  },
  {
    year: "Jul – Aug 2026",
    title: "Software Development Internship",
    subtitle: "EkinExpo · Full-Stack Web & Backend",
    description:
      "Contributed to a web application using Next.js, FastAPI, and PostgreSQL, working on CRUD operations, JWT authentication, RBAC authorization, audit logging, and frontend-backend integration.",
    icon: "briefcase",
    color: "cyan",
  },
  {
    year: "2026",
    title: "Health Content Reliability Research & Hackathons",
    subtitle: "TÜBİTAK 2209-A · AI-Powered Triage · OrbitEyes",
    description:
      "Worked on text preprocessing, TF-IDF, LinearSVC classification, and evaluation metrics (accuracy, F1-score, confusion matrix) for TÜBİTAK 2209-A, alongside hackathon projects in React frontend and backend support.",
    icon: "flask",
    color: "yellow",
  },
  {
    year: "Nov 2026 – Present",
    title: "Dataset Preparation, IoT & Freelance MVP",
    subtitle: "BotanicaAI · Smart Hazard Detection · QuickLead AI (In Progress)",
    description:
      "Working on plant image quality control and dataset preparation (BotanicaAI), an IoT indoor hazard detection team project, and an in-progress freelance MVP (QuickLead AI) alongside 3rd-year Computer Engineering studies.",
    icon: "sparkles",
    color: "emerald",
  },
];
