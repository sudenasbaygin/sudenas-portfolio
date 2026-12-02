export type ProjectVisualKind =
  | "internship"
  | "botanic"
  | "research"
  | "iot"
  | "mvp"
  | "healthcare"
  | "space"
  | "desktop";

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  role: string;
  period?: string;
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
    subtitle: "Software Development Internship",
    role: "Software Development Intern",
    period: "July 2026 – August 2026",
    description:
      "Contributed to the development of a corporate website and management system with responsive Next.js interfaces, FastAPI backend services, and PostgreSQL integration.",
    contributions: [
      "Contributed to the development of the corporate website and internal management system.",
      "Developed responsive web interfaces using Next.js.",
      "Worked on backend development and PostgreSQL database integration using FastAPI.",
      "Implemented CRUD operations for product and project management.",
      "Worked with JWT-based authentication, RBAC authorization, and audit logging.",
      "Contributed to deployment and demo processes using Vercel.",
    ],
    tags: ["Next.js", "FastAPI", "PostgreSQL", "JWT", "RBAC", "Vercel"],
    visualKind: "internship",
    imageUrl: "/images/ekinexposs.webp",
    liveUrl: "https://ekinexpo.com",
  },
  {
    id: "tubitak-2209a",
    title: "TÜBİTAK 2209-A",
    subtitle: "AI-Based Health Content Reliability Analysis",
    role: "AI & Data Processing · Research Project",
    period: "Research Project",
    description:
      "Research project evaluating the reliability of health and nutrition content shared on social media using multimodal data processing and machine learning.",
    contributions: [
      "Contributed to multimodal dataset preparation covering text, image, and audio data.",
      "Worked with OCR and speech-to-text extraction methods for content processing.",
      "Performed data cleaning and preprocessing for experimental pipelines.",
      "Participated in machine learning-based classification and evaluation studies.",
    ],
    tags: [
      "Python",
      "OCR",
      "Speech-to-Text",
      "Multimodal Data",
      "Machine Learning",
    ],
    visualKind: "research",
  },
  {
    id: "botanica-ai",
    title: "BotanicaAI",
    subtitle: "AI-Powered Plant Recognition and Health Assessment",
    role: "Image Analysis & Dataset Preparation · Team Project",
    period: "November 2026",
    description:
      "Team project for plant species recognition and health assessment, where my role focused on plant dataset research, visual quality control, cleaning, leakage checks, and preparing images for model training.",
    contributions: [
      "Researched and evaluated plant image datasets for classification workflows.",
      "Performed visual quality control and identified corrupted or deformed images.",
      "Worked on dataset cleaning and image preprocessing workflows.",
      "Conducted data integrity and data leakage checks.",
      "Prepared clean image datasets for downstream model training.",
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
    subtitle: "IoT Team Project",
    role: "Team Project Contributor · IoT",
    period: "November 2026",
    description:
      "IoT-based team project using water, gas, and temperature sensors to detect fire, gas leaks, water leaks, and roof seepage, automate safety responses, and provide mobile monitoring and control.",
    contributions: [
      "Collaborated in a team developing an IoT system collecting data from water, gas, and temperature sensors.",
      "Worked on workflows designed to classify normal and hazardous states for fire, gas leaks, water leaks, and roof water seepage.",
      "Supported automated safety responses: opening the window on fire/gas hazards and closing the valve on water leaks.",
      "Contributed to mobile panel monitoring of sensor readings and remote control of the window and valve.",
    ],
    tags: ["IoT", "Sensors", "Automation", "Mobile Panel", "Team Project"],
    visualKind: "iot",
  },
  {
    id: "quicklead-ai",
    title: "QuickLead AI",
    subtitle: "Location-Based Business Evaluation MVP",
    role: "Freelance MVP Developer",
    period: "November 2026 – In Progress",
    status: "In Progress",
    description:
      "In-progress freelance MVP integrating FastAPI, Nominatim, Overpass API, and Grok to evaluate business data by location and target audience. Focused strictly on evaluation without automated email or message outreach.",
    contributions: [
      "Developing a freelance MVP currently in progress (not yet completed).",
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
    subtitle: "Healthcare Decision Support · Hackathon",
    role: "Frontend Developer · Hackathon Project",
    period: "Hackathon Project",
    description:
      "Hackathon project for an AI-assisted healthcare triage platform where I focused on building responsive React user interfaces and integrating REST API data flows.",
    contributions: [
      "Contributed to the frontend development of an AI-powered healthcare triage system.",
      "Developed responsive user interface components using React.",
      "Worked on REST API integration and client-side data flow processes.",
      "Participated in rapid prototyping and collaborative hackathon development.",
    ],
    tags: ["React", "REST API", "Responsive UI", "Hackathon"],
    visualKind: "healthcare",
    imageUrl: "/images/aitriajss.webp",
  },
  {
    id: "orbiteyes",
    title: "OrbitEyes",
    subtitle: "Space Debris Tracking Platform · Hackathon",
    role: "Team Contributor · Hackathon Project",
    period: "Hackathon Project",
    description:
      "A hackathon project visualizing satellite and space debris telemetry to monitor orbital objects and potential collision risks through an interactive dashboard.",
    contributions: [
      "Collaborated on an interactive dashboard visualizing satellite and orbital debris telemetry.",
      "Contributed to monitoring workflows for orbital objects and simulated collision risk indicators.",
      "Participated in collaborative prototyping and frontend/data integration during the hackathon.",
    ],
    tags: ["React", "Node.js", "MySQL", "Data Visualization"],
    visualKind: "space",
    imageUrl: "/images/orbiteyesss.webp",
  },
  {
    id: "airline-reservation",
    title: "Airline Reservation System",
    subtitle: "Desktop Flight Management · Personal Project",
    role: "C# Developer · Personal Project",
    period: "Personal Project",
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
