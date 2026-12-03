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
    year: "2024 – Present",
    title: "B.Sc. in Computer Engineering",
    subtitle: "Sivas Cumhuriyet University · 3rd Year (Expected 2028)",
    description:
      "Started Computer Engineering at Kastamonu University in 2024 and transferred to Sivas Cumhuriyet University in 2025, building a foundation in algorithms, databases, backend systems, and software architecture.",
    icon: "graduation",
    color: "purple",
  },
  {
    year: "2026",
    title: "Hackathon Projects",
    subtitle: "AI-Powered Triage · OrbitEyes",
    description:
      "Built React frontend interfaces and REST API flows for an AI healthcare triage prototype, and supported backend data processing and API integration for the OrbitEyes space debris tracking platform.",
    icon: "code",
    color: "pink",
  },
  {
    year: "Jul – Aug 2026",
    title: "Software Development Internship",
    subtitle: "EkinExpo · Internship Project",
    description:
      "Contributed to a web application using Next.js, FastAPI, and PostgreSQL, working on CRUD operations, JWT authentication, RBAC authorization, audit logging, and frontend-backend integration.",
    icon: "briefcase",
    color: "cyan",
  },
  {
    year: "Nov 2026",
    title: "Health Content Reliability Research",
    subtitle: "TÜBİTAK 2209-A · Research Project",
    description:
      "Worked on text preprocessing, dataset preparation, feature extraction, TF-IDF and LinearSVC classification, and evaluation metrics (accuracy, F1-score, confusion matrix).",
    icon: "flask",
    color: "yellow",
  },
  {
    year: "Nov 2026 – Present",
    title: "Team & Personal Projects",
    subtitle: "BotanicaAI · Smart Hazard Detection · QuickLead AI (In Progress)",
    description:
      "Working on plant image quality control and dataset preparation (BotanicaAI), an IoT indoor hazard detection team project, and an in-progress personal MVP (QuickLead AI).",
    icon: "sparkles",
    color: "emerald",
  },
];
