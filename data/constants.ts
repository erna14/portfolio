import type { IconType } from "react-icons/lib";
import { FaJava } from "react-icons/fa";
import {
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiDotnet,
  SiPython,
  SiJavascript,
  SiTypescript,
  SiPhp,
  SiLinux,
  SiMysql,
  SiPostgresql,
  SiDocker,
  SiGit,
  SiGithub,
  SiLinkedin,
  SiGmail,
  SiSpringboot,
  SiExpress,
  SiSocketdotio,
  SiWebrtc,
  SiReactquery,
} from "react-icons/si";
import { DiRedis } from "react-icons/di";

export type SkillGroup = "Frontend" | "Backend" | "Databases" | "Tools";

export type Skill = {
  name: string;
  icon: IconType;
  color: string;
  group: SkillGroup;
  summary: string;
  projects: string[];
};

export const skillGroups: { id: SkillGroup; label: string }[] = [
  { id: "Frontend", label: "Frontend development" },
  { id: "Backend", label: "Backend development" },
  { id: "Databases", label: "Databases" },
  { id: "Tools", label: "Tools and infrastructure" },
];

export const skills: Skill[] = [
  {
    name: "React",
    icon: SiReact,
    color: "#61DAFB",
    group: "Frontend",
    summary: "Component architecture, state, and interactive product interfaces.",
    projects: ["Workfora", "API Monitoring Dashboard", "LineUp"],
  },
  {
    name: "Next.js",
    icon: SiNextdotjs,
    color: "#ffffff",
    group: "Frontend",
    summary: "App Router sites, routing, and production frontend delivery.",
    projects: [],
  },
  {
    name: "JavaScript",
    icon: SiJavascript,
    color: "#F7DF1E",
    group: "Frontend",
    summary: "The language underneath the interfaces I ship.",
    projects: [],
  },
  {
    name: "TypeScript",
    icon: SiTypescript,
    color: "#3178C6",
    group: "Frontend",
    summary: "Typed UI systems that stay maintainable as products grow.",
    projects: ["Workfora", "API Monitoring Dashboard", "LineUp"],
  },
  {
    name: "TanStack Query",
    icon: SiReactquery,
    color: "#FF4154",
    group: "Frontend",
    summary: "Server-state caching, loading, and synchronisation for React apps.",
    projects: ["Workfora", "API Monitoring Dashboard"],
  },
  {
    name: "Node.js",
    icon: SiNodedotjs,
    color: "#339933",
    group: "Backend",
    summary: "JavaScript runtimes for APIs, sockets, and application servers.",
    projects: ["API Monitoring Dashboard", "LineUp"],
  },
  {
    name: "Express",
    icon: SiExpress,
    color: "#ffffff",
    group: "Backend",
    summary: "HTTP APIs that sit behind the products I build.",
    projects: ["API Monitoring Dashboard", "LineUp"],
  },
  {
    name: "Socket.IO",
    icon: SiSocketdotio,
    color: "#ffffff",
    group: "Backend",
    summary: "Realtime channels for live updates, signalling, and in-app events.",
    projects: ["API Monitoring Dashboard", "LineUp"],
  },
  {
    name: "WebRTC",
    icon: SiWebrtc,
    color: "#ffffff",
    group: "Frontend",
    summary: "Peer-to-peer audio, video, and screen sharing in the browser.",
    projects: ["LineUp"],
  },
  {
    name: ".NET",
    icon: SiDotnet,
    color: "#512BD4",
    group: "Backend",
    summary: "Backend work in the Microsoft ecosystem.",
    projects: [],
  },
  {
    name: "Java",
    icon: FaJava,
    color: "#ED8B00",
    group: "Backend",
    summary: "Typed backend services for larger product domains.",
    projects: ["Workfora"],
  },
  {
    name: "Spring Boot",
    icon: SiSpringboot,
    color: "#6DB33F",
    group: "Backend",
    summary: "Secure Java APIs with structured application architecture.",
    projects: ["Workfora"],
  },
  {
    name: "Python",
    icon: SiPython,
    color: "#3776AB",
    group: "Backend",
    summary: "Scripting and backend work where Python is the right fit.",
    projects: [],
  },
  {
    name: "PHP",
    icon: SiPhp,
    color: "#777BB4",
    group: "Backend",
    summary: "Server-side work in PHP applications.",
    projects: [],
  },
  {
    name: "MySQL",
    icon: SiMysql,
    color: "#4479A1",
    group: "Databases",
    summary: "Relational data modelling and queries.",
    projects: [],
  },
  {
    name: "PostgreSQL",
    icon: SiPostgresql,
    color: "#4169E1",
    group: "Databases",
    summary: "Relational storage for product data, including Workfora.",
    projects: ["Workfora"],
  },
  {
    name: "Redis",
    icon: DiRedis,
    color: "#DC382D",
    group: "Databases",
    summary: "In-memory data for caching and fast lookups.",
    projects: [],
  },
  {
    name: "Linux",
    icon: SiLinux,
    color: "#FCC624",
    group: "Tools",
    summary: "CLI workflows, servers, and everyday development environments.",
    projects: [],
  },
  {
    name: "Docker",
    icon: SiDocker,
    color: "#2496ED",
    group: "Tools",
    summary: "Containerised local stacks and repeatable environments.",
    projects: ["Workfora"],
  },
  {
    name: "Git",
    icon: SiGit,
    color: "#F05032",
    group: "Tools",
    summary: "Version control for collaborative product work.",
    projects: [],
  },
  {
    name: "GitHub",
    icon: SiGithub,
    color: "#ffffff",
    group: "Tools",
    summary: "Source hosting, review, and project history.",
    projects: ["Workfora", "API Monitoring Dashboard"],
  },
];

