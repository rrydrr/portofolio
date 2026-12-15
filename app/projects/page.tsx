import type { Metadata } from "next";
import { CtaBanner } from "@/components/ui/CtaBanner";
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

      <CtaBanner
        title="Have a project in mind?"
        description="Let's discuss how we can work together on your next idea."
        actionLabel="Get in Touch"
        actionHref="/contact"
      />
    </main>
  );
}
