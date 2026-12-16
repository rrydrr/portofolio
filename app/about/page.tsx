import type { Metadata } from "next";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { LocalizedText } from "@/components/ui/LocalizedText";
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
    key: "2024-present-fullstack",
    period: (
      <LocalizedText en="2024 — Present" id="2024 — Sekarang" />
    ),
    title: "Full-Stack Developer",
    organization: (
      <LocalizedText en="Independent / Freelance" id="Independen / Freelance" />
    ),
    description: (
      <LocalizedText
        en="Designing and building modern web applications, component libraries, and backend services with TypeScript, Next.js, and PostgreSQL."
        id="Merancang dan membangun aplikasi web modern, pustaka komponen, dan layanan backend menggunakan TypeScript, Next.js, dan PostgreSQL."
      />
    ),
  },
  {
    key: "2022-2024-frontend",
    period: "2022 — 2024",
    title: "Frontend Engineer",
    organization: "Digital Product Studio",
    description: (
      <LocalizedText
        en="Developed responsive user interfaces, design systems, and accessible web experiences in close collaboration with product designers."
        id="Mengembangkan antarmuka pengguna responsif, design system, dan pengalaman web yang aksesibel bersama desainer produk."
      />
    ),
  },
];

export default function AboutPage() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-16 px-6 py-16 sm:py-24">
      {/* Intro Section */}
      <section aria-labelledby="about-page-heading" className="flex flex-col gap-8">
        <SectionHeader
          eyebrow={<LocalizedText en="About" id="Tentang" />}
          title={<LocalizedText en="About Me" id="Tentang Saya" />}
          headingId="about-page-heading"
        />

        <div className="grid items-center gap-10 md:grid-cols-[1.2fr_0.8fr]">
          <div className="flex flex-col gap-4 text-base leading-7 text-foreground/70">
            <p>
              <LocalizedText en="Hi, I'm " id="Halo, saya " />
              <span className="font-mono text-foreground">rrydrr</span>
              <LocalizedText
                en="—a software developer focused on crafting clean, fast, and dependable web applications."
                id="—pengembang perangkat lunak yang berfokus membuat aplikasi web yang bersih, cepat, dan andal."
              />
            </p>
            <p>
              <LocalizedText
                en="I enjoy bridging design and engineering: turning ideas into well-structured interfaces backed by type-safe APIs and maintainable architecture."
                id="Saya senang menjembatani desain dan engineering: mengubah ide menjadi antarmuka yang terstruktur rapi dengan dukungan API type-safe dan arsitektur yang mudah dirawat."
              />
            </p>
            <p>
              <LocalizedText
                en="When I'm not shipping product features, I explore developer tooling, UI motion, and ways to keep software simple and accessible."
                id="Di luar pengembangan fitur produk, saya mengeksplorasi perkakas developer, animasi UI, dan cara menjaga perangkat lunak tetap sederhana serta aksesibel."
              />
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
          eyebrow={<LocalizedText en="Background" id="Latar Belakang" />}
          title={<LocalizedText en="Experience" id="Pengalaman" />}
          headingId="experience-heading"
        />

        <div className="flex flex-col gap-4">
          {EXPERIENCE.map((entry) => (
            <TimelineItem key={entry.key} entry={entry} />
          ))}
        </div>
      </section>

      {/* Tech Stack Section */}
      <section aria-labelledby="stack-heading" className="flex flex-col gap-6">
        <SectionHeader
          eyebrow={<LocalizedText en="Stack" id="Teknologi" />}
          title={
            <LocalizedText
              en="Tools I work with"
              id="Teknologi yang saya gunakan"
            />
          }
          headingId="stack-heading"
          actionLabel={<LocalizedText en="View projects" id="Lihat proyek" />}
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
        title={
          <LocalizedText
            en="Want to work together?"
            id="Ingin bekerja sama?"
          />
        }
        description={
          <LocalizedText
            en="Feel free to reach out for collaborations, freelance work, or just to say hello."
            id="Silakan hubungi saya untuk kolaborasi, proyek freelance, atau sekadar menyapa."
          />
        }
        actionLabel={<LocalizedText en="Get in Touch" id="Hubungi Saya" />}
        actionHref="/contact"
      />
    </main>
  );
}
