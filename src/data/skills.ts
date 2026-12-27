import type { SkillCategory } from "@/types";

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend",
    skills: [
      { name: "React" },
      { name: "Tailwind CSS" },
      { name: "Framer Motion" },
      { name: "Vite" },
      { name: "HTML & CSS" },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    skills: [
      { name: "REST APIs" },
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "Socket.IO" },
      { name: "JWT / OAuth2" },
    ],
  },
  {
    id: "mobile",
    title: "Mobile",
    skills: [{ name: "Flutter" }, { name: "Provider" }],
  },
  {
    id: "database",
    title: "Databases",
    skills: [{ name: "MongoDB" }, { name: "MySQL" }],
  },
  {
    id: "languages",
    title: "Languages",
    skills: [
      { name: "JavaScript" },
      { name: "TypeScript" },
      { name: "Dart" },
      { name: "C++" },
    ],
  },
  {
    id: "tools",
    title: "Tools & Platforms",
    skills: [
      { name: "VS Code" },
      { name: "Git & GitHub" },
      { name: "Postman" },
      { name: "Android Studio" },
      { name: "Agile/Scrum" },
      { name: "Figma" },
      { name: "Vercel" },
      { name: "Render" },
    ],
  },
];
