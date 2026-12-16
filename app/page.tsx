import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/ssr";
import { LocalizedText } from "@/components/ui/LocalizedText";
import { Marquee, MarqueeTrack } from "@/components/ui/Marquee";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TECH_STACK, TECH_STACK_REVERSED } from "@/data/skills";
import { getCmsProjects } from "@/lib/cms";

async function FeaturedProjectsGrid() {
  const projects = await getCmsProjects({ featured: true, limit: 3 });

  if (projects.length === 0) {
    return (
      <p className="rounded-xl border border-foreground/10 p-6 text-sm text-foreground/65">
        <LocalizedText
          en="No featured projects published yet."
          id="Belum ada proyek unggulan yang dipublikasikan."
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

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-20 px-6 py-16 sm:py-24">
      {/* Hero Section */}
      <section className="grid items-center gap-10 md:grid-cols-[1.2fr_0.8fr]">
        <div className="flex flex-col items-start gap-6">
          <div className="flex flex-col gap-4">
            <h1 className="text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl">
              <LocalizedText en="Hi, I'm " id="Halo, saya " />
              <span className="font-mono">rrydrr</span>.
              <br />
              <LocalizedText
                en="I build clean, fast web experiences."
                id="Saya membangun pengalaman web yang bersih dan cepat."
              />
            </h1>
            <p className="max-w-xl text-base leading-7 text-foreground/65 sm:text-lg">
              <LocalizedText
                en="Software developer focused on modern web applications, thoughtful interfaces, and maintainable systems from concept to production."
                id="Pengembang perangkat lunak yang berfokus pada aplikasi web modern, antarmuka yang matang, dan sistem yang mudah dirawat dari konsep hingga produksi."
              />
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2 text-sm font-medium">
            <Link
              href="/projects"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-foreground px-6 text-background transition-opacity hover:opacity-85"
            >
              <LocalizedText en="View Projects" id="Lihat Proyek" />
              <ArrowRightIcon size={16} aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-foreground/15 px-6 text-foreground transition-colors hover:bg-foreground/5"
            >
              <LocalizedText en="Get in Touch" id="Hubungi Saya" />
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
          eyebrow={<LocalizedText en="Selected Work" id="Karya Pilihan" />}
          title={<LocalizedText en="Featured Projects" id="Proyek Unggulan" />}
          headingId="projects-heading"
          actionLabel={<LocalizedText en="All projects" id="Semua proyek" />}
          actionHref="/projects"
        />

        <FeaturedProjectsGrid />
      </section>

      {/* Skills & About Teaser */}
      <section
        aria-labelledby="about-heading"
        className="grid gap-8 rounded-2xl border border-foreground/10 p-6 sm:p-8 md:grid-cols-2"
      >
        <div className="flex flex-col justify-between gap-4">
          <div className="flex flex-col gap-3">
            <p className="font-mono text-xs uppercase tracking-wider text-foreground/50">
              <LocalizedText en="About & Stack" id="Tentang & Teknologi" />
            </p>
            <h2
              id="about-heading"
              className="text-2xl font-semibold tracking-tight text-foreground"
            >
              <LocalizedText
                en="Tools I work with"
                id="Teknologi yang saya gunakan"
              />
            </h2>
            <p className="text-sm leading-6 text-foreground/65">
              <LocalizedText
                en="I enjoy working across the stack with type-safe tooling, component design systems, and pragmatic backend architecture."
                id="Saya senang bekerja di seluruh stack dengan perkakas type-safe, sistem desain komponen, dan arsitektur backend yang pragmatis."
              />
            </p>
          </div>
          <div>
            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline underline-offset-4 transition-opacity hover:opacity-75"
            >
              <LocalizedText en="More about me" id="Selengkapnya tentang saya" />
              <ArrowRightIcon size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <Marquee>
          <MarqueeTrack>
            {TECH_STACK.map((skill) => (
              <span
                key={skill}
                className="shrink-0 rounded-full border border-foreground/15 px-3.5 py-1.5 font-mono text-xs text-foreground/80"
              >
                {skill}
              </span>
            ))}
          </MarqueeTrack>
          <MarqueeTrack reverse>
            {TECH_STACK_REVERSED.map((skill) => (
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