export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  bullets: string[];
  skills: string[];
};

export const experiences: Experience[] = [
  {
    company: "Monetize Ad Sarajevo",
    role: "Software Engineer",
    period: "Feb 2024 — Present",
    location: "Sarajevo",
    summary:
      "Building scalable, performance-focused web applications and internal tools.",
    bullets: [
      "Developed drag-and-drop workflow builders and interactive dashboards",
      "Implemented real-time features using WebSockets and background processes",
      "Worked on SEO-driven e-commerce solutions with advanced search",
    ],
    skills: ["React", "Next.js", "TypeScript", "WebSockets"],
  },
  {
    company: "MIBO Komunikacije Sarajevo",
    role: "Network Engineer Intern",
    period: "Jul 2023 — Aug 2023",
    location: "Sarajevo",
    summary:
      "Hands-on experience with networking infrastructure and system administration.",
    bullets: [
      "Configured Cisco devices and routing and switching fundamentals",
      "Managed Windows Server, Active Directory, DHCP, and DNS",
      "Worked with Linux CLI, backups, monitoring, and basic cybersecurity",
    ],
    skills: ["Cisco", "Linux", "Windows Server"],
  },
  {
    company: "Trinity d.o.o. Sarajevo",
    role: "Full-stack Development Intern",
    period: "Oct 2022 — Jan 2023",
    location: "Sarajevo",
    summary:
      "Built full-stack features with a focus on authentication and user management.",
    bullets: [
      "Developed frontend and backend for a social media application",
      "Implemented secure authentication, authorization, and session handling",
    ],
    skills: ["React", "Node.js", "Auth"],
  },
];

export const navLinks = [
  { href: "/#work", label: "Work" },
  { href: "/#experience", label: "Experience" },
  { href: "/#skills", label: "Skills" },
  { href: "/#contact", label: "Contact" },
];

export const socialLinks = [
  { href: "https://github.com/erna14", label: "GitHub", icon: SiGithub },
  {
    href: "https://www.linkedin.com/in/erna-berbi%C4%87-481985239/",
    label: "LinkedIn",
    icon: SiLinkedin,
  },
  { href: "mailto:berbic.erna14@gmail.com", label: "Email", icon: SiGmail },
];

export const contactEmail = "berbic.erna14@gmail.com";
