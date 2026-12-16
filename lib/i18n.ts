export type Locale = "en" | "id";

export const DEFAULT_LOCALE: Locale = "en";

export function isLocale(value: unknown): value is Locale {
  return value === "en" || value === "id";
}

export type ProjectTranslation = {
  title: string;
  description: string;
  imageAlt: string | null;
};

export type ProjectTranslations = Record<Locale, ProjectTranslation>;

export type Project = {
  slug?: string;
  title: string;
  description: string;
  tags: string[];
  href?: string | null;
  external?: boolean;
  imageSrc?: string | null;
  imageAlt?: string | null;
  translations?: ProjectTranslations;
};

export function resolveProjectTranslation(
  project: Project,
  locale: Locale,
): ProjectTranslation {
  const localized = project.translations?.[locale];
  const defaultEntry = project.translations?.[DEFAULT_LOCALE];

  const title =
    localized?.title.trim() ||
    defaultEntry?.title.trim() ||
    project.title;
  const description =
    localized?.description.trim() ||
    defaultEntry?.description.trim() ||
    project.description;
  const imageAlt =
    localized?.imageAlt ??
    defaultEntry?.imageAlt ??
    project.imageAlt ??
    null;

  return { title, description, imageAlt };
}
