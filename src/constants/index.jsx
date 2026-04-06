import {
  FaReact, FaNodeJs, FaPython, FaGitAlt,
  FaGithub, FaLinkedinIn, FaTwitter, FaInstagram
} from "react-icons/fa";
import {
  SiJavascript, SiTailwindcss, SiMongodb,
  SiMysql, SiDjango, SiTypescript, SiNextdotjs
} from "react-icons/si";

export const navLinks = [
  { id: 1, title: "Home", link: "home" },
  { id: 2, title: "About", link: "about" },
  { id: 3, title: "Stack", link: "stack" },
  { id: 4, title: "Projects", link: "projects" },
  { id: 5, title: "Experience", link: "experience" },
  { id: 6, title: "Contact", link: "contact" },
];

export const techStack = [
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
  { name: "React", icon: FaReact, color: "#61DAFB" },
  { name: "Next.js", icon: SiNextdotjs, color: "#ffffff" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38BDF8" },
  { name: "Node.js", icon: FaNodeJs, color: "#6DA55F" },
  { name: "Python", icon: FaPython, color: "#3776AB" },
  { name: "Django", icon: SiDjango, color: "#092E20" },
  { name: "MongoDB", icon: SiMongodb, color: "#4EA94B" },
  { name: "MySQL", icon: SiMysql, color: "#00758F" },
  { name: "Git", icon: FaGitAlt, color: "#F05032" },
];

export const projects = [
  {
    id: 1,
    title: "PharmAssist — Drug Interaction Checker",
    des: "AI-powered tool that checks interactions between multiple drugs using real FDA drug data and DeepSeek AI. Built as a pharmacist-developer.",
    tags: ["React", "Bytez AI", "OpenFDA", "Healthtech"],
    github: "https://github.com/Michealmata2003",
    live: "#",
    featured: true,
  },
  {
    id: 2,
    title: "PharmStock — Inventory Dashboard",
    des: "Full-featured pharmacy inventory management system with AI-powered reorder alerts, expiry tracking, stock charts and CRUD operations.",
    tags: ["React", "Recharts", "AI Insights", "Dashboard"],
    github: "https://github.com/Michealmata2003",
    live: "#",
    featured: true,
  },
  {
    id: 3,
    title: "PharmCalc — Drug Dosage Calculator",
    des: "Clinical-grade AI dosage calculator. Enter patient details and get instant structured dosage recommendations powered by AI.",
    tags: ["React", "Bytez AI", "OpenFDA", "Clinical"],
    github: "https://github.com/Michealmata2003",
    live: "#",
    featured: false,
  },
  {
    id: 4,
    title: "MediSummarize — Medical Text Simplifier",
    des: "Paste any complex drug leaflet or medical document and get an instant plain-language summary for patients or healthcare professionals.",
    tags: ["React", "AI", "Healthcare", "NLP"],
    github: "https://github.com/Michealmata2003",
    live: "#",
    featured: false,
  },
  {
    id: 5,
    title: "Ogavisa — Visa Application Platform",
    des: "Streamlined visa application platform with step-by-step guidance and documentation management. Built for a real client.",
    tags: ["React", "Client Work", "UX"],
    github: "https://github.com/Michealmata2003",
    live: "https://ogavisa.co/visa-application",
    featured: false,
  },
  {
    id: 6,
    title: "Prekem — Furniture Ecommerce",
    des: "Modern furniture ecommerce platform with authentication, product ordering and seller interaction features.",
    tags: ["React", "Node.js", "MongoDB", "Ecommerce"],
    github: "https://github.com/Michealmata2003/E-comerce",
    live: "https://prekem.netlify.app/",
    featured: false,
  },
];

export const experiences = [
  {
    id: 1,
    role: "Frontend Developer Tutor",
    company: "DevHoda",
    period: "2024 — Present",
    location: "Nigeria",
    des: "Mentored beginner developers in frontend development, simplifying complex topics and guiding hands-on projects.",
    tags: ["Teaching", "React", "Mentorship"],
  },
  {
    id: 2,
    role: "Frontend Developer Intern",
    company: "Maximillian Solutions",
    period: "2024",
    location: "Nigeria",
    des: "Collaborated in agile sprints, optimized code performance, and contributed to client-facing React applications.",
    tags: ["React", "Agile", "Tailwind"],
  },
  {
    id: 3,
    role: "Frontend Developer Intern",
    company: "Cholatrek Institute",
    period: "2022 — 2023",
    location: "Nigeria",
    des: "Built scalable UI components and ensured responsive design across devices using React and Tailwind CSS.",
    tags: ["React", "Tailwind", "UI"],
  },
];

export const socials = [
  { id: 1, icon: FaGithub, link: "https://github.com/Michealmata2003", label: "GitHub" },
  { id: 2, icon: FaLinkedinIn, link: "https://ng.linkedin.com/in/akintelure-micheal-127836235", label: "LinkedIn" },
  { id: 3, icon: FaTwitter, link: "https://x.com/Michealmata03", label: "Twitter" },
  { id: 4, icon: FaInstagram, link: "https://www.instagram.com/michealmata03/", label: "Instagram" },
];