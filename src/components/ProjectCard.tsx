import type { Project } from '../lib/projects';
import Cover from './Cover';

interface Props {
  project: Project;
  showTopics?: boolean;
  matched?: string[];
}

export default function ProjectCard({ project, showTopics = false, matched = [] }: Props) {
  return (
    <article className="card">
      <Cover cover={project.cover} />
      <h3>
        <a href={project.url}>{project.title}</a>
      </h3>
      <p className="meta muted">
        {project.place}, {project.when}
      </p>
      <p>{project.summary}</p>
      {showTopics && <p className="tags muted">{project.topics.join(', ')}</p>}
      {matched.length > 0 && <p className="why">Also covers {matched.join(', ')}</p>}
    </article>
  );
}
