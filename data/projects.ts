import type { Project } from "@/lib/i18n";

export const PROJECTS: Project[] = [
  {
    slug: "project-one",
    title: "Project One",
    description:
      "A full-stack web application focused on clean architecture, fast performance, and intuitive user experience.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    href: "https://github.com/rrydrr",
    external: true,
    translations: {
      en: {
        title: "Project One",
        description:
          "A full-stack web application focused on clean architecture, fast performance, and intuitive user experience.",
        imageAlt: null,
      },
      id: {
        title: "Proyek Satu",
        description:
          "Aplikasi web full-stack yang berfokus pada arsitektur bersih, performa cepat, dan pengalaman pengguna yang intuitif.",
        imageAlt: null,
      },
    },
  },
  {
    slug: "project-two",
    title: "Project Two",
    description:
      "Developer tooling and API integration built for reliability, observability, and seamless team workflows.",
    tags: ["React", "Node.js", "PostgreSQL"],
    href: "https://github.com/rrydrr",
    external: true,
    translations: {
      en: {
        title: "Project Two",
        description:
          "Developer tooling and API integration built for reliability, observability, and seamless team workflows.",
        imageAlt: null,
      },
      id: {
        title: "Proyek Dua",
        description:
          "Perangkat developer dan integrasi API yang dibangun untuk keandalan, observabilitas, dan alur kerja tim yang mulus.",
        imageAlt: null,
      },
    },
  },
  {
    slug: "project-three",
    title: "Project Three",
    description:
      "Interactive interface experiment exploring responsive design systems, motion, and accessibility.",
    tags: ["UI/UX", "Design System", "CSS"],
    href: "https://github.com/rrydrr",
    external: true,
    translations: {
      en: {
        title: "Project Three",
        description:
          "Interactive interface experiment exploring responsive design systems, motion, and accessibility.",
        imageAlt: null,
      },
      id: {
        title: "Proyek Tiga",
        description:
          "Eksperimen antarmuka interaktif yang mengeksplorasi design system responsif, animasi, dan aksesibilitas.",
        imageAlt: null,
      },
    },
  },
  {
    slug: "project-four",
    title: "Project Four",
    description:
      "Real-time collaborative dashboard with optimistic updates, keyboard shortcuts, and dark mode support.",
    tags: ["TypeScript", "WebSockets", "React"],
    href: "https://github.com/rrydrr",
    external: true,
    translations: {
      en: {
        title: "Project Four",
        description:
          "Real-time collaborative dashboard with optimistic updates, keyboard shortcuts, and dark mode support.",
        imageAlt: null,
      },
      id: {
        title: "Proyek Empat",
        description:
          "Dashboard kolaboratif real-time dengan pembaruan optimistik, pintasan keyboard, dan dukungan mode gelap.",
        imageAlt: null,
      },
    },
  },
  {
    slug: "project-five",
    title: "Project Five",
    description:
      "CLI utility and automation pipeline designed to streamline repetitive build and deployment tasks.",
    tags: ["Node.js", "CLI", "Automation"],
    href: "https://github.com/rrydrr",
    external: true,
    translations: {
      en: {
        title: "Project Five",
        description:
          "CLI utility and automation pipeline designed to streamline repetitive build and deployment tasks.",
        imageAlt: null,
      },
      id: {
        title: "Proyek Lima",
        description:
          "Utilitas CLI dan pipeline otomasi yang dirancang untuk menyederhanakan proses build dan deployment berulang.",
        imageAlt: null,
      },
    },
  },
  {
    slug: "project-six",
    title: "Project Six",
    description:
      "Lightweight content publishing platform featuring MDX support, static generation, and clean typography.",
    tags: ["Next.js", "MDX", "Tailwind CSS"],
    href: "https://github.com/rrydrr",
    external: true,
    translations: {
      en: {
        title: "Project Six",
        description:
          "Lightweight content publishing platform featuring MDX support, static generation, and clean typography.",
        imageAlt: null,
      },
      id: {
        title: "Proyek Enam",
        description:
          "Platform publikasi konten ringan dengan dukungan MDX, static generation, dan tipografi yang bersih.",
        imageAlt: null,
      },
    },
  },
];

export const FEATURED_PROJECTS = PROJECTS.slice(0, 3);
