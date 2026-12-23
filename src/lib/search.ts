import { TYPE_LABELS, type Topic } from '../data/topics';
import type { Project } from './projects';

export interface Match {
  project: Project;
  /** Keywords that matched but aren't visible on the card. */
  keywords: string[];
}

const visibleText = ({ title, summary, place, when, type, topics }: Project) =>
  [title, summary, place, when, TYPE_LABELS[type], ...topics].join(' ').toLowerCase();

/** Also finds the singular, so "turbines" matches "turbine". */
const contains = (text: string, word: string) =>
  text.includes(word) || (word.length > 3 && word.endsWith('s') && text.includes(word.slice(0, -1)));

/** Every word must appear somewhere in the project, including its keywords and the people involved. */
export function searchProjects(projects: Project[], query: string, topic: Topic | null): Match[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return projects.flatMap((project) => {
    if (topic && !project.topics.includes(topic)) return [];
    const visible = visibleText(project);
    const all = `${visible} ${project.keywords.join(' ')} ${project.people}`.toLowerCase();
    if (!words.every((word) => contains(all, word))) return [];
    const keywords = project.keywords.filter((keyword) =>
      words.some((word) => contains(keyword.toLowerCase(), word) && !contains(visible, word)),
    );
    return [{ project, keywords }];
  });
}
