import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/ssr";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { PROJECTS } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects | rrydrr",
  description: "Selected projects, tools, and experiments by rrydrr.",
};

export default function ProjectsPage() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-12 px-6 py-16 sm:py-24">
      <section aria-labelledby="projects-page-heading" className="flex flex-col gap-8">
        <div className="flex flex-col gap-4">
          <SectionHeader
            eyebrow="Portfolio"
            title="All Projects"
            headingId="projects-page-heading"
          />
          <p className="max-w-2xl text-base leading-7 text-foreground/65">
            A collection of web applications, developer tools, and interface
            experiments I&apos;ve worked on.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </section>

      <section className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-foreground/10 p-6 sm:flex-row sm:items-center sm:p-8">
        <div className="flex flex-col gap-1.5">
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            Have a project in mind?
          </h2>
          <p className="text-sm leading-6 text-foreground/65">
            Let&apos;s discuss how we can work together on your next idea.
          </p>
        </div>
        <Link
          href="/contact"
          className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-foreground px-6 text-sm font-medium text-background transition-opacity hover:opacity-85"
        >
          Get in Touch
          <ArrowRightIcon size={16} aria-hidden="true" />
        </Link>
      </section>
    </main>
  );
}
