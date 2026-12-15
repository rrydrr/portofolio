import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/ssr";
import { Marquee, MarqueeTrack } from "@/components/ui/Marquee";
import { ProjectCard, type Project } from "@/components/ui/ProjectCard";
import { SectionHeader } from "@/components/ui/SectionHeader";

const FEATURED_PROJECTS: Project[] = [
  {
    title: "Project One",
    description:
      "A full-stack web application focused on clean architecture, fast performance, and intuitive user experience.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    href: "/projects",
  },
  {
    title: "Project Two",
    description:
      "Developer tooling and API integration built for reliability, observability, and seamless team workflows.",
    tags: ["React", "Node.js", "PostgreSQL"],
    href: "/projects",
  },
  {
    title: "Project Three",
    description:
      "Interactive interface experiment exploring responsive design systems, motion, and accessibility.",
    tags: ["UI/UX", "Design System", "CSS"],
    href: "/projects",
  },
];

const SKILLS = [
  "TypeScript",
  "Next.js",
  "React",
  "Tailwind CSS",
  "Node.js",
  "PostgreSQL",
  "REST & GraphQL",
  "UI Engineering",
];

const SKILLS_REVERSED_ROW = [...SKILLS.slice(4), ...SKILLS.slice(0, 4)];

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-20 px-6 py-16 sm:py-24">
      {/* Hero Section */}
      <section className="grid items-center gap-10 md:grid-cols-[1.2fr_0.8fr]">
        <div className="flex flex-col items-start gap-6">
          <div className="flex flex-col gap-4">
            <h1 className="text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl">
              Hi, I&apos;m <span className="font-mono">rrydrr</span>.
              <br />
              I build clean, fast web experiences.
            </h1>
            <p className="max-w-xl text-base leading-7 text-foreground/65 sm:text-lg">
              Software developer focused on modern web applications, thoughtful
              interfaces, and maintainable systems from concept to production.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2 text-sm font-medium">
            <Link
              href="/projects"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-foreground px-6 text-background transition-opacity hover:opacity-85"
            >
              View Projects
              <ArrowRightIcon size={16} aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-foreground/15 px-6 text-foreground transition-colors hover:bg-foreground/5"
            >
              Get in Touch
            </Link>
          </div>
        </div>

        {/* Hero Image Placeholder */}
        <div
          role="img"
          aria-label="Portfolio portrait placeholder"
          className="relative aspect-square w-full max-w-sm justify-self-center overflow-hidden rounded-2xl border border-foreground/10 bg-red-500 md:justify-self-end"
        >
          <div className="flex h-full w-full items-end p-5">
            <span className="rounded-md bg-background/90 px-2.5 py-1 font-mono text-xs text-foreground">
              image placeholder
            </span>
          </div>
        </div>
      </section>

      {/* Selected Projects */}
      <section aria-labelledby="projects-heading" className="flex flex-col gap-8">
        <SectionHeader
          eyebrow="Selected Work"
          title="Featured Projects"
          headingId="projects-heading"
          actionLabel="All projects"
          actionHref="/projects"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURED_PROJECTS.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </section>

      {/* Skills & About Teaser */}
      <section
        aria-labelledby="about-heading"
        className="grid gap-8 rounded-2xl border border-foreground/10 p-6 sm:p-8 md:grid-cols-2"
      >
        <div className="flex flex-col justify-between gap-4">
          <div className="flex flex-col gap-3">
            <p className="font-mono text-xs uppercase tracking-wider text-foreground/50">
              About &amp; Stack
            </p>
            <h2
              id="about-heading"
              className="text-2xl font-semibold tracking-tight text-foreground"
            >
              Tools I work with
            </h2>
            <p className="text-sm leading-6 text-foreground/65">
              I enjoy working across the stack with type-safe tooling, component
              design systems, and pragmatic backend architecture.
            </p>
          </div>
          <div>
            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline underline-offset-4 transition-opacity hover:opacity-75"
            >
              More about me
              <ArrowRightIcon size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <Marquee>
          <MarqueeTrack>
            {SKILLS.map((skill) => (
              <span
                key={skill}
                className="shrink-0 rounded-full border border-foreground/15 px-3.5 py-1.5 font-mono text-xs text-foreground/80"
              >
                {skill}
              </span>
            ))}
          </MarqueeTrack>
          <MarqueeTrack reverse>
            {SKILLS_REVERSED_ROW.map((skill) => (
              <span
                key={skill}
                className="shrink-0 rounded-full border border-foreground/15 px-3.5 py-1.5 font-mono text-xs text-foreground/80"
              >
                {skill}
              </span>
            ))}
          </MarqueeTrack>
        </Marquee>
      </section>
    </main>
  );
}
