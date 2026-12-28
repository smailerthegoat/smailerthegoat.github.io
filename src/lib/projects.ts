import { getCollection, type CollectionEntry } from 'astro:content';
import { pinnedByDomain } from '../data/domains';

export type Project = CollectionEntry<'projects'>;

/**
 * Every listing is in this order: the projects page, the home page, and a
 * domain filter within its matches.
 *
 * `order` is banded rather than sequential, so a new project slots into a group
 * without renumbering the rest:
 *
 *   10-19  academic — coursework and the bachelor project
 *   20-29  the bootcamp, CIRS Red Team, TEEs, Adversarial ML, CertCopilot,
 *          the freelance work
 *   30-39  everything else
 *   90-99  the JavaScript and HTML/CSS pieces, kept last: they are the most
 *          immediately eye-catching and would otherwise crowd out work that
 *          takes longer to read
 */
export async function getProjects(): Promise<Project[]> {
  const all = await getCollection('projects', ({ data }) => !data.draft);
  return all.sort((a, b) => a.data.order - b.data.order || b.data.year - a.data.year);
}

// The pin lists as JSON for the client, failing the build on a misspelt project name.
export function pinnedJson(projects: Project[]): string {
  const ids = new Set(projects.map((p) => p.id));
  for (const [domain, list] of Object.entries(pinnedByDomain)) {
    const unknown = (list ?? []).filter((id) => !ids.has(id));
    if (unknown.length) throw new Error(`pinnedByDomain.${domain}: unknown project(s) ${unknown.join(', ')}`);
  }
  return JSON.stringify(pinnedByDomain);
}

// Lower-case, URL-safe form of a language name: "HTML/CSS" -> "html-css".
export function langKey(lang: string): string {
  return lang.toLowerCase().replace(/[^a-z0-9+#]+/g, '-').replace(/^-|-$/g, '');
}

export function countBy<T>(items: T[], keys: (item: T) => string[]): Map<string, number> {
  const counts = new Map<string, number>();
  for (const item of items) for (const k of keys(item)) counts.set(k, (counts.get(k) ?? 0) + 1);
  return counts;
}

// Languages ordered by how many projects use them.
export function languageStats(projects: Project[]) {
  const counts = countBy(projects, (p) => p.data.languages);
  return [...counts.entries()]
    .map(([name, count]) => ({ name, key: langKey(name), count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}
