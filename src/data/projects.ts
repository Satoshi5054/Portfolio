import type { Project } from "../types/project"

export const projects: Project[] = [
  {
    id: 1,
    title: "Business Administration System",

    description:
      "Administrative dashboard for managing business operations.",

    tech: ["Next.js", "PostgreSQL ", "TypeScript", "Prisma", "Tailwind.css", "jwt"],

    github:
      "https://github.com/Satoshi5054/Business-Administration",

    live:
      "https://business-administration.vercel.app/",
  },

  {
    id: 2,
    title: "Chat Application",
    description:
      "Realtime chat application with modern messaging features.",

    tech: ["React", "TypeScript", "Node.js", "Socket.io", "Tailwind.css", "Prisma"],

    github:
      "https://github.com/Satoshi5054/Chat-Application",
  },

  {
    id: 3,
    title: "House Rate Prediction",

    description:
      "Machine learning project for predicting housing prices.",

    tech: ["Python", "Machine Learning", "Streamlit"],

    github:
      "https://github.com/Satoshi5054/House-Rate-Prediction",

  },

  {
    id: 4,
    title: "Mock Payment App",

    description:
      "Secure payment processing web application.",

    tech: ["React", "Node.js", "MongoDB"],

    github:
      "https://github.com/Satoshi5054/PaymentApp",
  },

  {
    id: 5,
    title: "Portfolio",

    description:
      "Personal portfolio showing my projects",

    tech: ["React", "Node.js", "Tailwind.css"],

    github:
      "https://github.com/Satoshi5054/Portfolio",
  },
]