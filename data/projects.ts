export type ProjectAvailability = "source" | "private";

export type ProjectPreviewKind = "workfora" | "monitor" | "lineup";

export type Project = {
  id: string;
  index: string;
  name: string;
  category: string;
  summary: string;
  purpose: string;
  challenges: string[];
  features: string[];
  stack: string[];
  availability: ProjectAvailability;
  availabilityNote: string;
  github?: string;
  live?: string;
  preview: ProjectPreviewKind;
};

export const projects: Project[] = [
  {
    id: "workfora",
    index: "01",
    name: "Workfora",
    category: "HR management platform",
    summary:
      "A full HRMS covering employees, payroll, attendance, leave, recruitment, onboarding, and role-based access.",
    purpose:
      "Workfora is built as an enterprise HR system: a React and TypeScript frontend paired with a Java and Spring Boot backend, organised around the day-to-day work of HR teams.",
    features: [
      "Employee management and organisation structure",
      "Payroll, attendance, and leave",
      "Recruitment and onboarding",
      "Role-based access control",
    ],
    challenges: [
      "Modelling many HR domains in one product without collapsing the interface into a single undifferentiated admin screen.",
      "Enforcing role-based access on both the API and the interface so each role sees only the work it is allowed to do.",
      "Keeping authenticated sessions secure with JWT access tokens and httpOnly refresh cookies.",
      "Serving large employee lists through server-side pagination rather than loading the full dataset into the client.",
    ],
    stack: ["React", "TypeScript", "Java", "Spring Boot", "PostgreSQL"],
    availability: "source",
    availabilityNote: "Public source. No live demo is published.",
    github: "https://github.com/erna14/workfora",
    preview: "workfora",
  },
  {
    id: "api-monitoring",
    index: "02",
    name: "API Monitoring Dashboard",
    category: "Real-time operations tool",
    summary:
      "A monitoring dashboard for tracking API endpoints, with authentication, live updates, and interactive charts.",
    purpose:
      "The dashboard lets an authenticated user register endpoints, watch health checks arrive in real time, and inspect status through the interface.",
    features: [
      "API endpoint tracking",
      "Authentication",
      "Real-time updates",
      "Interactive data visualisation",
    ],
    challenges: [
      "Keeping the dashboard current by streaming health-check results over Socket.IO instead of relying only on manual refresh.",
      "Protecting endpoint data so each authenticated user only sees their own monitored APIs.",
      "Coordinating TanStack Query cache updates with live socket events so the UI stays consistent.",
      "Presenting status, response time, and history as readable visualisations rather than a raw event log.",
    ],
    stack: [
      "React",
      "TypeScript",
      "TanStack Query",
      "Node.js",
      "Express",
      "Socket.IO",
    ],
    availability: "source",
    availabilityNote: "Public source. No live demo is published.",
    github: "https://github.com/erna14/api-monitoring-dashboard",
    preview: "monitor",
  },
  {
    id: "lineup",
    index: "03",
    name: "LineUp",
    category: "Real-time communication",
    summary:
      "A communication application built around peer-to-peer media, room flows, and interactive call controls.",
    purpose:
      "LineUp is a real-time calling product: users create or join a room, manage camera and microphone, and communicate through WebRTC with Socket.IO signalling.",
    features: [
      "Create or join a room",
      "Peer-to-peer audio and video",
      "Camera, microphone, and screen sharing",
      "In-call chat",
    ],
    challenges: [
      "Establishing peer connections through Socket.IO signalling while keeping media on a WebRTC path.",
      "Managing room join state, local media permissions, and participant presence as people enter and leave.",
      "Replacing video tracks cleanly when a participant starts or stops screen sharing.",
      "Designing call controls that stay usable while the session is live.",
    ],
    stack: ["React", "TypeScript", "WebRTC", "Express", "Socket.IO"],
    availability: "private",
    availabilityNote:
      "Private project. Source and a public demo are not available.",
    preview: "lineup",
  },
];
