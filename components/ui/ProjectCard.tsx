"use client";

import Link from "next/link";
import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import { ProjectCardImage } from "@/components/ui/ProjectCardImage";
import { resolveProjectTranslation, type Project } from "@/lib/i18n";
import { useLocale } from "@/lib/locale";

export type { Project };

type ProjectCardProps = {
  project: Project;
  className?: string;
  eager?: boolean;
};

export function ProjectCard({
  project,
  className = "",
  eager = true,
}: ProjectCardProps) {
  const locale = useLocale();
  const { title, description, imageAlt } = resolveProjectTranslation(
    project,
    locale,
  );
  const linkProps = project.external
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};
  const previewAlt =
    imageAlt ??
    (locale === "id" ? `Pratinjau ${title}` : `${title} preview`);
  const linkAriaLabel =
    locale === "id" ? `Lihat ${title}` : `View ${title}`;

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-xl border border-foreground/10 bg-background transition-colors hover:border-foreground/25 ${className}`}
    >
      {project.imageSrc ? (
        <ProjectCardImage
          src={project.imageSrc}
          alt={previewAlt}
          eager={eager}
        />
      ) : (
        <div className="relative aspect-video w-full overflow-hidden bg-red-500">
          <div
            role="img"
            aria-label={previewAlt}
            className="h-full w-full"
          />
        </div>
      )}

      <div className="flex flex-1 flex-col justify-between gap-4 p-5">
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-lg font-semibold tracking-tight text-foreground">
              {title}
            </h3>
            {project.href && (
              <Link
                href={project.href}
                aria-label={linkAriaLabel}
                className="text-foreground/50 transition-colors group-hover:text-foreground"
                {...linkProps}
              >
                <ArrowUpRightIcon size={18} aria-hidden="true" />
              </Link>
            )}
          </div>
          <p className="text-sm leading-6 text-foreground/65">
            {description}
          </p>
        </div>

        <ul className="flex flex-wrap gap-1.5 pt-1">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="flex-auto rounded-md border border-foreground/10 bg-foreground/[.04] px-2.5 py-1 text-center font-mono text-xs text-foreground/75"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
