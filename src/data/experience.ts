import type { ExperienceItem } from "@/types";

export const experienceItems: ExperienceItem[] = [
  {
    id: "techrays-programmer-analyst",
    company: "Techrays Labs Pvt Ltd",
    role: "Programmer Analyst",
    duration: "July 2025 — Present",
    location: "Ahmedabad, India",
    responsibilities: [
      "Sole developer of the Flutter mobile app for a production GST invoicing and billing product, built from scratch and used by real business clients",
      "Integrated 150+ REST APIs covering OTP authentication, invoices, credit/debit notes, delivery challans, e-invoice and e-way bill generation, payments, inventory and reports, with error handling for failed and invalid responses",
      "Built 40+ screens and modules, including dashboard, onboarding, listing and create/edit flows for 8 GST document types, parties, payments, product inventory and reports, with responsive layouts",
      "Own the full mobile release cycle: feature development, bug fixes, testing, and builds",
      "Work with backend, design, and QA teams in weekly Agile/Scrum sprints",
    ],
    technologies: ["Flutter", "Dart", "REST APIs", "Agile/Scrum"],
  },
  {
    id: "techrays-intern",
    company: "Techrays Labs Pvt Ltd",
    role: "Programmer Analyst Intern",
    duration: "February 2025 — June 2025",
    location: "Ahmedabad, India",
    responsibilities: [
      "Developed Flutter app features, including authentication flows, navigation, and responsive UI, using Provider for state management",
      "Integrated REST APIs for data exchange between the frontend and backend",
      "Contributed to web applications built with React, Node.js, Express.js, and MongoDB",
      "Used Git and GitHub for version control and took part in code reviews",
    ],
    technologies: [
      "Flutter",
      "Dart",
      "Provider",
      "REST APIs",
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],
  },
];
