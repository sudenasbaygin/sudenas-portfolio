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
      "Began my B.Sc. in Computer Engineering at Kastamonu University, building a strong foundation in programming, algorithms, data structures, and object-oriented software design.",
    icon: "graduation",
    color: "purple",
  },
  {
    year: "2025",
    title: "Transfer to Sivas Cumhuriyet University & Hackathons",
    subtitle: "Sivas Cumhuriyet University · 2025 – 2028 (Expected)",
    description:
      "Completed a horizontal transfer to Sivas Cumhuriyet University Department of Computer Engineering while collaborating on hackathon projects including AI-Powered Triage (React frontend & REST API integration) and OrbitEyes.",
    icon: "code",
    color: "pink",
  },
  {
    year: "Jul – Aug 2026",
    title: "Software Development Internship",
    subtitle: "EkinExpo · Full-Stack Web & Backend",
    description:
      "Contributed to a corporate website and management system using Next.js, FastAPI, PostgreSQL, CRUD operations, JWT authentication, RBAC authorization, audit logging, and Vercel deployment workflows.",
    icon: "briefcase",
    color: "cyan",
  },
  {
    year: "2026",
    title: "Health Content Reliability Research",
    subtitle: "TÜBİTAK 2209-A · Research Project",
    description:
      "Participated in a research project evaluating the reliability of health and nutrition content on social media through multimodal dataset preparation (text, image, audio), OCR, speech-to-text extraction, data cleaning, and machine learning evaluation studies.",
    icon: "flask",
    color: "yellow",
  },
  {
    year: "Nov 2026 – Present",
    title: "Data Preparation, IoT & Freelance MVP",
    subtitle: "BotanicaAI · Smart Hazard Detection · QuickLead AI (In Progress)",
    description:
      "Continuing my 3rd year in Computer Engineering while working on plant image quality control and dataset preparation (BotanicaAI), an IoT autonomous hazard detection team project, and an in-progress freelance MVP (QuickLead AI).",
    icon: "sparkles",
    color: "emerald",
  },
];
