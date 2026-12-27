import type { ProjectItem } from "@/types";

export const projects: ProjectItem[] = [
  {
    id: "gst-invoicing-billing",
    title: "GST Invoicing & Billing App",
    tagline: "A production Flutter app for real business clients",
    description:
      "Sole developer of the Flutter mobile app for a live GST invoicing and billing product at Techrays Labs, built from scratch with 150+ integrated REST APIs.",
    image: "",
    techStack: ["Flutter", "Dart", "REST APIs"],
    githubUrl: "",
    liveUrl: "",
    status: "live",
    badge: "Company Project",
    shortTitle: "GST billing app (Flutter)",
    note: "Source code is private to the company.",
  },
  {
    id: "personal-portfolio",
    title: "A responsive, animated developer portfolio",
    tagline:
      "A dark, immersive personal site with a fully custom design system",
    description:
      "Designed and built from scratch — dark/light theme, animated sections, and a validated EmailJS contact form. Deployed on Vercel.",
    image: "/projects/portfolio-light.png",
    imageDark: "/projects/portfolio-dark.png",
    techStack: ["React", "TypeScript", "Tailwind CSS", "Framer Motion", "Vite"],
    githubUrl: "https://github.com/anshul1910/portfolio",
    liveUrl: "https://anshuldhiman-dev.vercel.app",
    status: "live",
    shortTitle: "Developer portfolio",
  },
  {
    id: "realtime-chat-app",
    title: "ChatSphere",
    tagline: "Full stack real-time chat with presence and typing indicators",
    description:
      "A full stack real-time chat app — one-to-one and group messaging over Socket.IO, JWT auth, online presence, and persistent history in MongoDB.",
    image: "/projects/chatsphere-light.png",
    imageDark: "/projects/chatsphere-dark.png",
    techStack: [
      "React",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.IO",
      "JWT",
      "Tailwind CSS",
    ],
    githubUrl: "https://github.com/anshul1910/chatsphere-frontend",
    liveUrl: "https://chatsphere-live.vercel.app",
    status: "live",
    shortTitle: "ChatSphere (Socket.IO)",
  },
];
