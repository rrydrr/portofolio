import type { Metadata } from "next";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { LocalizedText } from "@/components/ui/LocalizedText";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getCmsProjects } from "@/lib/cms";

async function ProjectsGrid() {
  const projects = await getCmsProjects();

  if (projects.length === 0) {
    return (
      <p className="rounded-xl border border-foreground/10 p-6 text-sm text-foreground/65">
        <LocalizedText
          en="No projects published yet."
          id="Belum ada proyek yang dipublikasikan."
        />
      </p>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
        <ProjectCard key={project.slug ?? project.title} project={project} />
      ))}
    </div>
  );
}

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
            eyebrow={<LocalizedText en="Portfolio" id="Portofolio" />}
            title={<LocalizedText en="All Projects" id="Semua Proyek" />}
            headingId="projects-page-heading"
          />
          <p className="max-w-2xl text-base leading-7 text-foreground/65">
            <LocalizedText
              en="A collection of web applications, developer tools, and interface experiments I've worked on."
              id="Kumpulan aplikasi web, perkakas developer, dan eksperimen antarmuka yang pernah saya kerjakan."
            />
          </p>
        </div>

        <ProjectsGrid />
      </section>

      <CtaBanner
        title={
          <LocalizedText
            en="Have a project in mind?"
            id="Punya rencana proyek?"
          />
        }
        description={
          <LocalizedText
            en="Let's discuss how we can work together on your next idea."
            id="Mari diskusikan bagaimana kita bisa bekerja sama mewujudkan ide berikutnya."
          />
        }
        actionLabel={<LocalizedText en="Get in Touch" id="Hubungi Saya" />}
        actionHref="/contact"
      />
    </main>
  );
}
