import Link from "next/link";
import Image from "next/image";
import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";

export type Project = {
  title: string;
  description: string;
  tags: string[];
  href: string;
  external?: boolean;
  imageSrc?: string;
  imageAlt?: string;
};

type ProjectCardProps = {
  project: Project;
  className?: string;
};

export function ProjectCard({ project, className = "" }: ProjectCardProps) {
  const linkProps = project.external
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-xl border border-foreground/10 bg-background transition-colors hover:border-foreground/25 ${className}`}
    >
      <div className="relative aspect-video w-full overflow-hidden bg-red-500">
        {project.imageSrc ? (
          <Image
            src={project.imageSrc}
            alt={project.imageAlt ?? `${project.title} preview`}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div
            role="img"
            aria-label={project.imageAlt ?? `${project.title} preview placeholder`}
            className="h-full w-full"
          />
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between gap-4 p-5">
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-lg font-semibold tracking-tight text-foreground">
              {project.title}
            </h3>
            <Link
              href={project.href}
              aria-label={`View ${project.title}`}
              className="text-foreground/50 transition-colors group-hover:text-foreground"
              {...linkProps}
            >
              <ArrowUpRightIcon size={18} aria-hidden="true" />
            </Link>
          </div>
          <p className="text-sm leading-6 text-foreground/65">
            {project.description}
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
