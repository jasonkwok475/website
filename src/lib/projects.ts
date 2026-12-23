import { getImage } from 'astro:assets';
import { getCollection, type CollectionEntry } from 'astro:content';
import type { ProjectType, Topic } from '../data/topics';
import { href } from './paths';

export interface Cover {
  svg?: string;
  src?: string;
  srcSet?: string;
  alt?: string;
}

export interface Project {
  id: string;
  url: string;
  title: string;
  shortTitle: string;
  summary: string;
  place: string;
  when: string;
  type: ProjectType;
  topics: Topic[];
  keywords: string[];
  /** Searchable, but not shown on cards. */
  people: string;
  featured?: number;
  cover: Cover;
}

const drawings = import.meta.glob<string>('../content/projects/*/cover.svg', {
  query: '?raw',
  import: 'default',
  eager: true,
});

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function formatMonth(value: string, withYear = true) {
  const [year, month] = value.split('-');
  const name = MONTHS[Number(month) - 1];
  return withYear ? `${name} ${year}` : name;
}

export function formatWhen({ start, end, when }: CollectionEntry<'projects'>['data']) {
  if (when) return when;
  if (!end) return `${formatMonth(start)} to now`;
  if (start === end) return formatMonth(start);
  return `${formatMonth(start, start.slice(0, 4) !== end.slice(0, 4))} to ${formatMonth(end)}`;
}

async function getCover({ id, data }: CollectionEntry<'projects'>): Promise<Cover> {
  if (data.cover) {
    const image = await getImage({ src: data.cover, widths: [400, 800, 1200], format: 'webp' });
    return { src: image.src, srcSet: image.srcSet.attribute, alt: data.coverAlt ?? '' };
  }
  return { svg: drawings[`../content/projects/${id}/cover.svg`] };
}

/** Published projects, newest first. Drafts only show up in `npm run dev`. */
export async function getProjects(): Promise<Project[]> {
  const entries = await getCollection('projects', ({ data }) => import.meta.env.DEV || !data.draft);
  entries.sort(
    (a, b) =>
      b.data.start.localeCompare(a.data.start) ||
      (a.data.featured ?? 99) - (b.data.featured ?? 99) ||
      a.data.title.localeCompare(b.data.title),
  );
  return Promise.all(
    entries.map(async (entry) => {
      const { data } = entry;
      return {
        id: entry.id,
        url: href(`projects/${entry.id}/`),
        title: data.title,
        shortTitle: data.shortTitle ?? data.title,
        summary: data.summary,
        place: data.award ?? data.place,
        when: formatWhen(data),
        type: data.type,
        topics: data.topics,
        keywords: data.keywords,
        people: data.collaborators ?? '',
        featured: data.featured,
        cover: await getCover(entry),
      };
    }),
  );
}

export function getRelated(projects: Project[], id: string, limit = 3) {
  const current = projects.find((project) => project.id === id);
  if (!current) return [];
  const shared = (project: Project) => project.topics.filter((topic) => current.topics.includes(topic)).length;
  return projects
    .filter((project) => project.id !== id && shared(project) > 0)
    .sort((a, b) => shared(b) - shared(a))
    .slice(0, limit);
}
