import type { Metadata } from "next";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { Marquee, MarqueeTrack } from "@/components/ui/Marquee";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TimelineItem, type TimelineEntry } from "@/components/ui/TimelineItem";
import { TECH_STACK, TECH_STACK_REVERSED } from "@/data/skills";

export const metadata: Metadata = {
  title: "About | rrydrr",
  description: "Background, experience, and tools used by rrydrr.",
};

const EXPERIENCE: TimelineEntry[] = [
  {
    period: "2024 — Present",
    title: "Full-Stack Developer",
    organization: "Independent / Freelance",
    description:
      "Designing and building modern web applications, component libraries, and backend services with TypeScript, Next.js, and PostgreSQL.",
  },
  {
    period: "2022 — 2024",
    title: "Frontend Engineer",
    organization: "Digital Product Studio",
    description:
      "Developed responsive user interfaces, design systems, and accessible web experiences in close collaboration with product designers.",
  },
];

export default function AboutPage() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-16 px-6 py-16 sm:py-24">
      {/* Intro Section */}
      <section aria-labelledby="about-page-heading" className="flex flex-col gap-8">
        <SectionHeader
          eyebrow="About"
          title="About Me"
          headingId="about-page-heading"
        />

        <div className="grid items-center gap-10 md:grid-cols-[1.2fr_0.8fr]">
          <div className="flex flex-col gap-4 text-base leading-7 text-foreground/70">
            <p>
              Hi, I&apos;m <span className="font-mono text-foreground">rrydrr</span>
              —a software developer focused on crafting clean, fast, and
              dependable web applications.
            </p>
            <p>
              I enjoy bridging design and engineering: turning ideas into
              well-structured interfaces backed by type-safe APIs and
              maintainable architecture.
            </p>
            <p>
              When I&apos;m not shipping product features, I explore developer
              tooling, UI motion, and ways to keep software simple and
              accessible.
            </p>
          </div>

          <div
            role="img"
            aria-label="About portrait placeholder"
            className="relative aspect-square w-full max-w-xs justify-self-center overflow-hidden rounded-2xl border border-foreground/10 bg-red-500 md:justify-self-end"
          >
            <div className="flex h-full w-full items-end p-5">
              <span className="rounded-md bg-background/90 px-2.5 py-1 font-mono text-xs text-foreground">
                image placeholder
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section aria-labelledby="experience-heading" className="flex flex-col gap-8">
        <SectionHeader
          eyebrow="Background"
          title="Experience"
          headingId="experience-heading"
        />

        <div className="flex flex-col gap-4">
          {EXPERIENCE.map((entry) => (
            <TimelineItem key={`${entry.period}-${entry.title}`} entry={entry} />
          ))}
        </div>
      </section>

      {/* Tech Stack Section */}
      <section aria-labelledby="stack-heading" className="flex flex-col gap-6">
        <SectionHeader
          eyebrow="Stack"
          title="Tools I work with"
          headingId="stack-heading"
          actionLabel="View projects"
          actionHref="/projects"
        />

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

      <CtaBanner
        title="Want to work together?"
        description="Feel free to reach out for collaborations, freelance work, or just to say hello."
        actionLabel="Get in Touch"
        actionHref="/contact"
      />
    </main>
  );
}
