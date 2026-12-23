import { TYPE_LABELS, type Topic } from '../data/topics';
import type { Project } from './projects';

export interface Match {
  project: Project;
  /** Keywords that matched but aren't visible on the card. */
  keywords: string[];
}

const visibleText = ({ title, summary, place, when, type, topics }: Project) =>
  [title, summary, place, when, TYPE_LABELS[type], ...topics].join(' ').toLowerCase();

/** Every word must appear somewhere in the project, including its hidden keywords. */
export function searchProjects(projects: Project[], query: string, topic: Topic | null): Match[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return projects.flatMap((project) => {
    if (topic && !project.topics.includes(topic)) return [];
    const visible = visibleText(project);
    const all = `${visible} ${project.keywords.join(' ').toLowerCase()}`;
    if (!words.every((word) => all.includes(word))) return [];
    const keywords = project.keywords.filter((keyword) =>
      words.some((word) => keyword.toLowerCase().includes(word) && !visible.includes(word)),
    );
    return [{ project, keywords }];
  });
}
