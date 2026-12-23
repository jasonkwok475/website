import { useEffect, useMemo, useState } from 'react';
import { PROJECT_TYPES, TOPICS, TYPE_LABELS, type Topic } from '../data/topics';
import type { Project } from '../lib/projects';
import { searchProjects } from '../lib/search';
import ProjectCard from './ProjectCard';
import './ProjectBrowser.css';

/** Past this many projects, the page opens as a compact list. */
const LIST_THRESHOLD = 20;

type View = 'Figures' | 'List';

const isTopic = (value: string | null): value is Topic => TOPICS.includes(value as Topic);

export default function ProjectBrowser({ projects }: { projects: Project[] }) {
  const [query, setQuery] = useState('');
  const [topic, setTopic] = useState<Topic | null>(null);
  const [view, setView] = useState<View>(projects.length > LIST_THRESHOLD ? 'List' : 'Figures');
  const [ready, setReady] = useState(false);

  // Filters live in the address, so a filtered page can be linked to and survives the back button.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const linkedTopic = params.get('topic');
    setQuery(params.get('q') ?? '');
    if (isTopic(linkedTopic)) setTopic(linkedTopic);
    if (params.get('view') === 'list') setView('List');
    if (params.get('view') === 'figures') setView('Figures');
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    if (topic) params.set('topic', topic);
    if ((view === 'List') !== projects.length > LIST_THRESHOLD) params.set('view', view.toLowerCase());
    const search = params.toString();
    window.history.replaceState(null, '', `${window.location.pathname}${search && `?${search}`}${window.location.hash}`);
  }, [query, topic, view, ready, projects.length]);

  const topics = useMemo(
    () =>
      TOPICS.map((name) => ({ name, count: projects.filter((project) => project.topics.includes(name)).length })).filter(
        ({ count }) => count > 0,
      ),
    [projects],
  );
  const matches = useMemo(() => searchProjects(projects, query, topic), [projects, query, topic]);
  const filtered = query.trim() !== '' || topic !== null;
  const total = `${projects.length} projects`;

  return (
    <>
      <div className="tools" role="search">
        <div className="tools-top">
          <div className="search">
            <label htmlFor="project-search">Search projects, methods and tools</label>
            <input
              id="project-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Try ESP32 or optical flow"
            />
          </div>
          <div className="views" role="group" aria-label="View">
            {(['Figures', 'List'] as const).map((name) => (
              <button key={name} type="button" className="toggle" aria-pressed={view === name} onClick={() => setView(name)}>
                {name}
              </button>
            ))}
          </div>
        </div>
        <div className="topics" role="group" aria-label="Filter by topic">
          <button type="button" className="toggle" aria-pressed={topic === null} onClick={() => setTopic(null)}>
            All
          </button>
          {topics.map(({ name, count }) => (
            <button
              key={name}
              type="button"
              className="toggle"
              aria-pressed={topic === name}
              onClick={() => setTopic(topic === name ? null : name)}
            >
              {name} ({count})
            </button>
          ))}
        </div>
        <div className="status">
          <p className="muted" aria-live="polite">
            {filtered ? `${matches.length} of ${total}` : total}
          </p>
          {filtered && (
            <button
              type="button"
              className="clear"
              onClick={() => {
                setQuery('');
                setTopic(null);
              }}
            >
              Clear search and filters
            </button>
          )}
        </div>
      </div>

      {matches.length === 0 && <p className="empty">No projects match that yet. Try a broader word or another topic.</p>}

      {matches.length > 0 && view === 'List' && (
        <div className="project-list">
          {matches.map(({ project }) => (
            <article key={project.id}>
              <h2>
                <a href={project.url}>{project.title}</a>
              </h2>
              <p className="muted">{project.topics.join(', ')}</p>
              <p className="muted">{project.when}</p>
            </article>
          ))}
        </div>
      )}

      {view === 'Figures' &&
        PROJECT_TYPES.map((type) => {
          const group = matches.filter(({ project }) => project.type === type);
          if (group.length === 0) return null;
          return (
            <section key={type} id={type} className="project-group">
              <h2 className="rule-heading">{TYPE_LABELS[type]}</h2>
              <div className={type === 'research' ? 'card-grid large' : 'card-grid'}>
                {group.map(({ project, keywords }) => (
                  <ProjectCard key={project.id} project={project} matched={keywords} showTopics />
                ))}
              </div>
            </section>
          );
        })}
    </>
  );
}
