import type { Project } from "@/components/ui/ProjectCard";

export const PROJECTS: Project[] = [
  {
    title: "Project One",
    description:
      "A full-stack web application focused on clean architecture, fast performance, and intuitive user experience.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    href: "https://github.com/rrydrr",
    external: true,
  },
  {
    title: "Project Two",
    description:
      "Developer tooling and API integration built for reliability, observability, and seamless team workflows.",
    tags: ["React", "Node.js", "PostgreSQL"],
    href: "https://github.com/rrydrr",
    external: true,
  },
  {
    title: "Project Three",
    description:
      "Interactive interface experiment exploring responsive design systems, motion, and accessibility.",
    tags: ["UI/UX", "Design System", "CSS"],
    href: "https://github.com/rrydrr",
    external: true,
  },
  {
    title: "Project Four",
    description:
      "Real-time collaborative dashboard with optimistic updates, keyboard shortcuts, and dark mode support.",
    tags: ["TypeScript", "WebSockets", "React"],
    href: "https://github.com/rrydrr",
    external: true,
  },
  {
    title: "Project Five",
    description:
      "CLI utility and automation pipeline designed to streamline repetitive build and deployment tasks.",
    tags: ["Node.js", "CLI", "Automation"],
    href: "https://github.com/rrydrr",
    external: true,
  },
  {
    title: "Project Six",
    description:
      "Lightweight content publishing platform featuring MDX support, static generation, and clean typography.",
    tags: ["Next.js", "MDX", "Tailwind CSS"],
    href: "https://github.com/rrydrr",
    external: true,
  },
];

export const FEATURED_PROJECTS = PROJECTS.slice(0, 3);
