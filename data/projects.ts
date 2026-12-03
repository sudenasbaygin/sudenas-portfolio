export type ProjectVisualKind =
  | "internship"
  | "botanic"
  | "research"
  | "iot"
  | "mvp"
  | "healthcare"
  | "space"
  | "desktop";

export type ProjectCategory =
  | "Internship Project"
  | "Research Project"
  | "Team Project"
  | "Hackathon Project"
  | "Personal Project";

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  role: string;
  period: string;
  status?: "In Progress";
  description: string;
  contributions: string[];
  tags: string[];
  visualKind: ProjectVisualKind;
  imageUrl?: string;
  githubUrl?: string;
  liveUrl?: string;
}

export const projects: Project[] = [
  {
    id: "ekinexpo",
    title: "EkinExpo",
    subtitle: "Corporate Website & Management System",
    category: "Internship Project",
    role: "Software Development Intern",
    period: "July 2026 – August 2026",
    description:
      "Contributed to a corporate web application and management system built with Next.js, FastAPI, and PostgreSQL, covering CRUD workflows, authentication, and frontend-backend integration.",
    contributions: [
      "Contributed to the development of a web application built with Next.js and FastAPI.",
      "Worked on PostgreSQL data management and CRUD operations.",
      "Gained practical experience implementing JWT-based authentication, role-based access control (RBAC), and audit logging.",
      "Participated in integrating backend services with frontend components and Vercel deployment workflows.",
    ],
    tags: ["Next.js", "FastAPI", "PostgreSQL", "JWT", "RBAC", "Vercel"],
    visualKind: "internship",
    imageUrl: "/images/ekinexposs.webp",
    liveUrl: "https://ekinexpo.com",
  },
  {
    id: "tubitak-2209a",
    title: "TÜBİTAK 2209-A",
    subtitle: "Social Media Health Content Analysis",
    category: "Research Project",
    role: "AI & Data Processing",
    period: "November 2026",
    description:
      "Academic research project evaluating the reliability of health and nutrition content shared on social media using text preprocessing, TF-IDF, and LinearSVC classification.",
    contributions: [
      "Worked on a machine learning approach to evaluate the reliability of health and nutrition content shared on social media.",
      "Contributed to text preprocessing, dataset preparation, and feature extraction pipelines.",
      "Evaluated TF-IDF and LinearSVC classification approaches.",
      "Analyzed model performance using accuracy, F1-score, and confusion matrix metrics.",
    ],
    tags: [
      "Python",
      "TF-IDF",
      "LinearSVC",
      "Machine Learning",
      "Data Preprocessing",
    ],
    visualKind: "research",
  },
  {
    id: "botanica-ai",
    title: "BotanicaAI",
    subtitle: "Plant Recognition & Disease Analysis System",
    category: "Team Project",
    role: "Image Analysis & Dataset Preparation",
    period: "November 2026",
    description:
      "Team project for plant species and disease classification, where I focused on dataset research, visual quality control, duplicate/corrupted sample detection, and preprocessing.",
    contributions: [
      "Researched and prepared image datasets for plant species and disease classification.",
      "Performed image quality inspection and detected corrupted or duplicate samples.",
      "Verified dataset integrity and checked for data leakage before training.",
      "Contributed to data preparation and preprocessing workflows feeding into model development.",
    ],
    tags: [
      "Python",
      "Image Analysis",
      "Dataset Cleaning",
      "Data Preprocessing",
      "Quality Control",
    ],
    visualKind: "botanic",
  },
  {
    id: "smart-hazard-detection",
    title: "Smart Autonomous Hazard Detection System",
    subtitle: "IoT Indoor Hazard Monitoring & Response",
    category: "Team Project",
    role: "IoT Systems Contributor",
    period: "November 2026",
    description:
      "IoT-based team project detecting indoor hazards (fire, gas leaks, water leaks, roof seepage) via water, gas, and temperature sensors with automated safety responses and mobile monitoring.",
    contributions: [
      "Collaborated in an IoT team project collecting data from water, gas, and temperature sensors to detect indoor hazards.",
      "Worked on classifying normal and hazardous states and coordinating system component communication.",
      "Supported automated safety responses: opening the window on fire/gas hazards and closing the valve on water leaks.",
      "Contributed to mobile panel monitoring of sensor readings and remote window/valve control.",
    ],
    tags: ["IoT", "Sensors", "Automation", "Mobile Panel", "Team Project"],
    visualKind: "iot",
  },
  {
    id: "quicklead-ai",
    title: "QuickLead AI",
    subtitle: "Location-Based Business Evaluation MVP",
    category: "Personal Project",
    role: "Backend & MVP Developer",
    period: "November 2026 – In Progress",
    status: "In Progress",
    description:
      "In-progress personal MVP integrating FastAPI, Nominatim, Overpass API, and Grok to evaluate business data by location and target audience. Does not perform automated outreach.",
    contributions: [
      "Developing a personal MVP currently in progress (not yet completed).",
      "Worked on FastAPI backend integration with Nominatim and Overpass API for location-based business data.",
      "Integrated Grok to evaluate business records according to location and target audience criteria.",
      "Scoped strictly to data evaluation; does not perform automated email or message sending.",
    ],
    tags: ["FastAPI", "Python", "Nominatim", "Overpass API", "Grok", "MVP"],
    visualKind: "mvp",
  },
  {
    id: "ai-triage",
    title: "AI-Powered Triage System",
    subtitle: "Healthcare Triage Prototype",
    category: "Hackathon Project",
    role: "Frontend Developer",
    period: "2026",
    description:
      "Hackathon prototype supporting emergency triage prioritization where I built the React user interface and handled REST API integration and client-side data flows.",
    contributions: [
      "Contributed to the frontend development of an AI-assisted healthcare triage prototype.",
      "Built responsive user interface components using React.",
      "Worked on REST API integration and UI-data flow processes.",
      "Contributed to rapid prototyping and team coordination under hackathon deadlines.",
    ],
    tags: ["React", "REST API", "Responsive UI", "Hackathon"],
    visualKind: "healthcare",
    imageUrl: "/images/aitriajss.webp",
  },
  {
    id: "orbiteyes",
    title: "OrbitEyes",
    subtitle: "Space Debris Tracking System",
    category: "Hackathon Project",
    role: "Backend Support",
    period: "2026",
    description:
      "Hackathon team project tracking orbital space debris through simulation, where I supported backend development, data processing, data flow, and API integration.",
    contributions: [
      "Supported backend development for an orbital debris simulation and tracking team project.",
      "Worked on data processing, data flow handling, and REST API integration.",
      "Contributed to system component integration and rapid prototyping during the hackathon.",
    ],
    tags: ["Backend", "Node.js", "API Integration", "Data Processing"],
    visualKind: "space",
    imageUrl: "/images/orbiteyesss.webp",
  },
  {
    id: "airline-reservation",
    title: "Airline Reservation System",
    subtitle: "Desktop Flight Management Application",
    category: "Personal Project",
    role: "C# Developer",
    period: "2025",
    description:
      "A desktop flight reservation application built with C# and Windows Forms featuring flight search and selection, seat assignment, and dynamic pricing.",
    contributions: [
      "Developed a desktop application using C# and Windows Forms.",
      "Implemented flight selection, seat assignment, and dynamic pricing logic.",
      "Applied object-oriented programming principles across the application architecture.",
    ],
    tags: ["C#", "Windows Forms", "OOP", "Desktop App"],
    visualKind: "desktop",
    imageUrl: "/images/biletss.webp",
  },
];
